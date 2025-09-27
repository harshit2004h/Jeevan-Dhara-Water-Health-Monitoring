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
exports.getPeopleSurveyedByVolunteerId = exports.updateVolunteerById = exports.getVolunteerByTaskId = exports.deleteVolunteerById = exports.getVolunteerByFilter = exports.getVolunteerById = exports.createVolunteer = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const constituencyService_1 = require("../services/constituencyService");
const prisma = new client_1.PrismaClient();
const createVolunteer = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
            return res.status(400).json({
                message: "Name, email, cognitoId, address, state, city, and postalCode are required.",
            });
        }
        // Check if user already exists
        const existingUser = yield prisma.volunteer.findFirst({
            where: {
                OR: [
                    { email: email },
                    { cognitoId: cognitoId },
                ],
            },
        });
        if (existingUser) {
            return res.status(409).json({
                message: "Volunteer with same email or cognito ID already exists.",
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
        const newVolunteer = yield prisma.volunteer.create({
            data: {
                cognitoId: cognitoId,
                name,
                email,
                role,
                phone: phoneNumber,
                clusterId: locationCluster.id,
                locationId: location.id,
            },
        });
        res.status(201).json(newVolunteer);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to create Volunteer.", error: errorMessage });
    }
});
exports.createVolunteer = createVolunteer;
const getVolunteerById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res.status(400).json({ message: "Cognito ID is required." });
        }
        const volunteer = yield prisma.volunteer.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!volunteer) {
            return res.status(404).json({ message: "Volunteer not found." });
        }
        res.status(200).json(volunteer);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to fetch Volunteer.", error: errorMessage });
    }
});
exports.getVolunteerById = getVolunteerById;
const getVolunteerByFilter = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
      FROM "Volunteer" u
      JOIN "Location" l ON u."locationId" = l.id
      ${whereConditions.length > 0
            ? client_1.Prisma.sql `WHERE ${client_1.Prisma.join(whereConditions, " AND ")}`
            : client_1.Prisma.empty}
    `;
        const users = yield prisma.$queryRaw(completeQuery);
        res.status(200).json(users);
    }
    catch (error) {
        console.error("Error fetching volunteers by filter:", error);
        res.status(500).json({
            message: "Failed to fetch volunteers by filter.",
        });
    }
});
exports.getVolunteerByFilter = getVolunteerByFilter;
const deleteVolunteerById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res.status(400).json({ message: "Cognito ID is required." });
        }
        // Get volunteer with location and cluster info before deletion
        const volunteer = yield prisma.volunteer.findUnique({
            where: { cognitoId: String(cognitoId) },
            include: {
                cluster: true,
            },
        });
        if (!volunteer) {
            return res.status(404).json({ message: "Volunteer not found." });
        }
        // Delete the volunteer (location will be cascade deleted)
        const deletedVolunteer = yield prisma.volunteer.delete({
            where: { cognitoId: String(cognitoId) },
        });
        // Update cluster count
        if (volunteer.cluster) {
            yield prisma.locationCluster.update({
                where: { id: volunteer.clusterId },
                data: { count: Math.max(0, volunteer.cluster.count - 1) },
            });
            console.log(`Decreased cluster ${volunteer.cluster.name} count to ${Math.max(0, volunteer.cluster.count - 1)}`);
        }
        res
            .status(200)
            .json({ message: "Volunteer deleted successfully.", deletedVolunteer });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to delete Volunteer.", error: errorMessage });
    }
});
exports.deleteVolunteerById = deleteVolunteerById;
const getVolunteerByTaskId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { taskId } = req.params;
        if (!taskId) {
            return res.status(400).json({ message: "Task ID is required." });
        }
        const task = yield prisma.task.findUnique({
            where: { id: parseInt(taskId) },
            include: {
                volunteer: {
                    select: {
                        id: true,
                        cognitoId: true,
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        activeAssignments: true,
                        tasksCompleted: true,
                        peopleHelped: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                                country: true,
                                postalCode: true,
                            },
                        },
                    },
                },
                location: true,
                cluster: true,
                healthOfficial: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
            },
        });
        if (!task) {
            return res.status(404).json({ message: "Task not found." });
        }
        if (!task.volunteer) {
            return res.status(404).json({
                message: "No volunteer assigned to this task.",
                task: {
                    id: task.id,
                    name: task.name,
                    description: task.description,
                    type: task.type,
                    priority: task.priority,
                    status: task.status,
                    volunteerRequired: task.volunteerRequired,
                },
            });
        }
        res.status(200).json({
            message: "Volunteer details fetched successfully.",
            task: {
                id: task.id,
                name: task.name,
                description: task.description,
                type: task.type,
                priority: task.priority,
                status: task.status,
                volunteerRequired: task.volunteerRequired,
                dateCompleted: task.dateCompleted,
                createdAt: task.createdAt,
                location: task.location,
                cluster: task.cluster,
                healthOfficial: task.healthOfficial,
            },
            volunteer: task.volunteer,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch volunteer by task ID.",
            error: errorMessage,
        });
    }
});
exports.getVolunteerByTaskId = getVolunteerByTaskId;
const updateVolunteerById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        const { name, email, phone, age, address, city, state, postalCode } = req.body;
        if (!cognitoId) {
            return res.status(400).json({ message: "Cognito ID is required." });
        }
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
        const volunteer = yield prisma.volunteer.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!volunteer) {
            return res.status(404).json({ message: "Volunteer not found." });
        }
        let location;
        let newLocationCluster = null;
        if (address || city || state || postalCode) {
            // Get old cluster info before deleting location
            const oldLocation = yield prisma.location.findUnique({
                where: { id: volunteer.locationId },
            });
            const oldCluster = yield prisma.locationCluster.findUnique({
                where: { id: volunteer.clusterId },
            });
            // delete old location
            if (volunteer.locationId) {
                yield prisma.location.delete({
                    where: { id: volunteer.locationId },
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
            newLocationCluster = locationCluster;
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
                // Update cluster counts properly
                if (oldCluster && oldCluster.id !== locationCluster.id) {
                    // Decrease old cluster count
                    yield prisma.locationCluster.update({
                        where: { id: oldCluster.id },
                        data: { count: Math.max(0, oldCluster.count - 1) },
                    });
                    console.log(`Decreased old cluster ${oldCluster.name} count to ${Math.max(0, oldCluster.count - 1)}`);
                }
                // Increase new cluster count
                const newCount = locationCluster.count + 1;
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
        }
        //put updated data here
        const updatedVolunteer = yield prisma.volunteer.update({
            where: { cognitoId: String(cognitoId) },
            data: {
                name: name || volunteer.name,
                age: age || volunteer.age,
                email: email || volunteer.email,
                phone: phone || volunteer.phone,
                locationId: location ? location.id : volunteer.locationId,
                clusterId: newLocationCluster ? newLocationCluster.id : volunteer.clusterId,
            },
        });
        res.status(200).json(updatedVolunteer);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to update Volunteer.", error: errorMessage });
    }
});
exports.updateVolunteerById = updateVolunteerById;
const getPeopleSurveyedByVolunteerId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res.status(400).json({ message: "Cognito ID is required." });
        }
        // Get health reports submitted by the volunteer for others
        const healthReports = yield prisma.healthReportOthers.findMany({
            where: {
                reporterId: String(cognitoId),
            },
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                    },
                },
                patientLocation: {
                    select: {
                        address: true,
                        city: true,
                        state: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        const surveyedPeople = healthReports.map((report) => ({
            reportId: report.id,
            patientName: report.patientName,
            patientAge: report.patientAge,
            patientGender: report.patientGender,
            patientEmail: report.patientEmail,
            patientPhone: report.patientPhone,
            diseasePredicted: report.diseasePredicted,
            severity: report.severity,
            status: report.status,
            createdAt: report.createdAt,
            location: report.patientLocation,
            communityUser: report.communityUser,
        }));
        res.status(200).json({
            message: "Surveyed people fetched successfully.",
            data: surveyedPeople,
            count: surveyedPeople.length,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res.status(500).json({
            message: "Failed to fetch surveyed people.",
            error: errorMessage,
        });
    }
});
exports.getPeopleSurveyedByVolunteerId = getPeopleSurveyedByVolunteerId;
