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
exports.createHealthReport = exports.getHealthReportById = exports.getHealthReportsByLocation = exports.getHealthReports = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const prisma = new client_1.PrismaClient();
const getHealthReports = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const reports = yield prisma.healthReport.findMany();
        res.status(200).json(reports);
    }
    catch (error) {
        console.error("Error fetching health reports:", error);
        res.status(500).json({ error: "Error getting Health Report" });
    }
});
exports.getHealthReports = getHealthReports;
const getHealthReportsByLocation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { locationId } = req.params;
        const reports = yield prisma.healthReport.findMany({
            where: { locationId: Number(locationId) },
        });
        res.status(200).json(reports);
    }
    catch (error) {
        console.error("Error fetching health reports by location:", error);
        res.status(500).json({ error: "Error getting Health Repotts by Location" });
    }
});
exports.getHealthReportsByLocation = getHealthReportsByLocation;
const getHealthReportById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const report = yield prisma.healthReport.findUnique({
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
        const { userId, symptoms, taste, looks, source, } = req.body;
        //fetch user
        const user = yield prisma.user.findUnique({
            where: { userCognitoId: userId },
            include: { location: true },
        });
        if (!user || !user.location) {
            return res.status(404).json({ error: "User or user location not found" });
        }
        // use ml model to predict disease and severity
        const mlResponse = yield axios_1.default.post("http://fastapi:8000/predictDisease", {
            symptoms,
            taste,
            looks,
            source,
        });
        const { diseasePred, severity } = mlResponse.data;
        // create health report
        console.log("Creating health report...");
        let newReport;
        try {
            newReport = yield prisma.healthReport.create({
                data: {
                    userCognitoId: userId,
                    locationId: user.location.id,
                    symptoms,
                    diseasePred,
                    severity,
                    taste,
                    looks,
                    source,
                },
                include: {
                    location: true,
                    user: true,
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
