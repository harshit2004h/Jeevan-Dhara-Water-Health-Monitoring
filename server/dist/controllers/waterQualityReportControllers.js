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
exports.createWaterQualityReport = exports.getWaterQualityReportsByUser = exports.getWaterQualityReports = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const prisma = new client_1.PrismaClient();
const getWaterQualityReports = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const reports = yield prisma.waterQualityReport.findMany();
        res.status(200).json(reports);
    }
    catch (error) {
        console.error("Error fetching water quality reports:", error);
        res.status(500).json({ error: "Error fetching " });
    }
});
exports.getWaterQualityReports = getWaterQualityReports;
const getWaterQualityReportsByUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId } = req.params;
        const reports = yield prisma.waterQualityReport.findMany({
            where: { userId: Number(userId) },
        });
        res.status(200).json(reports);
    }
    catch (error) {
        console.error("Error fetching water quality reports by user:", error);
        res
            .status(500)
            .json({ error: "Error fetching water quality reports by user" });
    }
});
exports.getWaterQualityReportsByUser = getWaterQualityReportsByUser;
const createWaterQualityReport = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { userId, pHlevel, hardness, tds, chloramines, sulfdates, conductivity, organicCarbon, trihalomethanes, turbidity, deviceId, } = req.body;
        // Validate required fields
        if (!userId ||
            pHlevel === undefined ||
            hardness === undefined ||
            tds === undefined ||
            chloramines === undefined ||
            sulfdates === undefined ||
            conductivity === undefined ||
            organicCarbon === undefined ||
            trihalomethanes === undefined ||
            turbidity === undefined ||
            deviceId === undefined) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        // predict water quality here using ML model
        const qualityPred = yield axios_1.default.post("http://fastapi:8000/predictWaterQuality", {
            pHlevel,
            hardness,
            tds,
            chloramines,
            sulfdates,
            conductivity,
            organicCarbon,
            trihalomethanes,
            turbidity,
        });
        const qualityPrediction = qualityPred.data; // Extract the prediction value
        //fetch user
        const user = yield prisma.user.findUnique({
            where: { userCognitoId: userId },
            include: { location: true },
        });
        if (!user || !user.location) {
            return res.status(404).json({ error: "User or user location not found" });
        }
        //create water quality report
        console.log("Creating water quality report...");
        let newReport;
        try {
            newReport = yield prisma.waterQualityReport.create({
                data: {
                    userId: Number(userId),
                    locationId: (_a = user === null || user === void 0 ? void 0 : user.location) === null || _a === void 0 ? void 0 : _a.id,
                    pHlevel,
                    qualityPred: qualityPrediction,
                    hardness,
                    tds,
                    chloramines,
                    suflates: sulfdates,
                    conductivity,
                    organicCarbon,
                    deviceId,
                    trihalomethanes,
                    turbidity,
                },
                include: {
                    location: true,
                    user: true,
                },
            });
            console.log("Water quality report created successfully:", newReport);
        }
        catch (reportError) {
            console.error("Water quality report creation error:", reportError);
            throw new Error(`Failed to create water quality report: ${reportError.message}`);
        }
        res.status(201).json(newReport);
    }
    catch (error) {
        console.error("Error creating water quality report:", error);
        res.status(500).json({ error: "Error creating water quality report" });
    }
});
exports.createWaterQualityReport = createWaterQualityReport;
