"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsersByFilter = exports.updateAdminById = exports.deleteAdminById = exports.getAdminById = exports.createAdmin = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const constituencyService_1 = require("../services/constituencyService");
const prisma = new client_1.PrismaClient();
const createAdmin = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, role, phoneNumber, cognitoId, address, state, city, postalCode, } = req.body;
        if (!name ||
            !email ||
            !role ||
            !phoneNumber ||
            !cognitoId ||
            !address ||
            !state ||
            !city ||
            !postalCode) {
            return res
                .status(400)
                .json({ message: "Name, email, cognitoId and role are required." });
        }
        // Check if user already exists
        const existingUser = yield prisma.admin.findFirst({
            where: {
                email: email,
            },
        });
        if (existingUser) {
            return res.status(409).json({
                message: "Admin with same email or phone number already exists.",
            });
        }
        const country = "India";
        // Geocoding - Method 1: Combined query
        const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
            q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
            format: "json",
            limit: "1",
            addressdetails: "1",
        }).toString()}`;
        // Method 2: Structured query (alternative approach)
        const geocodingUrl2 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
            street: address,
            city: city,
            state: state,
            country: country,
            postalcode: postalCode,
            format: "json",
            limit: "5",
            addressdetails: "1",
        }).toString()}`;
        console.log("Starting geocoding...");
        let geocodingResponse = yield axios_1.default.get(geocodingUrl1, {
            headers: {
                "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                "Accept-Language": "en",
            },
        });
        if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
            console.log("Trying structured query...");
            geocodingResponse = yield axios_1.default.get(geocodingUrl2, {
                headers: {
                    "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                    "Accept-Language": "en",
                },
            });
        }
        if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
            console.log("Trying city-level geocoding...");
            const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                q: `${city}, ${state}, ${country}`,
                format: "json",
                limit: "1",
            }).toString()}`;
            geocodingResponse = yield axios_1.default.get(fallbackUrl, {
                headers: {
                    "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                    "Accept-Language": "en",
                },
            });
        }
        const result = geocodingResponse.data[0];
        if (!result || !result.lon || !result.lat) {
            throw new Error(`Geocoding failed for address: ${address}, ${city}, ${state}`);
        }
        const longitude = parseFloat(result.lon);
        const latitude = parseFloat(result.lat);
        console.log(`Geocoded coordinates: ${latitude}, ${longitude}`);
        console.log(`Display name: ${result.display_name}`);
        // Basic coordinate validation
        if (latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180) {
            throw new Error("Invalid coordinates returned from geocoding service");
        }
        //Get cluster
        const clusterDetails = (0, constituencyService_1.getConstituencyByCoordinates)(latitude, longitude);
        console.log("Cluster details:", clusterDetails);
        //search for LocationCluster in db and link with location
        let locationCluster = null;
        if (clusterDetails && clusterDetails.constituency) {
            locationCluster = yield prisma.locationCluster.findFirst({
                where: { name: clusterDetails.constituency },
            });
        }
        // If no cluster found, create a default one or throw error
        if (!locationCluster) {
            throw new Error(`No location cluster found for constituency: ${(clusterDetails === null || clusterDetails === void 0 ? void 0 : clusterDetails.constituency) || "unknown"}. Please ensure a valid cluster exists.`);
        }
        // Create location with better error handling
        console.log("Creating location...");
        let location;
        try {
            const clusterId = locationCluster.id;
            const locationResult = yield prisma.$queryRaw `
            INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
            VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
            RETURNING id, address, city, state, country, "postalCode";
            `;
            location = locationResult[0];
            console.log("Location created successfully:", location);
            const newCount = locationCluster.count + 1;
            // Update cluster count
            yield prisma.locationCluster.update({
                where: { id: locationCluster.id },
                data: { count: newCount },
            });
            console.log(`Updated cluster ${locationCluster.name} count to ${newCount}`);
        }
        catch (locationError) {
            console.error("Location creation error:", locationError);
            throw new Error(`Failed to create location: ${locationError.message}`);
        }
        const newAdmin = yield prisma.admin.create({
            data: {
                name,
                email,
                role,
                phone: phoneNumber,
                cognitoId,
                clusterId: locationCluster.id,
                locationId: location.id,
            },
        });
        res.status(201).json(newAdmin);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to create admin.", error: errorMessage });
    }
});
exports.createAdmin = createAdmin;
const getAdminById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res.status(400).json({ message: "Admin cognitoId is required." });
        }
        const admin = yield prisma.admin.findUnique({
            where: { cognitoId: String(cognitoId) },
            include: { location: true },
        });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found." });
        }
        return res.status(200).json(admin);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to fetch admin.", error: errorMessage });
    }
});
exports.getAdminById = getAdminById;
const deleteAdminById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res.status(400).json({ message: "Admin cognitoId is required." });
        }
        const admin = yield prisma.admin.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found." });
        }
        const clusterId = admin.clusterId;
        if (clusterId) {
            const locationCluster = yield prisma.locationCluster.findUnique({
                where: { id: clusterId },
            });
            if (locationCluster) {
                const newCount = Math.max(0, locationCluster.count - 1);
                yield prisma.locationCluster.update({
                    where: { id: clusterId },
                    data: { count: newCount },
                });
            }
        }
        const deletedAdmin = yield prisma.admin.delete({
            where: { cognitoId: String(cognitoId) },
        });
        return res.status(200).json({ message: "Admin deleted successfully.", deletedAdmin });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to delete admin.", error: errorMessage });
    }
});
exports.deleteAdminById = deleteAdminById;
const updateAdminById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res.status(400).json({ message: "Admin cognitoId is required." });
        }
        const { name, email, phone, age, address, state, city, postalCode } = req.body;
        if (!name &&
            !email &&
            !phone &&
            !age &&
            !address &&
            !city &&
            !state &&
            !postalCode) {
            return res
                .status(400)
                .json({ message: "At least one field to update must be provided." });
        }
        const admin = yield prisma.admin.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found." });
        }
        let location;
        if (address || city || state || postalCode) {
            // delete old location
            if (admin.locationId) {
                yield prisma.location.delete({
                    where: { id: admin.locationId },
                });
            }
            const country = "India";
            // Geocoding - Method 1: Combined query
            const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
                format: "json",
                limit: "1",
                addressdetails: "1",
            }).toString()}`;
            // Method 2: Structured query (alternative approach)
            const geocodingUrl2 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                street: address,
                city: city,
                state: state,
                country: country,
                postalcode: postalCode,
                format: "json",
                limit: "5",
                addressdetails: "1",
            }).toString()}`;
            console.log("Starting geocoding...");
            let geocodingResponse = yield axios_1.default.get(geocodingUrl1, {
                headers: {
                    "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                    "Accept-Language": "en",
                },
            });
            if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
                console.log("Trying structured query...");
                geocodingResponse = yield axios_1.default.get(geocodingUrl2, {
                    headers: {
                        "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                        "Accept-Language": "en",
                    },
                });
            }
            if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
                console.log("Trying city-level geocoding...");
                const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                    q: `${city}, ${state}, ${country}`,
                    format: "json",
                    limit: "1",
                }).toString()}`;
                geocodingResponse = yield axios_1.default.get(fallbackUrl, {
                    headers: {
                        "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                        "Accept-Language": "en",
                    },
                });
            }
            const result = geocodingResponse.data[0];
            if (!result || !result.lon || !result.lat) {
                throw new Error(`Geocoding failed for address: ${address}, ${city}, ${state}`);
            }
            const longitude = parseFloat(result.lon);
            const latitude = parseFloat(result.lat);
            console.log(`Geocoded coordinates: ${latitude}, ${longitude}`);
            console.log(`Display name: ${result.display_name}`);
            // Basic coordinate validation
            if (latitude < -90 ||
                latitude > 90 ||
                longitude < -180 ||
                longitude > 180) {
                throw new Error("Invalid coordinates returned from geocoding service");
            }
            //Get cluster
            const clusterDetails = (0, constituencyService_1.getConstituencyByCoordinates)(latitude, longitude);
            console.log("Cluster details:", clusterDetails);
            //search for LocationCluster in db and link with location
            let locationCluster = null;
            if (clusterDetails && clusterDetails.constituency) {
                locationCluster = yield prisma.locationCluster.findFirst({
                    where: { name: clusterDetails.constituency },
                });
            }
            if (!locationCluster) {
                throw new Error(`No location cluster found for constituency: ${(clusterDetails === null || clusterDetails === void 0 ? void 0 : clusterDetails.constituency) || "unknown"}. Please ensure a valid cluster exists.`);
            }
            // Create location with better error handling
            console.log("Creating location...");
            try {
                const locationResult = yield prisma.$queryRaw `
                INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
                VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                    ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
                RETURNING id, address, city, state, country, "postalCode";
                `;
                location = locationResult[0];
                console.log("Location created successfully:", location);
                const newCount = locationCluster.count + 1;
                // Update cluster count if applicable
                if (locationCluster) {
                    yield prisma.locationCluster.update({
                        where: { id: locationCluster.id },
                        data: { count: newCount },
                    });
                    console.log(`Updated cluster ${locationCluster.name} count to ${newCount}`);
                }
            }
            catch (locationError) {
                console.error("Location creation error:", locationError);
                throw new Error(`Failed to create location: ${locationError.message}`);
            }
        }
        const updatedAdmin = yield prisma.admin.update({
            where: { cognitoId: String(cognitoId) },
            data: {
                name: name || admin.name,
                email: email || admin.email,
                phone: phone || admin.phone,
                locationId: location ? location.id : admin.locationId,
                age: age || admin.age,
            },
        });
        return res.status(200).json(updatedAdmin);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to update admin.", error: errorMessage });
    }
});
exports.updateAdminById = updateAdminById;
const getUsersByFilter = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId, role } = req.query;
        const allUsers = [];
        // Build where condition for cluster filtering
        const whereCondition = {};
        if (clusterId && clusterId !== 'ALL' && clusterId !== 'all') {
            whereCondition.clusterId = parseInt(clusterId);
        }
        // Fetch all user types based on role filter
        if (!role || role === 'ALL' || role === 'all' || role === 'ADMIN' || role === 'admin') {
            const admins = yield prisma.admin.findMany({
                where: whereCondition,
                include: {
                    location: true,
                    cluster: true,
                },
            });
            allUsers.push(...admins.map(admin => (Object.assign(Object.assign({}, admin), { userType: 'ADMIN' }))));
        }
        if (!role || role === 'ALL' || role === 'all' || role === 'VOLUNTEER' || role === 'volunteer') {
            const volunteers = yield prisma.volunteer.findMany({
                where: whereCondition,
                include: {
                    location: true,
                    cluster: true,
                },
            });
            allUsers.push(...volunteers.map(volunteer => (Object.assign(Object.assign({}, volunteer), { userType: 'VOLUNTEER' }))));
        }
        if (!role || role === 'ALL' || role === 'all' || role === 'COMMUNITY_USER' || role === 'community_user') {
            const communityUsers = yield prisma.communityUser.findMany({
                where: whereCondition,
                include: {
                    location: true,
                    cluster: true,
                },
            });
            allUsers.push(...communityUsers.map(user => (Object.assign(Object.assign({}, user), { userType: 'COMMUNITY_USER' }))));
        }
        if (!role || role === 'ALL' || role === 'all' || role === 'HEALTH_OFFICIAL' || role === 'health_official') {
            const healthOfficials = yield prisma.healthOfficial.findMany({
                where: whereCondition,
                include: {
                    location: true,
                    hospitalLocation: true,
                    cluster: true,
                },
            });
            allUsers.push(...healthOfficials.map(official => (Object.assign(Object.assign({}, official), { userType: 'HEALTH_OFFICIAL' }))));
        }
        return res.status(200).json({
            users: allUsers,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to fetch users by filter.", error: errorMessage });
    }
});
exports.getUsersByFilter = getUsersByFilter;
