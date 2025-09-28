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
exports.createWaterQualityReport = exports.getWaterQualityReportsByCluster = exports.getWaterQualityReportById = exports.getWaterQualityReportsByUser = exports.getWaterQualityReports = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const constituencyService_1 = require("../services/constituencyService");
const prisma = new client_1.PrismaClient();
const getWaterQualityReports = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const reports = yield prisma.waterQualityReport.findMany({
            include: {
                cluster: true,
                communityUser: true,
                healthOfficial: true,
                volunteer: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        res.status(200).json(reports);
    }
    catch (error) {
        console.error("Error fetching water quality reports:", error);
        res.status(500).json({ error: "Error fetching water quality reports" });
    }
});
exports.getWaterQualityReports = getWaterQualityReports;
const getWaterQualityReportsByUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        // First try to find reports by communityUserId
        let reports = yield prisma.waterQualityReport.findMany({
            where: {
                communityUserId: cognitoId,
            },
            include: {
                cluster: true,
                communityUser: {
                    include: {
                        location: true,
                    },
                },
                healthOfficial: {
                    include: {
                        location: true,
                        hospitalLocation: true,
                    },
                },
                volunteer: {
                    include: {
                        location: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        // If no reports found for community user, try healthOfficialId
        if (!reports || reports.length === 0) {
            reports = yield prisma.waterQualityReport.findMany({
                where: {
                    healthOfficialId: cognitoId,
                },
                include: {
                    cluster: true,
                    communityUser: {
                        include: {
                            location: true,
                        },
                    },
                    healthOfficial: {
                        include: {
                            location: true,
                            hospitalLocation: true,
                        },
                    },
                    volunteer: {
                        include: {
                            location: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
        }
        // If still no reports found, try volunteerId
        if (!reports || reports.length === 0) {
            reports = yield prisma.waterQualityReport.findMany({
                where: {
                    volunteerId: cognitoId,
                },
                include: {
                    cluster: true,
                    communityUser: {
                        include: {
                            location: true,
                        },
                    },
                    healthOfficial: {
                        include: {
                            location: true,
                            hospitalLocation: true,
                        },
                    },
                    volunteer: {
                        include: {
                            location: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
        }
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
const getWaterQualityReportById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const report = yield prisma.waterQualityReport.findUnique({
            where: { id: Number(id) },
        });
        res.status(200).json(report);
    }
    catch (error) {
        console.error("Error fetching water quality report by ID:", error);
        res.status(500).json({ error: "Error getting Water Quality Report by ID" });
    }
});
exports.getWaterQualityReportById = getWaterQualityReportById;
const getWaterQualityReportsByCluster = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId } = req.params;
        const { waterSource, waterTaste, waterLooks } = req.query;
        if (!clusterId || isNaN(Number(clusterId))) {
            return res.status(400).json({ error: "Valid cluster ID is required" });
        }
        let whereConditions = {
            clusterId: Number(clusterId),
        };
        // Add filters if provided
        if (waterSource) {
            whereConditions.waterSource = waterSource;
        }
        if (waterTaste) {
            whereConditions.waterTaste = waterTaste;
        }
        if (waterLooks) {
            whereConditions.waterLooks = waterLooks;
        }
        // Get cluster details
        const cluster = yield prisma.locationCluster.findUnique({
            where: { id: Number(clusterId) },
        });
        if (!cluster) {
            return res.status(404).json({ error: "Cluster not found" });
        }
        // Get water quality reports for the cluster with user details
        const reports = yield prisma.waterQualityReport.findMany({
            where: whereConditions,
            include: {
                cluster: true,
                communityUser: {
                    include: {
                        location: true,
                    },
                },
                healthOfficial: {
                    include: {
                        location: true,
                        hospitalLocation: true,
                    },
                },
                volunteer: {
                    include: {
                        location: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        // Get statistics
        const totalReports = reports.length;
        const safeReports = reports.filter((report) => report.qualityPredicted >= 0.7).length;
        const moderateReports = reports.filter((report) => report.qualityPredicted >= 0.5 && report.qualityPredicted < 0.7).length;
        const poorReports = reports.filter((report) => report.qualityPredicted < 0.5).length;
        // Water source breakdown
        const sourceBreakdown = reports.reduce((acc, report) => {
            acc[report.waterSource] = (acc[report.waterSource] || 0) + 1;
            return acc;
        }, {});
        // Water taste breakdown
        const tasteBreakdown = reports.reduce((acc, report) => {
            acc[report.waterTaste] = (acc[report.waterTaste] || 0) + 1;
            return acc;
        }, {});
        // Water looks breakdown
        const looksBreakdown = reports.reduce((acc, report) => {
            acc[report.waterLooks] = (acc[report.waterLooks] || 0) + 1;
            return acc;
        }, {});
        // Average values
        const avgPH = reports.length > 0
            ? reports.reduce((sum, report) => sum + report.phLevel, 0) /
                reports.length
            : 0;
        const avgTDS = reports.length > 0
            ? reports.reduce((sum, report) => sum + report.tds, 0) / reports.length
            : 0;
        const avgTurbidity = reports.length > 0
            ? reports.reduce((sum, report) => sum + report.turbidity, 0) /
                reports.length
            : 0;
        res.status(200).json({
            message: "Water quality reports by cluster fetched successfully",
            cluster: {
                id: cluster.id,
                name: cluster.name,
                city: cluster.city,
                state: cluster.state,
                count: cluster.count,
            },
            statistics: {
                totalReports,
                safeReports,
                moderateReports,
                poorReports,
                sourceBreakdown,
                tasteBreakdown,
                looksBreakdown,
                averages: {
                    phLevel: Number(avgPH.toFixed(2)),
                    tds: Number(avgTDS.toFixed(2)),
                    turbidity: Number(avgTurbidity.toFixed(2)),
                },
            },
            data: reports,
        });
    }
    catch (error) {
        console.error("Error fetching water quality reports by cluster:", error);
        res.status(500).json({
            error: "Error fetching water quality reports by cluster",
        });
    }
});
exports.getWaterQualityReportsByCluster = getWaterQualityReportsByCluster;
const createWaterQualityReport = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId, phLevel, hardness, tds, chloramines, sulfates, conductivity, organicCarbon, trihalomethanes, turbidity, waterTaste, waterLooks, waterSource, deviceId, address, city, state, postalCode, } = req.body;
        // Validate required fields
        if (!cognitoId ||
            phLevel === undefined ||
            hardness === undefined ||
            tds === undefined ||
            chloramines === undefined ||
            sulfates === undefined ||
            conductivity === undefined ||
            organicCarbon === undefined ||
            trihalomethanes === undefined ||
            turbidity === undefined ||
            deviceId === undefined ||
            waterTaste === undefined ||
            waterLooks === undefined ||
            waterSource === undefined) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        // create location and get cluster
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
            throw new Error(`No location cluster found for constituency: ${(clusterDetails === null || clusterDetails === void 0 ? void 0 : clusterDetails.constituency) || "unknown"}. Please ensure a valid cluster exists.`);
        }
        // const qualityPred = await axios.post(
        //   "http://fastapi:8000/predictWaterQuality",
        //   {
        //     pHlevel,
        //     hardness,
        //     tds,
        //     chloramines,
        //     sulfates,
        //     conductivity,
        //     organicCarbon,
        //     trihalomethanes,
        //     turbidity,
        //     waterSource,
        //     waterTaste,
        //     waterLooks,
        //   }
        // );
        const qualityPredicted = 0.99; // Extract the prediction value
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
        if (!user || !user.location) {
            return res.status(404).json({ error: "User or user location not found" });
        }
        const userType = user.role;
        const status = "ACTIVE";
        //create water quality report
        console.log("Creating water quality report...");
        let newReport;
        try {
            let reportData = {
                phLevel,
                hardness,
                tds,
                userType,
                status,
                chloramines,
                sulfates,
                conductivity,
                organicCarbon,
                trihalomethanes,
                turbidity,
                qualityPredicted,
                deviceId: Number(deviceId),
                waterTaste,
                waterLooks,
                waterSource,
                clusterId: locationCluster.id,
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
            newReport = yield prisma.waterQualityReport.create({
                data: reportData,
                include: {
                    communityUser: true,
                    healthOfficial: true,
                    volunteer: true,
                    cluster: true,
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
