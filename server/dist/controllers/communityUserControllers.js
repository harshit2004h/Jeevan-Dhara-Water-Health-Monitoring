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
exports.getCommunityUserAlerts = exports.getCommunityUserReports = exports.getCommunityUserById = exports.getAllCommunityUsers = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Get all community users
const getAllCommunityUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const communityUsers = yield prisma.user.findMany({
            where: { role: 'COMMUNITY_USER' },
            include: {
                location: true,
            }
        });
        if (!communityUsers || communityUsers.length === 0) {
            return res.status(404).json({ message: "No community users found." });
        }
        res.status(200).json(communityUsers);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch community users.", error: error.message });
    }
});
exports.getAllCommunityUsers = getAllCommunityUsers;
// Get community user by ID
const getCommunityUserById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Community user ID is required." });
    }
    try {
        const communityUser = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'COMMUNITY_USER'
            },
            include: {
                location: true,
                reports: {
                    orderBy: { createdAt: 'desc' }
                },
                waterReports: {
                    orderBy: { createdAt: 'desc' }
                },
                alerts: {
                    orderBy: { createdAt: 'desc' },
                    take: 10
                }
            }
        });
        if (!communityUser) {
            return res.status(404).json({ message: "Community user not found." });
        }
        res.status(200).json(communityUser);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch community user.", error: error.message });
    }
});
exports.getCommunityUserById = getCommunityUserById;
// Get community user's reports summary
const getCommunityUserReports = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Community user ID is required." });
    }
    try {
        const communityUser = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'COMMUNITY_USER'
            }
        });
        if (!communityUser) {
            return res.status(404).json({ message: "Community user not found." });
        }
        const [healthReports, waterReports] = yield Promise.all([
            prisma.healthReport.findMany({
                where: { userCognitoId: communityUser.userCognitoId },
                include: {
                    location: {
                        select: { address: true, city: true }
                    }
                },
                orderBy: { createdAt: 'desc' }
            }),
            prisma.waterQualityReport.findMany({
                where: { userId: communityUser.id },
                include: {
                    location: {
                        select: { address: true, city: true }
                    }
                },
                orderBy: { createdAt: 'desc' }
            })
        ]);
        const summary = {
            user: {
                id: communityUser.id,
                name: communityUser.name,
                email: communityUser.email
            },
            reports: {
                health: healthReports,
                water: waterReports
            },
            statistics: {
                totalHealthReports: healthReports.length,
                totalWaterReports: waterReports.length
            }
        };
        res.status(200).json(summary);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch community user reports.", error: error.message });
    }
});
exports.getCommunityUserReports = getCommunityUserReports;
// Get alerts for community user
const getCommunityUserAlerts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Community user ID is required." });
    }
    try {
        const communityUser = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'COMMUNITY_USER'
            }
        });
        if (!communityUser) {
            return res.status(404).json({ message: "Community user not found." });
        }
        const alerts = yield prisma.alert.findMany({
            where: {
                notifiedUsers: {
                    some: { id: communityUser.id }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.status(200).json(alerts);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch community user alerts.", error: error.message });
    }
});
exports.getCommunityUserAlerts = getCommunityUserAlerts;
