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
exports.getVolunteerAlerts = exports.getVolunteerReports = exports.getVolunteerById = exports.getAllVolunteers = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Get all volunteers
const getAllVolunteers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const volunteers = yield prisma.user.findMany({
            where: { role: 'VOLUNTEER' },
            include: {
                location: true,
            }
        });
        if (!volunteers || volunteers.length === 0) {
            return res.status(404).json({ message: "No volunteers found." });
        }
        res.status(200).json(volunteers);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch volunteers.", error: error.message });
    }
});
exports.getAllVolunteers = getAllVolunteers;
// Get volunteer by ID
const getVolunteerById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Volunteer ID is required." });
    }
    try {
        const volunteer = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'VOLUNTEER'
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
        if (!volunteer) {
            return res.status(404).json({ message: "Volunteer not found." });
        }
        res.status(200).json(volunteer);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch volunteer.", error: error.message });
    }
});
exports.getVolunteerById = getVolunteerById;
// Get volunteer's reports summary
const getVolunteerReports = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Volunteer ID is required." });
    }
    try {
        const volunteer = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'VOLUNTEER'
            }
        });
        if (!volunteer) {
            return res.status(404).json({ message: "Volunteer not found." });
        }
        const [healthReports, waterReports] = yield Promise.all([
            prisma.healthReport.findMany({
                where: { userCognitoId: volunteer.userCognitoId },
                include: {
                    location: {
                        select: { address: true, city: true }
                    }
                },
                orderBy: { createdAt: 'desc' }
            }),
            prisma.waterQualityReport.findMany({
                where: { userId: volunteer.id },
                include: {
                    location: {
                        select: { address: true, city: true }
                    }
                },
                orderBy: { createdAt: 'desc' }
            })
        ]);
        const summary = {
            volunteer: {
                id: volunteer.id,
                name: volunteer.name,
                email: volunteer.email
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
        res.status(500).json({ message: "Failed to fetch volunteer reports.", error: error.message });
    }
});
exports.getVolunteerReports = getVolunteerReports;
// Get alerts for volunteer
const getVolunteerAlerts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Volunteer ID is required." });
    }
    try {
        const volunteer = yield prisma.user.findFirst({
            where: {
                id: Number(id),
                role: 'VOLUNTEER'
            }
        });
        if (!volunteer) {
            return res.status(404).json({ message: "Volunteer not found." });
        }
        const alerts = yield prisma.alert.findMany({
            where: {
                notifiedUsers: {
                    some: { id: volunteer.id }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.status(200).json(alerts);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch volunteer alerts.", error: error.message });
    }
});
exports.getVolunteerAlerts = getVolunteerAlerts;
