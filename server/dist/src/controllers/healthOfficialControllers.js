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
exports.getTotalCasesByCity = exports.getTotalCasesByState = exports.fetchHealthOfficialsByClusterId = exports.getUsersByDisease = exports.updateHealthOfficialById = exports.deleteHealthOfficialById = exports.getHealthOfficialByFilter = exports.getHealthOfficialById = exports.updateHealthOfficialOnboarding = exports.createHealthOfficial = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const constituencyService_1 = require("../services/constituencyService");
const prisma = new client_1.PrismaClient();
const createHealthOfficial = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId, name, email, role, phoneNumber, address, city, state, postalCode, } = req.body;
        if (!cognitoId ||
            !name ||
            !email ||
            !phoneNumber ||
            !role ||
            !address ||
            !city ||
            !state ||
            !postalCode) {
            return res.status(400).json({ message: "All fields are required." });
        }
        // Check if user with same email or cognitoId already exists
        const existingUser = yield prisma.healthOfficial.findFirst({
            where: {
                OR: [{ email: email }, { cognitoId: cognitoId }],
            },
        });
        if (existingUser) {
            return res.status(409).json({
                message: "Health Official with same email or cognito ID already exists.",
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
        let location;
        try {
            const clusterId = locationCluster.id;
            const locationResult = yield prisma.$queryRaw `
            INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
            VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326),  NOW(), NOW())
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
        // Create new health official
        const newHealthOfficial = yield prisma.healthOfficial.create({
            data: {
                cognitoId: cognitoId,
                name,
                email,
                phone: phoneNumber,
                role,
                clusterId: locationCluster.id,
                locationId: location.id,
            },
        });
        res.status(201).json(newHealthOfficial);
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to create health official.",
            error: error.message,
        });
    }
});
exports.createHealthOfficial = createHealthOfficial;
const updateHealthOfficialOnboarding = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res
                .status(400)
                .json({ message: "Health official ID is required." });
        }
        const healthOfficial = yield prisma.healthOfficial.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        const { abhaId, licenseNumber, hospitalName, address, state, city, postalCode, bedsAvailable, specialization, doctorsAvailable, emergencyContact, emergencyWardsAvailable, } = req.body;
        // Only validate required fields (address fields are required)
        if (!address || !state || !city || !postalCode) {
            return res.status(400).json({
                message: "Address, state, city, and postal code are required.",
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
        // Create location with better error handling
        console.log("Creating location...");
        let location;
        try {
            const locationResult = yield prisma.$queryRaw `
						INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
						VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
								ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
						RETURNING id, address, city, state, country, "postalCode";
			  `;
            location = locationResult[0];
            console.log("Location created successfully:", location);
        }
        catch (locationError) {
            console.error("Location creation error:", locationError);
            throw new Error(`Failed to create location: ${locationError.message}`);
        }
        // Helper function to safely parse integers
        const safeParseInt = (value) => {
            if (!value || value === "")
                return undefined;
            const parsed = parseInt(value);
            return isNaN(parsed) ? undefined : parsed;
        };
        const updatedHealthOfficial = yield prisma.healthOfficial.update({
            where: { cognitoId: String(cognitoId) },
            data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, (abhaId && { abhaId })), (licenseNumber && { licenseNumber })), (hospitalName && { hospitalName })), (safeParseInt(bedsAvailable) !== undefined && {
                bedsAvailable: safeParseInt(bedsAvailable),
            })), (specialization && { specialization })), (safeParseInt(doctorsAvailable) !== undefined && {
                doctorsAvailable: safeParseInt(doctorsAvailable),
            })), (emergencyContact && { emergencyContact })), (safeParseInt(emergencyWardsAvailable) !== undefined && {
                emergencyWardsAvailable: safeParseInt(emergencyWardsAvailable),
            })), { hospitalLocationId: location.id }),
        });
        res.status(200).json(updatedHealthOfficial);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to update health official.",
            error: errorMessage,
        });
    }
});
exports.updateHealthOfficialOnboarding = updateHealthOfficialOnboarding;
const getHealthOfficialById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res
                .status(400)
                .json({ message: "Health official ID is required." });
        }
        const healthOfficial = yield prisma.healthOfficial.findUnique({
            where: { cognitoId: String(cognitoId) },
            include: { location: true, hospitalLocation: true },
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        return res.status(200).json(healthOfficial);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch health official.",
            error: errorMessage,
        });
    }
});
exports.getHealthOfficialById = getHealthOfficialById;
const getHealthOfficialByFilter = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { latitude, longitude } = req.query;
        if (!latitude || !longitude) {
            return res
                .status(400)
                .json({ message: "Latitude and Longitude are required." });
        }
        let whereConditions = [];
        if (latitude && longitude) {
            const lat = parseFloat(latitude);
            const lng = parseFloat(longitude);
            const radiusInKilometers = 1000;
            const degrees = radiusInKilometers / 111; // Converts kilometers to degrees
            whereConditions.push(client_1.Prisma.sql `ST_DWithin(
          l.coordinates::geometry,
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326),
          ${degrees}
        )`);
        }
        const completeQuery = client_1.Prisma.sql `
      SELECT 
        u.*,
        json_build_object(
          'id', l.id,
          'address', l.address,
          'city', l.city,
          'state', l.state,
          'country', l.country,
          'postalCode', l."postalCode",
          'coordinates', json_build_object(
            'longitude', ST_X(l."coordinates"::geometry),
            'latitude', ST_Y(l."coordinates"::geometry)
          )
        ) as location
      FROM "HealthOfficial" u
      JOIN "Location" l ON u."locationId" = l.id
      ${whereConditions.length > 0
            ? client_1.Prisma.sql `WHERE ${client_1.Prisma.join(whereConditions, " AND ")}`
            : client_1.Prisma.empty}
    `;
        const users = yield prisma.$queryRaw(completeQuery);
        res.status(200).json(users);
    }
    catch (error) {
        console.error("Error fetching health officials by filter:", error);
        res.status(500).json({
            message: "Failed to fetch health officials by filter.",
        });
    }
});
exports.getHealthOfficialByFilter = getHealthOfficialByFilter;
const deleteHealthOfficialById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res
                .status(400)
                .json({ message: "Health official cognito ID is required." });
        }
        // Get health official with cluster info before deletion
        const healthOfficial = yield prisma.healthOfficial.findUnique({
            where: { cognitoId: String(cognitoId) },
            include: {
                cluster: true,
            },
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        // Delete the health official (location will be cascade deleted)
        const deletedHealthOfficial = yield prisma.healthOfficial.delete({
            where: { cognitoId: String(cognitoId) },
        });
        // Update cluster count
        if (healthOfficial.cluster) {
            yield prisma.locationCluster.update({
                where: { id: healthOfficial.clusterId },
                data: { count: Math.max(0, healthOfficial.cluster.count - 1) },
            });
        }
        res.status(200).json({
            message: "Health official deleted successfully.",
            deletedHealthOfficial,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to delete health official.",
            error: errorMessage,
        });
    }
});
exports.deleteHealthOfficialById = deleteHealthOfficialById;
const updateHealthOfficialById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        const { name, email, phone, age, abhaId, licenseNumber, hospitalName, bedsAvailable, specialization, doctorsAvailable, emergencyContact, emergencyWardsAvailable, hosptialAddress, hosptialCity, hosptialState, hosptialPostalCode, address, city, state, postalCode, } = req.body;
        if (!cognitoId) {
            return res.status(400).json({ message: "Cognito ID is required." });
        }
        if (!name &&
            !email &&
            !phone &&
            !age &&
            !abhaId &&
            !licenseNumber &&
            !hospitalName &&
            !bedsAvailable &&
            !specialization &&
            !doctorsAvailable &&
            !emergencyContact &&
            !emergencyWardsAvailable &&
            !hosptialAddress &&
            !hosptialCity &&
            !hosptialState &&
            !hosptialPostalCode &&
            !address &&
            !city &&
            !state &&
            !postalCode) {
            return res
                .status(400)
                .json({ message: "At least one field to update must be provided." });
        }
        const healthOfficial = yield prisma.healthOfficial.findUnique({
            where: { cognitoId: String(cognitoId) },
            include: { cluster: true },
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        let newLocation = null;
        let newCluster = null;
        // Handle location update if address fields are provided
        if (address || city || state || postalCode) {
            const oldCluster = healthOfficial.cluster;
            const country = "India";
            // Geocoding process (same as in create function)
            const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
                format: "json",
                limit: "1",
                addressdetails: "1",
            }).toString()}`;
            let geocodingResponse = yield axios_1.default.get(geocodingUrl1, {
                headers: {
                    "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                    "Accept-Language": "en",
                },
            });
            if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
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
            if (result && result.lon && result.lat) {
                const longitude = parseFloat(result.lon);
                const latitude = parseFloat(result.lat);
                // Get new cluster details
                const clusterDetails = (0, constituencyService_1.getConstituencyByCoordinates)(latitude, longitude);
                if (clusterDetails && clusterDetails.constituency) {
                    newCluster = yield prisma.locationCluster.findFirst({
                        where: { name: clusterDetails.constituency },
                    });
                }
                // Create new location
                const locationResult = yield prisma.$queryRaw `
          INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
          VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
              ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
          RETURNING id, address, city, state, country, "postalCode";
        `;
                newLocation = locationResult[0];
                // Update cluster counts
                if (oldCluster && newCluster && oldCluster.id !== newCluster.id) {
                    // Decrease old cluster count
                    yield prisma.locationCluster.update({
                        where: { id: oldCluster.id },
                        data: { count: Math.max(0, oldCluster.count - 1) },
                    });
                    // Increase new cluster count
                    yield prisma.locationCluster.update({
                        where: { id: newCluster.id },
                        data: { count: newCluster.count + 1 },
                    });
                }
            }
        }
        // Handle hospital location update if hospital address fields are provided
        let newHospitalLocation = null;
        if (hosptialAddress ||
            hosptialCity ||
            hosptialState ||
            hosptialPostalCode) {
            // Delete old hospital location if it exists
            if (healthOfficial.hospitalLocationId) {
                yield prisma.location.delete({
                    where: { id: healthOfficial.hospitalLocationId },
                });
            }
            const country = "India";
            // Geocoding for hospital location
            const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                q: `${hosptialAddress}, ${hosptialCity}, ${hosptialState}, ${country}, ${hosptialPostalCode}`,
                format: "json",
                limit: "1",
                addressdetails: "1",
            }).toString()}`;
            let geocodingResponse = yield axios_1.default.get(geocodingUrl1, {
                headers: {
                    "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                    "Accept-Language": "en",
                },
            });
            if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
                const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                    q: `${hosptialCity}, ${hosptialState}, ${country}`,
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
            if (result && result.lon && result.lat) {
                const longitude = parseFloat(result.lon);
                const latitude = parseFloat(result.lat);
                // Create new hospital location
                const hospitalLocationResult = yield prisma.$queryRaw `
          INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
          VALUES (${hosptialAddress}, ${hosptialCity}, ${hosptialState}, ${country}, ${hosptialPostalCode}, 
              ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
          RETURNING id, address, city, state, country, "postalCode";
        `;
                newHospitalLocation = hospitalLocationResult[0];
            }
        }
        // Helper function to safely parse integers
        const safeParseInt = (value) => {
            if (!value || value === "")
                return undefined;
            const parsed = parseInt(value);
            return isNaN(parsed) ? undefined : parsed;
        };
        const updatedHealthOfficial = yield prisma.healthOfficial.update({
            where: { cognitoId: String(cognitoId) },
            data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, (name && { name })), (email && { email })), (phone && { phone: phone })), (safeParseInt(age) !== undefined && { age: safeParseInt(age) })), (abhaId && { abhaId })), (licenseNumber && { licenseNumber })), (hospitalName && { hospitalName })), (safeParseInt(bedsAvailable) !== undefined && {
                bedsAvailable: safeParseInt(bedsAvailable),
            })), (specialization && { specialization })), (safeParseInt(doctorsAvailable) !== undefined && {
                doctorsAvailable: safeParseInt(doctorsAvailable),
            })), (emergencyContact && { emergencyContact })), (safeParseInt(emergencyWardsAvailable) !== undefined && {
                emergencyWardsAvailable: safeParseInt(emergencyWardsAvailable),
            })), (newLocation && { locationId: newLocation.id })), (newCluster && { clusterId: newCluster.id })), (newHospitalLocation && {
                hospitalLocationId: newHospitalLocation.id,
            })),
        });
        res.status(200).json(updatedHealthOfficial);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to update health official.",
            error: errorMessage,
        });
    }
});
exports.updateHealthOfficialById = updateHealthOfficialById;
const getUsersByDisease = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { disease, clusterId } = req.query;
        if (!disease) {
            return res
                .status(400)
                .json({ message: "Disease parameter is required." });
        }
        // Build where conditions
        let whereConditions = {
            diseasePredicted: disease,
            status: "ACTIVE",
        };
        // If clusterId is provided, filter by cluster
        if (clusterId) {
            const clusterIdNum = parseInt(clusterId);
            if (!isNaN(clusterIdNum)) {
                whereConditions = Object.assign(Object.assign({}, whereConditions), { OR: [
                        {
                            communityUser: {
                                clusterId: clusterIdNum,
                            },
                        },
                        {
                            volunteer: {
                                clusterId: clusterIdNum,
                            },
                        },
                        {
                            healthOfficial: {
                                clusterId: clusterIdNum,
                            },
                        },
                    ] });
            }
        }
        const healthReports = yield prisma.healthReportSelf.findMany({
            where: whereConditions,
            include: {
                communityUser: {
                    select: {
                        cognitoId: true,
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        role: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                volunteer: {
                    select: {
                        cognitoId: true,
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        role: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                healthOfficial: {
                    select: {
                        cognitoId: true,
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        role: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        // Extract unique users from reports
        const usersMap = new Map();
        healthReports.forEach((report) => {
            const user = report.communityUser || report.volunteer || report.healthOfficial;
            if (user && !usersMap.has(user.cognitoId)) {
                usersMap.set(user.cognitoId, {
                    cognitoId: user.cognitoId,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    age: user.age,
                    role: user.role,
                    location: user.location,
                    diseasePredicted: report.diseasePredicted,
                    severity: report.severity,
                    latestReportDate: report.createdAt,
                });
            }
        });
        const users = Array.from(usersMap.values());
        res.status(200).json({
            message: "Users with disease fetched successfully.",
            disease,
            data: users,
            count: users.length,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch users by disease.",
            error: errorMessage,
        });
    }
});
exports.getUsersByDisease = getUsersByDisease;
const fetchHealthOfficialsByClusterId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId } = req.params;
        if (!clusterId) {
            return res.status(400).json({
                message: "Cluster ID parameter is required.",
            });
        }
        const clusterIdNumber = parseInt(clusterId);
        if (isNaN(clusterIdNumber)) {
            return res.status(400).json({
                message: "Cluster ID must be a valid number.",
            });
        }
        const healthOfficials = yield prisma.healthOfficial.findMany({
            where: { clusterId: clusterIdNumber },
            include: {
                location: {
                    select: {
                        id: true,
                        address: true,
                        city: true,
                        state: true,
                        country: true,
                        postalCode: true,
                    },
                },
                hospitalLocation: {
                    select: {
                        id: true,
                        address: true,
                        city: true,
                        state: true,
                        country: true,
                        postalCode: true,
                    },
                },
                cluster: {
                    select: {
                        id: true,
                        name: true,
                        city: true,
                        state: true,
                    },
                },
            },
        });
        res.status(200).json(healthOfficials);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error("Error fetching health officials by cluster:", error);
        res.status(500).json({
            message: "Failed to fetch health officials by cluster ID.",
            error: errorMessage,
        });
    }
});
exports.fetchHealthOfficialsByClusterId = fetchHealthOfficialsByClusterId;
const getTotalCasesByState = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { state } = req.query;
        if (!state) {
            return res.status(400).json({ message: "State parameter is required." });
        }
        // Get all health reports for the state from both self and others reports
        const [selfReports, othersReports] = yield Promise.all([
            prisma.healthReportSelf.findMany({
                where: {
                    status: "ACTIVE",
                    OR: [
                        { communityUser: { location: { state: state } } },
                        { volunteer: { location: { state: state } } },
                        { healthOfficial: { location: { state: state } } },
                    ],
                },
                select: {
                    diseasePredicted: true,
                    severity: true,
                    createdAt: true,
                },
            }),
            prisma.healthReportOthers.findMany({
                where: {
                    status: "ACTIVE",
                    communityUser: { location: { state: state } },
                },
                select: {
                    diseasePredicted: true,
                    severity: true,
                    createdAt: true,
                },
            }),
        ]);
        const allReports = [...selfReports, ...othersReports];
        // Group by disease and severity
        const diseaseStats = allReports.reduce((acc, report) => {
            const disease = report.diseasePredicted;
            const severity = report.severity;
            if (!acc[disease]) {
                acc[disease] = { total: 0, mild: 0, moderate: 0, severe: 0 };
            }
            acc[disease].total++;
            if (typeof severity === "number") {
                if (severity < 0.33)
                    acc[disease].mild++;
                else if (severity < 0.66)
                    acc[disease].moderate++;
                else
                    acc[disease].severe++;
            }
            return acc;
        }, {});
        res.status(200).json({
            message: "Total cases by state fetched successfully.",
            state,
            totalCases: allReports.length,
            diseaseBreakdown: diseaseStats,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch total cases by state.",
            error: errorMessage,
        });
    }
});
exports.getTotalCasesByState = getTotalCasesByState;
const getTotalCasesByCity = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { city, state } = req.query;
        if (!city) {
            return res.status(400).json({ message: "City parameter is required." });
        }
        // Build location filter
        const locationFilter = { city: city };
        if (state) {
            locationFilter.state = state;
        }
        // Get all health reports for the city from both self and others reports
        const [selfReports, othersReports] = yield Promise.all([
            prisma.healthReportSelf.findMany({
                where: {
                    status: "ACTIVE",
                    OR: [
                        { communityUser: { location: locationFilter } },
                        { volunteer: { location: locationFilter } },
                        { healthOfficial: { location: locationFilter } },
                    ],
                },
                select: {
                    diseasePredicted: true,
                    severity: true,
                    createdAt: true,
                },
            }),
            prisma.healthReportOthers.findMany({
                where: {
                    status: "ACTIVE",
                    communityUser: { location: locationFilter },
                },
                select: {
                    diseasePredicted: true,
                    severity: true,
                    createdAt: true,
                },
            }),
        ]);
        const allReports = [...selfReports, ...othersReports];
        // Group by disease and severity
        const diseaseStats = allReports.reduce((acc, report) => {
            const disease = report.diseasePredicted;
            const severity = report.severity;
            if (!acc[disease]) {
                acc[disease] = { total: 0, mild: 0, moderate: 0, severe: 0 };
            }
            acc[disease].total++;
            if (typeof severity === "number") {
                if (severity < 0.33)
                    acc[disease].mild++;
                else if (severity < 0.66)
                    acc[disease].moderate++;
                else
                    acc[disease].severe++;
            }
            return acc;
        }, {});
        res.status(200).json({
            message: "Total cases by city fetched successfully.",
            city,
            state: state || "all",
            totalCases: allReports.length,
            diseaseBreakdown: diseaseStats,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch total cases by city.",
            error: errorMessage,
        });
    }
});
exports.getTotalCasesByCity = getTotalCasesByCity;
