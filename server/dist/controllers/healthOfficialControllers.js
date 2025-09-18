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
exports.getDiseaseOutbreakAnalysis = exports.getHealthReportsOverview = exports.getHealthOfficialById = exports.getAllHealthOfficials = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Get all health officials
const getAllHealthOfficials = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const healthOfficials = yield prisma.user.findMany({
            where: { role: 'HEALTH_OFFICIAL' },
            include: {
                location: true,
            }
        });
        if (!healthOfficials || healthOfficials.length === 0) {
            return res.status(404).json({ message: "No health officials found." });
        }
        res.status(200).json(healthOfficials);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch health officials.", error: error.message });
    }
});
exports.getAllHealthOfficials = getAllHealthOfficials;
// Get health official by ID
const getHealthOfficialById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Health official ID is required." });
    }
    try {
        const healthOfficial = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'HEALTH_OFFICIAL'
            },
            include: {
                location: true,
                reports: {
                    orderBy: { createdAt: 'desc' }
                },
                waterReports: {
                    orderBy: { createdAt: 'desc' }
                }
            }
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        res.status(200).json(healthOfficial);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch health official.", error: error.message });
    }
});
exports.getHealthOfficialById = getHealthOfficialById;
// Get health reports overview for health official
const getHealthReportsOverview = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Health official ID is required." });
    }
    try {
        const healthOfficial = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'HEALTH_OFFICIAL'
            }
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        // Get health reports in their location/area
        const healthReports = yield prisma.healthReport.findMany({
            where: {
                locationId: healthOfficial.locationId || undefined
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true
                    }
                },
                location: true
            },
            orderBy: { createdAt: 'desc' },
            take: 20
        });
        // Get summary statistics
        const [totalReports, criticalReports, recentReports] = yield Promise.all([
            prisma.healthReport.count({
                where: { locationId: healthOfficial.locationId || undefined }
            }),
            prisma.healthReport.count({
                where: {
                    locationId: healthOfficial.locationId || undefined,
                    severity: { gte: 8.0 }
                }
            }),
            prisma.healthReport.count({
                where: {
                    locationId: healthOfficial.locationId || undefined,
                    createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
                }
            })
        ]);
        const overview = {
            healthOfficial: {
                id: healthOfficial.id,
                name: healthOfficial.name,
                email: healthOfficial.email
            },
            statistics: {
                totalReports,
                criticalReports,
                recentReports
            },
            reports: healthReports
        };
        res.status(200).json(overview);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch health reports overview.", error: error.message });
    }
});
exports.getHealthReportsOverview = getHealthReportsOverview;
// Get disease outbreak analysis for health official
const getDiseaseOutbreakAnalysis = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Health official ID is required." });
    }
    try {
        const healthOfficial = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'HEALTH_OFFICIAL'
            }
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        // Get disease frequency in their area
        const diseaseAnalysis = yield prisma.healthReport.groupBy({
            by: ['diseasePred'],
            where: {
                locationId: healthOfficial.locationId || undefined,
                createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
            },
            _count: {
                diseasePred: true
            },
            orderBy: {
                _count: {
                    diseasePred: 'desc'
                }
            }
        });
        // Get recent critical cases
        const criticalCases = yield prisma.healthReport.findMany({
            where: {
                locationId: healthOfficial.locationId || undefined,
                severity: { gte: 8.0 },
                createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
            },
            include: {
                user: {
                    select: {
                        name: true,
                        phone: true
                    }
                },
                location: true
            },
            orderBy: { createdAt: 'desc' }
        });
        const analysis = {
            healthOfficial: {
                id: healthOfficial.id,
                name: healthOfficial.name
            },
            diseaseFrequency: diseaseAnalysis,
            criticalCases
        };
        res.status(200).json(analysis);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch disease outbreak analysis.", error: error.message });
    }
});
exports.getDiseaseOutbreakAnalysis = getDiseaseOutbreakAnalysis;
