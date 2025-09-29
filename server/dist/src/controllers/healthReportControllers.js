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
exports.createHealthReportForOthers = exports.getHealthReportsByCluster = exports.getHealthReportsOfUserById = exports.createHealthReport = exports.getHealthReportById = exports.getHealthReports = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const alertControllers_1 = require("./alertControllers");
const prisma = new client_1.PrismaClient();
// Helper function to trigger alert checking when a health report is created
const triggerAlertCheck = (clusterId, severity) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Only check for alerts if severity is high enough (>= 0.65)
        if (severity >= 0.65) {
            console.log(`Checking alert conditions for cluster ${clusterId} due to high severity report (${severity})`);
            // Create a mock request and response for the sendAlertByClusterId function
            const mockReq = {
                params: { clusterId: clusterId.toString() },
            };
            const mockRes = {
                status: (code) => ({
                    json: (data) => {
                        console.log(`Alert check result for cluster ${clusterId}:`, {
                            statusCode: code,
                            data,
                        });
                        return mockRes;
                    },
                }),
            };
            // Call the sendAlertByClusterId function
            yield (0, alertControllers_1.sendAlertByClusterId)(mockReq, mockRes);
        }
    }
    catch (error) {
        console.error(`Error triggering alert check for cluster ${clusterId}:`, error);
        // Don't throw the error to avoid interrupting the health report creation process
    }
});
const getHealthReports = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Get all self reports
        const selfReports = yield prisma.healthReportSelf.findMany({
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                volunteer: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                healthOfficial: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        // Get all reports created by volunteers for OTHER
        const othersReports = yield prisma.healthReportOthers.findMany({
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                reporter: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                    },
                },
                patientLocation: {
                    select: {
                        address: true,
                        city: true,
                        state: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        // Format the reports with type indicators
        const formattedSelfReports = selfReports.map((report) => (Object.assign(Object.assign({}, report), { reportType: "self", user: report.communityUser || report.volunteer || report.healthOfficial })));
        const formattedOthersReports = othersReports.map((report) => (Object.assign(Object.assign({}, report), { reportType: "reported_by_volunteer", user: report.communityUser, reporter: report.reporter, patientLocation: report.patientLocation })));
        // Combine all reports and sort by creation date
        const allReports = [
            ...formattedSelfReports,
            ...formattedOthersReports,
        ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        res.status(200).json({
            message: "All health reports fetched successfully.",
            data: allReports,
            statistics: {
                totalReports: allReports.length,
                selfReports: formattedSelfReports.length,
                othersReports: formattedOthersReports.length,
            },
        });
    }
    catch (error) {
        console.error("Error fetching health reports:", error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Error getting Health Reports",
            error: errorMessage,
        });
    }
});
exports.getHealthReports = getHealthReports;
const getHealthReportById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "Report ID is required." });
        }
        const reportId = Number(id);
        if (isNaN(reportId)) {
            return res.status(400).json({ message: "Invalid report ID format." });
        }
        // Try to find the report in HealthReportSelf first
        const selfReport = yield prisma.healthReportSelf.findUnique({
            where: { id: reportId },
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                volunteer: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                healthOfficial: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
            },
        });
        // If found in self reports, return it
        if (selfReport) {
            const formattedReport = Object.assign(Object.assign({}, selfReport), { reportType: "self", user: selfReport.communityUser ||
                    selfReport.volunteer ||
                    selfReport.healthOfficial });
            return res.status(200).json(formattedReport);
        }
        // If not found in self reports, try HealthReportOthers
        const othersReport = yield prisma.healthReportOthers.findUnique({
            where: { id: reportId },
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                reporter: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                    },
                },
                patientLocation: {
                    select: {
                        address: true,
                        city: true,
                        state: true,
                    },
                },
            },
        });
        // If found in OTHER reports, return it
        if (othersReport) {
            const formattedReport = Object.assign(Object.assign({}, othersReport), { reportType: "reported_by_volunteer", user: othersReport.communityUser, reporter: othersReport.reporter, patientLocation: othersReport.patientLocation });
            return res.status(200).json(formattedReport);
        }
        // If not found in either table
        return res.status(404).json({ message: "Health report not found." });
    }
    catch (error) {
        console.error("Error fetching health report by ID:", error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Error getting Health Report by ID",
            error: errorMessage,
        });
    }
});
exports.getHealthReportById = getHealthReportById;
const createHealthReport = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId, age, gender, symptoms, currentMedication, chronicConditions, additionalNotes, } = req.body;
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
        const symptomsLower = symptoms.map((symptom) => symptom.toLowerCase());
        // use ml model to predict disease and severity
        const mlResponse = yield axios_1.default.post("http://localhost:5000/predict/health-report", {
            symptoms: symptomsLower,
        });
        let { disease, confidence, matched_symptoms } = mlResponse.data;
        const precautionsResponse = yield axios_1.default.post("http://localhost:5000/predict/disease-precaution", {
            disease,
        });
        const precautions = precautionsResponse.data.precautions || [];
        disease = disease.toUpperCase();
        matched_symptoms = matched_symptoms.map((symptom) => symptom.toUpperCase());
        // create health report
        console.log("Creating health report...");
        let newReport;
        try {
            // Determine user type and set appropriate field
            let reportData = {
                symptoms: symptoms || [],
                diseasePredicted: disease,
                severity: confidence,
                matchedSymptoms: matched_symptoms || [],
                precautions: precautions || [],
                currentMedication: currentMedication,
                chronicConditions: Array.isArray(chronicConditions)
                    ? chronicConditions
                    : chronicConditions
                        ? [chronicConditions]
                        : [],
                additionalNotes,
                status: "ACTIVE",
                userType: user.role,
                age,
                gender,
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
            // If severity > 0.65, increase affected count in the cluster if user is not already affected
            if (confidence > 0.65) {
                // Get user's cluster ID
                const clusterId = user.clusterId;
                if (clusterId) {
                    // Check if user already has a high-severity report in this cluster
                    const existingHighSeverityReport = yield prisma.healthReportSelf.findFirst({
                        where: {
                            OR: [
                                { communityUserId: cognitoId },
                                { healthOfficialId: cognitoId },
                                { volunteerId: cognitoId },
                            ],
                            severity: { gte: 0.65 },
                            status: "ACTIVE",
                            id: { not: newReport.id }, // Exclude the current report
                        },
                    });
                    // Only increment if no existing high-severity report found
                    if (!existingHighSeverityReport) {
                        yield prisma.locationCluster.update({
                            where: { id: clusterId },
                            data: {
                                affected: {
                                    increment: 1,
                                },
                            },
                        });
                        console.log(`Increased affected count for cluster ${clusterId} due to high severity (${confidence}) - new affected user`);
                    }
                    else {
                        console.log(`User already counted as affected in cluster ${clusterId}, skipping increment`);
                    }
                    // Trigger alert check for the cluster after updating affected count
                    yield triggerAlertCheck(clusterId, confidence);
                }
            }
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
const getHealthReportsOfUserById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        const { userType } = req.query;
        const userId = cognitoId;
        if (!userId) {
            return res.status(400).json({ message: "User ID is required." });
        }
        if (!userType ||
            !["COMMUNITY_USER", "VOLUNTEER", "HEALTH_OFFICIAL"].includes(userType)) {
            return res.status(400).json({
                message: "Valid userType (COMMUNITY_USER, VOLUNTEER, or HEALTH_OFFICIAL) is required.",
            });
        }
        // Build where conditions based on user type
        let whereConditions = {};
        switch (userType) {
            case "COMMUNITY_USER":
                whereConditions.communityUserId = userId;
                break;
            case "VOLUNTEER":
                whereConditions.volunteerId = userId;
                break;
            case "HEALTH_OFFICIAL":
                whereConditions.cognitoId = userId;
                break;
        }
        // Get self-reports
        const selfReports = yield prisma.healthReportSelf.findMany({
            where: whereConditions,
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                    },
                },
                volunteer: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                    },
                },
                healthOfficial: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        // Get reports created by volunteers for OTHER (if user is a community user)
        let othersReports = [];
        if (userType === "COMMUNITY_USER") {
            othersReports = yield prisma.healthReportOthers.findMany({
                where: {
                    communityUserId: userId,
                },
                include: {
                    reporter: {
                        select: {
                            name: true,
                            email: true,
                            phone: true,
                        },
                    },
                    patientLocation: {
                        select: {
                            address: true,
                            city: true,
                            state: true,
                        },
                    },
                },
                orderBy: { createdAt: "desc" },
            });
        }
        const formattedSelfReports = selfReports.map((report) => (Object.assign(Object.assign({}, report), { reportType: "self", user: report.communityUser || report.volunteer || report.healthOfficial })));
        const formattedOthersReports = othersReports.map((report) => (Object.assign(Object.assign({}, report), { reportType: "reported_by_volunteer" })));
        const allReports = [
            ...formattedSelfReports,
            ...formattedOthersReports,
        ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        res.status(200).json({
            message: "Health reports fetched successfully.",
            data: allReports,
            selfReports: formattedSelfReports.length,
            othersReports: formattedOthersReports.length,
            totalReports: allReports.length,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch health reports of user.",
            error: errorMessage,
        });
    }
});
exports.getHealthReportsOfUserById = getHealthReportsOfUserById;
const getHealthReportsByCluster = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId } = req.params;
        const { disease, severity } = req.query;
        if (!clusterId) {
            return res.status(400).json({ message: "Cluster ID is required." });
        }
        // Build where conditions for healthReportSelf
        let whereConditionsSelf = {
            status: "ACTIVE",
            OR: [
                {
                    communityUser: {
                        clusterId: parseInt(clusterId),
                    },
                },
                {
                    volunteer: {
                        clusterId: parseInt(clusterId),
                    },
                },
                {
                    healthOfficial: {
                        clusterId: parseInt(clusterId),
                    },
                },
            ],
        };
        if (disease) {
            whereConditionsSelf.diseasePredicted = disease;
        }
        if (severity) {
            const severityValue = parseFloat(severity);
            if (!isNaN(severityValue)) {
                whereConditionsSelf.severity = { gte: severityValue };
            }
        }
        // Build where conditions for healthReportOthers
        let whereConditionsOthers = {
            status: "ACTIVE",
            communityUser: {
                clusterId: parseInt(clusterId),
            },
        };
        if (disease) {
            whereConditionsOthers.diseasePredicted = disease;
        }
        if (severity) {
            const severityValue = parseFloat(severity);
            if (!isNaN(severityValue)) {
                whereConditionsOthers.severity = { gte: severityValue };
            }
        }
        // Fetch self reports
        const healthReportsSelf = yield prisma.healthReportSelf.findMany({
            where: whereConditionsSelf,
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                volunteer: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                healthOfficial: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        // Fetch reports created by volunteers for OTHER
        const healthReportsOthers = yield prisma.healthReportOthers.findMany({
            where: whereConditionsOthers,
            include: {
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                        age: true,
                        location: {
                            select: {
                                address: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                },
                reporter: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
                patientLocation: {
                    select: {
                        address: true,
                        city: true,
                        state: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        // Get cluster information
        const cluster = yield prisma.locationCluster.findUnique({
            where: { id: parseInt(clusterId) },
        });
        // Format reports
        const formattedSelfReports = healthReportsSelf.map((report) => (Object.assign(Object.assign({}, report), { reportType: "self", user: report.communityUser || report.volunteer || report.healthOfficial })));
        const formattedOthersReports = healthReportsOthers.map((report) => (Object.assign(Object.assign({}, report), { reportType: "reported_by_volunteer", user: report.communityUser, reporter: report.reporter, patientLocation: report.patientLocation })));
        // Combine all reports
        const allReports = [
            ...formattedSelfReports,
            ...formattedOthersReports,
        ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        // Generate statistics from all reports
        const diseaseStats = allReports.reduce((acc, report) => {
            const disease = report.diseasePredicted;
            acc[disease] = (acc[disease] || 0) + 1;
            return acc;
        }, {});
        const severityStats = {
            high: allReports.filter((r) => r.severity >= 0.7).length,
            medium: allReports.filter((r) => r.severity >= 0.4 && r.severity < 0.7)
                .length,
            low: allReports.filter((r) => r.severity < 0.4).length,
        };
        res.status(200).json({
            message: "Health reports by cluster fetched successfully.",
            cluster,
            statistics: {
                totalReports: allReports.length,
                selfReports: formattedSelfReports.length,
                othersReports: formattedOthersReports.length,
                diseaseBreakdown: diseaseStats,
                severityBreakdown: severityStats,
            },
            data: allReports,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch health reports by cluster.",
            error: errorMessage,
        });
    }
});
exports.getHealthReportsByCluster = getHealthReportsByCluster;
const createHealthReportForOthers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { reporterId, patientName, patientAge, patientGender, patientPhone, patientEmail, patientAddress, patientCity, patientState, patientPostalCode, communityUserId, symptoms, currentMedications, chronicConditions, additionalNotes, } = req.body;
        // Validate required fields
        if (!reporterId ||
            !patientName ||
            !patientAge ||
            !patientGender ||
            !patientPhone ||
            !patientEmail ||
            !communityUserId ||
            !symptoms ||
            !patientAddress ||
            !patientCity ||
            !patientState ||
            !patientPostalCode) {
            return res.status(400).json({
                message: "All required fields must be provided.",
            });
        }
        // Find the reporter (should be a volunteer)
        const reporter = yield prisma.volunteer.findUnique({
            where: { cognitoId: reporterId },
            include: { cluster: true },
        });
        if (!reporter) {
            return res.status(404).json({ error: "Reporter (volunteer) not found" });
        }
        // Find the community user
        const communityUser = yield prisma.communityUser.findUnique({
            where: { cognitoId: communityUserId },
            include: { cluster: true },
        });
        if (!communityUser) {
            return res.status(404).json({ error: "Community user not found" });
        }
        // Create patient location using geocoding
        const country = "India";
        // Geocoding for patient location
        const geocodingUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
            q: `${patientAddress}, ${patientCity}, ${patientState}, ${country}, ${patientPostalCode}`,
            format: "json",
            limit: "1",
            addressdetails: "1",
        }).toString()}`;
        let geocodingResponse;
        try {
            geocodingResponse = yield axios_1.default.get(geocodingUrl, {
                headers: {
                    "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                    "Accept-Language": "en",
                },
            });
        }
        catch (geocodeError) {
            console.error("Geocoding error:", geocodeError);
            return res.status(400).json({
                error: "Failed to geocode patient address",
            });
        }
        const result = geocodingResponse.data[0];
        if (!result || !result.lon || !result.lat) {
            return res.status(400).json({
                error: "Invalid address - geocoding failed",
            });
        }
        const longitude = parseFloat(result.lon);
        const latitude = parseFloat(result.lat);
        // Create patient location using raw SQL
        const locationResult = yield prisma.$queryRaw `
      INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
      VALUES (${patientAddress}, ${patientCity}, ${patientState}, ${country}, ${patientPostalCode}, ST_GeomFromText(${`POINT(${longitude} ${latitude})`}, 4326), NOW(), NOW())
      RETURNING *;
    `;
        const patientLocation = locationResult[0];
        console.log("Patient location created successfully:", patientLocation);
        const symptomsLower = symptoms.map((symptom) => symptom.toLowerCase());
        // use ml model to predict disease and severity
        const mlResponse = yield axios_1.default.post("http://localhost:5000/predict/health-report", {
            symptoms: symptomsLower,
        });
        let { disease, confidence, matched_symptoms } = mlResponse.data;
        const precautionsResponse = yield axios_1.default.post("http://localhost:5000/predict/disease-precaution", {
            disease,
        });
        const precautions = precautionsResponse.data.precautions || [];
        disease = disease.toUpperCase();
        matched_symptoms = matched_symptoms.map((symptom) => symptom.toUpperCase());
        // Create health report for OTHER
        const newReport = yield prisma.healthReportOthers.create({
            data: {
                reporterId,
                patientName,
                patientAge,
                patientGender: patientGender,
                patientPhone,
                patientEmail,
                patientLocationId: patientLocation.id,
                symptoms,
                communityUserId,
                currentMedication: currentMedications,
                chronicConditions: chronicConditions ? [chronicConditions] : [],
                additionalNotes,
                diseasePredicted: disease,
                matchedSymptoms: matched_symptoms || [],
                severity: confidence,
                status: "ACTIVE",
            },
            include: {
                reporter: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
                communityUser: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
                patientLocation: true,
            },
        });
        // If severity > 0.65, increase affected count in the cluster if user is not already affected
        if (confidence > 0.65) {
            // Check if community user already has a high-severity report
            const existingHighSeverityReport = yield prisma.healthReportOthers.findFirst({
                where: {
                    communityUserId,
                    severity: { gte: 0.65 },
                    status: "ACTIVE",
                    id: { not: newReport.id }, // Exclude the current report
                },
            });
            // Also check for self-reports from this user
            const existingSelfReport = yield prisma.healthReportSelf.findFirst({
                where: {
                    communityUserId,
                    severity: { gte: 0.65 },
                    status: "ACTIVE",
                },
            });
            // Only increment if no existing high-severity report found
            if (!existingHighSeverityReport && !existingSelfReport) {
                yield prisma.locationCluster.update({
                    where: { id: communityUser.clusterId },
                    data: {
                        affected: {
                            increment: 1,
                        },
                    },
                });
                console.log(`Increased affected count for cluster ${communityUser.clusterId} due to high severity (${confidence}) - new affected user`);
            }
            else {
                console.log(`User already counted as affected in cluster ${communityUser.clusterId}, skipping increment`);
            }
            // Trigger alert check for the cluster after updating affected count
            yield triggerAlertCheck(communityUser.clusterId, confidence);
        }
        res.status(201).json({
            message: "Health report for OTHER created successfully.",
            data: newReport,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error("Error creating health report for OTHER:", error);
        return res.status(500).json({
            message: "Failed to create health report.",
            error: errorMessage,
        });
    }
});
exports.createHealthReportForOthers = createHealthReportForOthers;
