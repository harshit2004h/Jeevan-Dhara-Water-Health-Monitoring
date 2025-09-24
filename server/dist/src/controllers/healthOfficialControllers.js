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
exports.getTaskCreatedByHealthOfficial = exports.getVolunteerByTaskId = exports.createTask = exports.getTotalCasesByCluster = exports.getHealthReportsOfUser = exports.getUsersByDisease = exports.getTotalCasesByCity = exports.getTotalCasesByState = exports.updateHealthOfficialById = exports.deleteHealthOfficialById = exports.getHealthOfficialByFilter = exports.getHealthOfficialById = exports.updateHealthOfficialOnboarding = exports.createHealthOfficial = void 0;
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
        // Check if user with same email or phone number already exists
        const existingUser = yield prisma.healthOfficial.findFirst({
            where: {
                email: email,
            },
        });
        if (existingUser) {
            return res.status(409).json({
                message: "Health Official with same email or phone number already exists.",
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
            throw new Error(`No location cluster found for constituency: ${(clusterDetails === null || clusterDetails === void 0 ? void 0 : clusterDetails.constituency) || "unknown"}. Proceeding without cluster association.`);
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
        const { id } = req.params;
        if (!id) {
            return res
                .status(400)
                .json({ message: "Health official ID is required." });
        }
        const healthOfficial = yield prisma.healthOfficial.delete({
            where: { id: Number(id) },
        });
        res.status(200).json({
            message: "Health official deleted successfully.",
            healthOfficial,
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
        //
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
const getTotalCasesByState = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { state } = req.query;
        if (!state) {
            return res.status(400).json({ message: "State is required" });
        }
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
        //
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
const getUsersByDisease = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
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
const getHealthReportsOfUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch health reports of user.",
            error: errorMessage,
        });
    }
});
exports.getHealthReportsOfUser = getHealthReportsOfUser;
const getTotalCasesByCluster = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch total cases by cluster.",
            error: errorMessage,
        });
    }
});
exports.getTotalCasesByCluster = getTotalCasesByCluster;
const createTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to create task.",
            error: errorMessage,
        });
    }
});
exports.createTask = createTask;
const getVolunteerByTaskId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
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
const getTaskCreatedByHealthOfficial = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch tasks created by health official.",
            error: errorMessage,
        });
    }
});
exports.getTaskCreatedByHealthOfficial = getTaskCreatedByHealthOfficial;
//Previous work on health officials (commented out)
// // Get all health officials
// export const getAllHealthOfficials = async (req: Request, res: Response) => {
// 	try {
// 		const healthOfficials = await prisma.user.findMany({
// 			where: { role: 'HEALTH_OFFICIAL' },
// 			include: {
// 				location: true,
// 			}
// 		});
// 		if (!healthOfficials || healthOfficials.length === 0) {
// 			return res.status(404).json({ message: "No health officials found." });
// 		}
// 		res.status(200).json(healthOfficials);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch health officials.", error: error.message });
// 	}
// };
// // Get health official by ID
// export const getHealthOfficialById = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Health official ID is required." });
// 	}
// 	try {
// 		const healthOfficial = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'HEALTH_OFFICIAL'
// 			},
// 			include: {
// 				location: true,
// 				reports: {
// 					orderBy: { createdAt: 'desc' }
// 				},
// 				waterReports: {
// 					orderBy: { createdAt: 'desc' }
// 				}
// 			}
// 		});
// 		if (!healthOfficial) {
// 			return res.status(404).json({ message: "Health official not found." });
// 		}
// 		res.status(200).json(healthOfficial);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch health official.", error: error.message });
// 	}
// };
// // Get health reports overview for health official
// export const getHealthReportsOverview = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Health official ID is required." });
// 	}
// 	try {
// 		const healthOfficial = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'HEALTH_OFFICIAL'
// 			}
// 		});
// 		if (!healthOfficial) {
// 			return res.status(404).json({ message: "Health official not found." });
// 		}
// 		// Get health reports in their location/area
// 		const healthReports = await prisma.healthReport.findMany({
// 			where: {
// 				locationId: healthOfficial.locationId || undefined
// 			},
// 			include: {
// 				user: {
// 					select: {
// 						id: true,
// 						name: true,
// 						email: true,
// 						phone: true
// 					}
// 				},
// 				location: true
// 			},
// 			orderBy: { createdAt: 'desc' },
// 			take: 20
// 		});
// 		// Get summary statistics
// 		const [totalReports, criticalReports, recentReports] = await Promise.all([
// 			prisma.healthReport.count({
// 				where: { locationId: healthOfficial.locationId || undefined }
// 			}),
// 			prisma.healthReport.count({
// 				where: {
// 					locationId: healthOfficial.locationId || undefined,
// 					severity: { gte: 8.0 }
// 				}
// 			}),
// 			prisma.healthReport.count({
// 				where: {
// 					locationId: healthOfficial.locationId || undefined,
// 					createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
// 				}
// 			})
// 		]);
// 		const overview = {
// 			healthOfficial: {
// 				id: healthOfficial.id,
// 				name: healthOfficial.name,
// 				email: healthOfficial.email
// 			},
// 			statistics: {
// 				totalReports,
// 				criticalReports,
// 				recentReports
// 			},
// 			reports: healthReports
// 		};
// 		res.status(200).json(overview);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch health reports overview.", error: error.message });
// 	}
// };
// // Get disease outbreak analysis for health official
// export const getDiseaseOutbreakAnalysis = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Health official ID is required." });
// 	}
// 	try {
// 		const healthOfficial = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'HEALTH_OFFICIAL'
// 			}
// 		});
// 		if (!healthOfficial) {
// 			return res.status(404).json({ message: "Health official not found." });
// 		}
// 		// Get disease frequency in their area
// 		const diseaseAnalysis = await prisma.healthReport.groupBy({
// 			by: ['diseasePred'],
// 			where: {
// 				locationId: healthOfficial.locationId || undefined,
// 				createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
// 			},
// 			_count: {
// 				diseasePred: true
// 			},
// 			orderBy: {
// 				_count: {
// 					diseasePred: 'desc'
// 				}
// 			}
// 		});
// 		// Get recent critical cases
// 		const criticalCases = await prisma.healthReport.findMany({
// 			where: {
// 				locationId: healthOfficial.locationId || undefined,
// 				severity: { gte: 8.0 },
// 				createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
// 			},
// 			include: {
// 				user: {
// 					select: {
// 						name: true,
// 						phone: true
// 					}
// 				},
// 				location: true
// 			},
// 			orderBy: { createdAt: 'desc' }
// 		});
// 		const analysis = {
// 			healthOfficial: {
// 				id: healthOfficial.id,
// 				name: healthOfficial.name
// 			},
// 			diseaseFrequency: diseaseAnalysis,
// 			criticalCases
// 		};
// 		res.status(200).json(analysis);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch disease outbreak analysis.", error: error.message });
// 	}
// };
