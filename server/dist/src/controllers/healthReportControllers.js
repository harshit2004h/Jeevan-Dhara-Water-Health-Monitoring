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
exports.createHealthReport = exports.getHealthReportById = exports.getHealthReportsByUser = exports.getHealthReports = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const prisma = new client_1.PrismaClient();
const getHealthReports = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const reports = yield prisma.healthReportSelf.findMany();
        res.status(200).json(reports);
    }
    catch (error) {
        console.error("Error fetching health reports:", error);
        res.status(500).json({ error: "Error getting Health Report" });
    }
});
exports.getHealthReports = getHealthReports;
const getHealthReportsByUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        let reports = yield prisma.healthReportSelf.findMany({
            where: {
                communityUserId: cognitoId,
            },
        });
        if (!reports || reports.length === 0) {
            reports = yield prisma.healthReportSelf.findMany({
                where: {
                    healthOfficialId: cognitoId,
                },
            });
        }
        if (!reports || reports.length === 0) {
            reports = yield prisma.healthReportSelf.findMany({
                where: {
                    volunteerId: cognitoId,
                },
            });
        }
        res.status(200).json(reports);
    }
    catch (error) {
        console.error("Error fetching health reports by user:", error);
        res.status(500).json({ error: "Error getting Health Reports by User" });
    }
});
exports.getHealthReportsByUser = getHealthReportsByUser;
const getHealthReportById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const report = yield prisma.healthReportSelf.findUnique({
            where: { id: Number(id) },
        });
        res.status(200).json(report);
    }
    catch (error) {
        console.error("Error fetching health report by ID:", error);
        res.status(500).json({ error: "Error getting Health Report by ID" });
    }
});
exports.getHealthReportById = getHealthReportById;
const createHealthReport = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId, age, gender, symptoms, symptomsSeverity, symptomsDuration, symptomsOnset, currentMedications, chronicConditions, additionalNotes, } = req.body;
        //find user
        let user = null;
        // Try to find user in CommunityUser table first
        user = yield prisma.communityUser.findUnique({
            where: { cognitoId: cognitoId },
            include: { location: true },
        });
        // If not found, try HealthOfficial table
        if (!user) {
            user = yield prisma.healthOfficial.findUnique({
                where: { cognitoId: cognitoId },
                include: { location: true },
            });
        }
        // If still not found, try Volunteer table
        if (!user) {
            user = yield prisma.volunteer.findUnique({
                where: { cognitoId: cognitoId },
                include: { location: true },
            });
        }
        // If still not found, try Admin table
        if (!user) {
            user = yield prisma.admin.findUnique({
                where: { cognitoId: cognitoId },
                include: { location: true },
            });
        }
        if (!user || !user.location) {
            return res.status(404).json({ error: "User or user location not found" });
        }
        // use ml model to predict disease and severity
        const mlResponse = yield axios_1.default.post("http://fastapi:8000/predictDisease", {
            age,
            gender,
            symptoms,
            symptomsSeverity,
            symptomsDuration,
            symptomsOnset,
        });
        const { diseasePredicted, severity } = mlResponse.data;
        // create health report
        console.log("Creating health report...");
        let newReport;
        try {
            // Determine user type and set appropriate field
            let reportData = {
                symptoms,
                diseasePredicted,
                severity,
                symptomsSeverity,
                symptomsDuration,
                symptomsOnset,
                currentMedication: currentMedications,
                cronicConditions: chronicConditions ? [chronicConditions] : [],
                additionalNotes,
                status: "ACTIVE",
                userType: user.role,
            };
            // Set the appropriate user ID field based on user type
            if (user.role === "COMMUNITY_USER") {
                reportData.communityUserId = cognitoId;
            }
            else if (user.role === "HEALTH_OFFICIAL") {
                reportData.healthOfficialId = cognitoId;
            }
            else if (user.role === "VOLUNTEER") {
                reportData.volunteerId = cognitoId;
            }
            newReport = yield prisma.healthReportSelf.create({
                data: reportData,
                include: {
                    communityUser: true,
                    healthOfficial: true,
                    volunteer: true,
                },
            });
            console.log("Health report created successfully:", newReport);
        }
        catch (reportError) {
            console.error("Health report creation error:", reportError);
            throw new Error(`Failed to create health report: ${reportError.message}`);
        }
        res.status(201).json(newReport);
    }
    catch (error) {
        console.error("Error creating health report:", error);
        res.status(500).json({ message: "Error creating health report" });
    }
});
exports.createHealthReport = createHealthReport;
