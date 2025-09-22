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
exports.updateVolunteerById = exports.deleteVolunteerById = exports.updateHealthOfficialById = exports.deleteHealthOfficialById = exports.updateCommunityUserById = exports.deleteCommunityUserById = exports.sendAlertByClusterId = exports.showAllCommunityUsers = exports.showAllVolunteers = exports.showAllHealthOfficials = exports.showAllUsers = exports.updateAdminById = exports.deleteAdminById = exports.getAdminById = exports.createAdmin = void 0;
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
                "User-Agent": "RealEstateRental (testdesk.personal@gmail.com)",
                "Accept-Language": "en",
            },
        });
        if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
            console.log("Trying structured query...");
            geocodingResponse = yield axios_1.default.get(geocodingUrl2, {
                headers: {
                    "User-Agent": "RealEstateRental (testdesk.personal@gmail.com)",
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
                    "User-Agent": "RealEstateRental (testdesk.personal@gmail.com)",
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
        // Create location with better error handling
        console.log("Creating location...");
        let location;
        try {
            const clusterId = locationCluster ? locationCluster.id : null;
            const locationResult = yield prisma.$queryRaw `
            INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "clusterId", "createdAt", "updatedAt")
            VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), ${clusterId}, NOW(), NOW())
            RETURNING id, address, city, state, country, "postalCode", "clusterId";
            `;
            location = locationResult[0];
            console.log("Location created successfully:", location);
            const newCount = locationCluster
                ? locationCluster.count + 1
                : 1;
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
        const newAdmin = yield prisma.admin.create({
            data: {
                name,
                email,
                role,
                phone: phoneNumber,
                cognitoId,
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
        //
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
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to update admin.", error: errorMessage });
    }
});
exports.updateAdminById = updateAdminById;
const showAllUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to fetch users.", error: errorMessage });
    }
});
exports.showAllUsers = showAllUsers;
const showAllHealthOfficials = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res.status(500).json({
            message: "Failed to fetch health officials.",
            error: errorMessage,
        });
    }
});
exports.showAllHealthOfficials = showAllHealthOfficials;
const showAllVolunteers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to fetch volunteers.", error: errorMessage });
    }
});
exports.showAllVolunteers = showAllVolunteers;
const showAllCommunityUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res.status(500).json({
            message: "Failed to fetch community users.",
            error: errorMessage,
        });
    }
});
exports.showAllCommunityUsers = showAllCommunityUsers;
const sendAlertByClusterId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res.status(500).json({
            message: "Failed to send alert by cluster ID.",
            error: errorMessage,
        });
    }
});
exports.sendAlertByClusterId = sendAlertByClusterId;
const deleteCommunityUserById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to delete community user.",
            error: errorMessage,
        });
    }
});
exports.deleteCommunityUserById = deleteCommunityUserById;
const updateCommunityUserById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to update community user.",
            error: errorMessage,
        });
    }
});
exports.updateCommunityUserById = updateCommunityUserById;
const deleteHealthOfficialById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //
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
//Old controllers
// // Get all admins
// export const getAllAdmins = async (req: Request, res: Response) => {
// 	try {
// 		const admins = await prisma.user.findMany({
// 			where: { role: 'ADMIN' },
// 			include: {
// 				location: true
// 			}
// 		});
// 		if (!admins || admins.length === 0) {
// 			return res.status(404).json({ message: "No admins found." });
// 		}
// 		res.status(200).json(admins);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch admins.", error: error.message });
// 	}
// };
// // Get admin by ID
// export const getAdminById = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	if (!id) {
// 		return res.status(400).json({ message: "Admin ID is required." });
// 	}
// 	try {
// 		const admin = await prisma.user.findFirst({
// 			where: {
// 				id: Number(id),
// 				role: 'ADMIN'
// 			},
// 			include: {
// 				location: true,
// 				reports: {
// 					orderBy: { createdAt: 'desc' },
// 					take: 10
// 				},
// 				waterReports: {
// 					orderBy: { createdAt: 'desc' },
// 					take: 10
// 				},
// 				alerts: {
// 					orderBy: { createdAt: 'desc' },
// 					take: 10
// 				}
// 			}
// 		});
// 		if (!admin) {
// 			return res.status(404).json({ message: "Admin not found." });
// 		}
// 		res.status(200).json(admin);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch admin.", error: error.message });
// 	}
// };
// // Get system overview (admin dashboard)
// export const getSystemOverview = async (req: Request, res: Response) => {
// 	try {
// 		// Get counts of all entities in the system
// 		const [
// 			totalUsers,
// 			totalVolunteers,
// 			totalHealthOfficials,
// 			totalCommunityUsers,
// 			totalAdmins,
// 			totalHealthReports,
// 			totalWaterReports,
// 			totalAlerts,
// 			totalLocations
// 		] = await Promise.all([
// 			prisma.user.count(),
// 			prisma.user.count({ where: { role: 'VOLUNTEER' } }),
// 			prisma.user.count({ where: { role: 'HEALTH_OFFICIAL' } }),
// 			prisma.user.count({ where: { role: 'COMMUNITY_USER' } }),
// 			prisma.user.count({ where: { role: 'ADMIN' } }),
// 			prisma.healthReport.count(),
// 			prisma.waterQualityReport.count(),
// 			prisma.alert.count(),
// 			prisma.location.count()
// 		]);
// 		// Get recent activity
// 		const recentHealthReports = await prisma.healthReport.findMany({
// 			orderBy: { createdAt: 'desc' },
// 			take: 5,
// 			include: {
// 				user: {
// 					select: { name: true, email: true }
// 				},
// 				location: {
// 					select: { address: true, city: true }
// 				}
// 			}
// 		});
// 		const recentAlerts = await prisma.alert.findMany({
// 			orderBy: { createdAt: 'desc' },
// 			take: 5
// 		});
// 		const overview = {
// 			statistics: {
// 				users: {
// 					total: totalUsers,
// 					volunteers: totalVolunteers,
// 					healthOfficials: totalHealthOfficials,
// 					communityUsers: totalCommunityUsers,
// 					admins: totalAdmins
// 				},
// 				reports: {
// 					healthReports: totalHealthReports,
// 					waterReports: totalWaterReports
// 				},
// 				alerts: totalAlerts,
// 				locations: totalLocations
// 			},
// 			recentActivity: {
// 				healthReports: recentHealthReports,
// 				alerts: recentAlerts
// 			}
// 		};
// 		res.status(200).json(overview);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch system overview.", error: error.message });
// 	}
// };
// // Get user management data
// export const getUserManagement = async (req: Request, res: Response) => {
// 	try {
// 		const users = await prisma.user.findMany({
// 			include: {
// 				location: {
// 					select: {
// 						address: true,
// 						city: true,
// 						state: true
// 					}
// 				},
// 				_count: {
// 					select: {
// 						reports: true,
// 						waterReports: true
// 					}
// 				}
// 			},
// 			orderBy: { createdAt: 'desc' }
// 		});
//         if(!users || users.length === 0) {
//             return res.status(404).json({ message: "No users found." });
//         }
// 		res.status(200).json(users);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch user management data.", error: error.message });
// 	}
// };
// // Get reports management data
// export const getReportsManagement = async (req: Request, res: Response) => {
// 	try {
// 		const [healthReports, waterReports] = await Promise.all([
// 			prisma.healthReport.findMany({
// 				include: {
// 					user: {
// 						select: { name: true, email: true, phone: true }
// 					},
// 					location: {
// 						select: { address: true, city: true, state: true }
// 					}
// 				},
// 				orderBy: { createdAt: 'desc' },
// 				take: 50
// 			}),
// 			prisma.waterQualityReport.findMany({
// 				include: {
// 					user: {
// 						select: { name: true, email: true, phone: true }
// 					},
// 					location: {
// 						select: { address: true, city: true, state: true }
// 					}
// 				},
// 				orderBy: { createdAt: 'desc' },
// 				take: 50
// 			})
// 		]);
//         if((!healthReports || healthReports.length === 0) && (!waterReports || waterReports.length === 0)) {
//             return res.status(404).json({ message: "No reports found." });
//         }
// 		res.status(200).json({
// 			healthReports,
// 			waterReports
// 		});
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch reports management data.", error: error.message });
// 	}
// };
// // Get alerts management data
// export const getAlertsManagement = async (req: Request, res: Response) => {
// 	try {
// 		const alerts = await prisma.alert.findMany({
// 			include: {
// 				notifiedUsers: {
// 					select: {
// 						id: true,
// 						name: true,
// 						email: true,
// 						phone: true
// 					}
// 				}
// 			},
// 			orderBy: { createdAt: 'desc' }
// 		});
//         if(!alerts || alerts.length === 0) {
//             return res.status(404).json({ message: "No alerts found." });
//         }
// 		res.status(200).json(alerts);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to fetch alerts management data.", error: error.message });
// 	}
// };
// // Update user role (admin function)
// // export const updateUserRole = async (req: Request, res: Response) => {
// // 	const { userId, newRole } = req.body;
// // 	if (!userId || !newRole) {
// // 		return res.status(400).json({ message: "User ID and new role are required." });
// // 	}
// // 	// Validate role
// // 	const validRoles = ['VOLUNTEER', 'COMMUNITY_USER', 'NGO', 'HEALTH_OFFICIAL', 'ADMIN'];
// // 	if (!validRoles.includes(newRole)) {
// // 		return res.status(400).json({ message: "Invalid role provided." });
// // 	}
// // 	try {
// // 		const updatedUser = await prisma.user.update({
// // 			where: { id: Number(userId) },
// // 			data: { role: newRole },
// // 			include: {
// // 				location: true
// // 			}
// // 		});
// // 		res.status(200).json(updatedUser);
// // 	} catch (error: any) {
// // 		res.status(500).json({ message: "Failed to update user role.", error: error.message });
// // 	}
// // };
