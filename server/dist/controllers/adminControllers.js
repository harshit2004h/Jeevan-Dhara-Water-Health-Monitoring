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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAlertsManagement = exports.getReportsManagement = exports.getUserManagement = exports.getSystemOverview = exports.getAdminById = exports.getAllAdmins = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Get all admins
const getAllAdmins = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const admins = yield prisma.user.findMany({
            where: { role: 'ADMIN' },
            include: {
                location: true
            }
        });
        if (!admins || admins.length === 0) {
            return res.status(404).json({ message: "No admins found." });
        }
        res.status(200).json(admins);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch admins.", error: error.message });
    }
});
exports.getAllAdmins = getAllAdmins;
// Get admin by ID
const getAdminById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Admin ID is required." });
    }
    try {
        const admin = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'ADMIN'
            },
            include: {
                location: true,
                reports: {
                    orderBy: { createdAt: 'desc' },
                    take: 10
                },
                waterReports: {
                    orderBy: { createdAt: 'desc' },
                    take: 10
                },
                alerts: {
                    orderBy: { createdAt: 'desc' },
                    take: 10
                }
            }
        });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found." });
        }
        res.status(200).json(admin);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch admin.", error: error.message });
    }
});
exports.getAdminById = getAdminById;
// Get system overview (admin dashboard)
const getSystemOverview = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Get counts of all entities in the system
        const [totalUsers, totalVolunteers, totalHealthOfficials, totalCommunityUsers, totalAdmins, totalHealthReports, totalWaterReports, totalAlerts, totalLocations] = yield Promise.all([
            prisma.user.count(),
            prisma.user.count({ where: { role: 'VOLUNTEER' } }),
            prisma.user.count({ where: { role: 'HEALTH_OFFICIAL' } }),
            prisma.user.count({ where: { role: 'COMMUNITY_USER' } }),
            prisma.user.count({ where: { role: 'ADMIN' } }),
            prisma.healthReport.count(),
            prisma.waterQualityReport.count(),
            prisma.alert.count(),
            prisma.location.count()
        ]);
        // Get recent activity
        const recentHealthReports = yield prisma.healthReport.findMany({
            orderBy: { createdAt: 'desc' },
            take: 5,
            include: {
                user: {
                    select: { name: true, email: true }
                },
                location: {
                    select: { address: true, city: true }
                }
            }
        });
        const recentAlerts = yield prisma.alert.findMany({
            orderBy: { createdAt: 'desc' },
            take: 5
        });
        const overview = {
            statistics: {
                users: {
                    total: totalUsers,
                    volunteers: totalVolunteers,
                    healthOfficials: totalHealthOfficials,
                    communityUsers: totalCommunityUsers,
                    admins: totalAdmins
                },
                reports: {
                    healthReports: totalHealthReports,
                    waterReports: totalWaterReports
                },
                alerts: totalAlerts,
                locations: totalLocations
            },
            recentActivity: {
                healthReports: recentHealthReports,
                alerts: recentAlerts
            }
        };
        res.status(200).json(overview);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch system overview.", error: error.message });
    }
});
exports.getSystemOverview = getSystemOverview;
// Get user management data
const getUserManagement = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield prisma.user.findMany({
            include: {
                location: {
                    select: {
                        address: true,
                        city: true,
                        state: true
                    }
                },
                _count: {
                    select: {
                        reports: true,
                        waterReports: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        if (!users || users.length === 0) {
            return res.status(404).json({ message: "No users found." });
        }
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch user management data.", error: error.message });
    }
});
exports.getUserManagement = getUserManagement;
// Get reports management data
const getReportsManagement = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const [healthReports, waterReports] = yield Promise.all([
            prisma.healthReport.findMany({
                include: {
                    user: {
                        select: { name: true, email: true, phone: true }
                    },
                    location: {
                        select: { address: true, city: true, state: true }
                    }
                },
                orderBy: { createdAt: 'desc' },
                take: 50
            }),
            prisma.waterQualityReport.findMany({
                include: {
                    user: {
                        select: { name: true, email: true, phone: true }
                    },
                    location: {
                        select: { address: true, city: true, state: true }
                    }
                },
                orderBy: { createdAt: 'desc' },
                take: 50
            })
        ]);
        if ((!healthReports || healthReports.length === 0) && (!waterReports || waterReports.length === 0)) {
            return res.status(404).json({ message: "No reports found." });
        }
        res.status(200).json({
            healthReports,
            waterReports
        });
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch reports management data.", error: error.message });
    }
});
exports.getReportsManagement = getReportsManagement;
// Get alerts management data
const getAlertsManagement = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const alerts = yield prisma.alert.findMany({
            include: {
                notifiedUsers: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        if (!alerts || alerts.length === 0) {
            return res.status(404).json({ message: "No alerts found." });
        }
        res.status(200).json(alerts);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch alerts management data.", error: error.message });
    }
});
exports.getAlertsManagement = getAlertsManagement;
// Update user role (admin function)
// export const updateUserRole = async (req: Request, res: Response) => {
// 	const { userId, newRole } = req.body;
// 	if (!userId || !newRole) {
// 		return res.status(400).json({ message: "User ID and new role are required." });
// 	}
// 	// Validate role
// 	const validRoles = ['VOLUNTEER', 'COMMUNITY_USER', 'NGO', 'HEALTH_OFFICIAL', 'ADMIN'];
// 	if (!validRoles.includes(newRole)) {
// 		return res.status(400).json({ message: "Invalid role provided." });
// 	}
// 	try {
// 		const updatedUser = await prisma.user.update({
// 			where: { id: Number(userId) },
// 			data: { role: newRole },
// 			include: {
// 				location: true
// 			}
// 		});
// 		res.status(200).json(updatedUser);
// 	} catch (error: any) {
// 		res.status(500).json({ message: "Failed to update user role.", error: error.message });
// 	}
// };
