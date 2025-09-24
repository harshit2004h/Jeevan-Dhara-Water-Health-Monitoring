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
exports.getPeopleSurveyedByVolunteerId = exports.createHealthReportForOthers = exports.getTasksByVolunteerId = exports.acceptTaskByVolunteerId = exports.changeTaskStatus = exports.updateVolunteerById = exports.deleteVolunteerById = exports.getVolunteerByFilter = exports.getVolunteerById = exports.createVolunteer = void 0;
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
                email: email,
            },
        });
        if (existingUser) {
            return res.status(409).json({
                message: "Volunteer with same email or phone number already exists.",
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
                cognitoId,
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
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to delete Volunteer.", error: errorMessage });
    }
});
exports.deleteVolunteerById = deleteVolunteerById;
const updateVolunteerById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to update Volunteer.", error: errorMessage });
    }
});
exports.updateVolunteerById = updateVolunteerById;
const changeTaskStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to change task status.", error: errorMessage });
    }
});
exports.changeTaskStatus = changeTaskStatus;
const acceptTaskByVolunteerId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to accept task.", error: errorMessage });
    }
});
exports.acceptTaskByVolunteerId = acceptTaskByVolunteerId;
const getTasksByVolunteerId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to fetch tasks.", error: errorMessage });
    }
});
exports.getTasksByVolunteerId = getTasksByVolunteerId;
const createHealthReportForOthers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res.status(500).json({
            message: "Failed to create health report.",
            error: errorMessage,
        });
    }
});
exports.createHealthReportForOthers = createHealthReportForOthers;
const getPeopleSurveyedByVolunteerId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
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
// Old controllers
// // Get all volunteers
// export const getAllVolunteers = async (req: Request, res: Response) => {
// 	try {
// 		const volunteers = await prisma.user.findMany({
// 			where: { role: 'VOLUNTEER' },
// 			include: {
// 				location: true,
// 			}
// 		});
// 		if (!volunteers || volunteers.length === 0) {
// 			return res.status(404).json({ message: "No volunteers found." });
// 		}
// 		res.status(200).json(volunteers);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch volunteers.", error: error.message });
// 	}
// };
// // Get volunteer by ID
// export const getVolunteerById = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Volunteer ID is required." });
// 	}
// 	try {
// 		const volunteer = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'VOLUNTEER'
// 			},
// 			include: {
// 				location: true,
// 				reports: {
// 					orderBy: { createdAt: 'desc' }
// 				},
// 				waterReports: {
// 					orderBy: { createdAt: 'desc' }
// 				},
// 				alerts: {
// 					orderBy: { createdAt: 'desc' },
// 					take: 10
// 				}
// 			}
// 		});
// 		if (!volunteer) {
// 			return res.status(404).json({ message: "Volunteer not found." });
// 		}
// 		res.status(200).json(volunteer);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch volunteer.", error: error.message });
// 	}
// };
// // Get volunteer's reports summary
// export const getVolunteerReports = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Volunteer ID is required." });
// 	}
// 	try {
// 		const volunteer = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'VOLUNTEER'
// 			}
// 		});
// 		if (!volunteer) {
// 			return res.status(404).json({ message: "Volunteer not found." });
// 		}
// 		const [healthReports, waterReports] = await Promise.all([
// 			prisma.healthReport.findMany({
// 				where: { userCognitoId: volunteer.userCognitoId },
// 				include: {
// 					location: {
// 						select: { address: true, city: true }
// 					}
// 				},
// 				orderBy: { createdAt: 'desc' }
// 			}),
// 			prisma.waterQualityReport.findMany({
// 				where: { userId: volunteer.id },
// 				include: {
// 					location: {
// 						select: { address: true, city: true }
// 					}
// 				},
// 				orderBy: { createdAt: 'desc' }
// 			})
// 		]);
// 		const summary = {
// 			volunteer: {
// 				id: volunteer.id,
// 				name: volunteer.name,
// 				email: volunteer.email
// 			},
// 			reports: {
// 				health: healthReports,
// 				water: waterReports
// 			},
// 			statistics: {
// 				totalHealthReports: healthReports.length,
// 				totalWaterReports: waterReports.length
// 			}
// 		};
// 		res.status(200).json(summary);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch volunteer reports.", error: error.message });
// 	}
// };
// // Get alerts for volunteer
// export const getVolunteerAlerts = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Volunteer ID is required." });
// 	}
// 	try {
// 		const volunteer = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'VOLUNTEER'
// 			}
// 		});
// 		if (!volunteer) {
// 			return res.status(404).json({ message: "Volunteer not found." });
// 		}
// 		const alerts = await prisma.alert.findMany({
// 			where: {
// 				notifiedUsers: {
// 					some: { id: volunteer.id }
// 				}
// 			},
// 			orderBy: { createdAt: 'desc' }
// 		});
// 		res.status(200).json(alerts);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch volunteer alerts.", error: error.message });
// 	}
// };
