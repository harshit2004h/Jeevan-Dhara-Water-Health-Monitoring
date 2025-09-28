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
exports.getTotalCasesByCluster = exports.getLocationClusterById = exports.getAllLocationClusters = exports.getLocationClustersByFilter = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getLocationClustersByFilter = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { latitude, longitude, location } = req.query;
        // At minimum, we need either location name or coordinates
        if ((!latitude || !longitude) && !location) {
            return res
                .status(400)
                .json({
                message: "Either location name or latitude/longitude coordinates are required.",
            });
        }
        let whereConditions = [];
        // First priority: Search by location name (city or state)
        if (location && typeof location === "string") {
            const locationStr = location.toLowerCase().trim();
            whereConditions.push(client_1.Prisma.sql `(
          LOWER(lc.city) LIKE ${"%" + locationStr + "%"} OR
          LOWER(lc.state) LIKE ${"%" + locationStr + "%"} OR
          LOWER(lc.name) LIKE ${"%" + locationStr + "%"}
        )`);
        }
        // Second priority: If coordinates are provided, add geographic proximity filter
        if (latitude && longitude) {
            const lat = parseFloat(latitude);
            const lng = parseFloat(longitude);
            // Validate coordinates
            if (isNaN(lat) ||
                isNaN(lng) ||
                lat < -90 ||
                lat > 90 ||
                lng < -180 ||
                lng > 180) {
                return res
                    .status(400)
                    .json({ message: "Invalid latitude or longitude values." });
            }
            const radiusInKilometers = 100;
            const degrees = radiusInKilometers / 111; // Converts kilometers to degrees
            // If we already have location-based conditions, use OR to combine them
            // Otherwise, use the geographic condition
            if (whereConditions.length > 0) {
                whereConditions.push(client_1.Prisma.sql `OR ST_DWithin(
                    lc.coordinates::geometry,
                    ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326),
                    ${degrees}
                  )`);
            }
            else {
                whereConditions.push(client_1.Prisma.sql `ST_DWithin(
                    lc.coordinates::geometry,
                    ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326),
                    ${degrees}
                  )`);
            }
        }
        // If no location name and no valid coordinates, return error
        if (whereConditions.length === 0) {
            return res.status(400).json({
                message: "Please provide either a valid location name or valid coordinates.",
            });
        }
        const completeQuery = client_1.Prisma.sql `
          SELECT 
            lc.id,
            lc.name,
            lc.description,
            lc."createdAt",
            lc."updatedAt",
            lc.count,
            lc.affected,
            lc.city,
            lc.state,
            json_build_object(
              'coordinates', json_build_object(
                'longitude', ST_X(lc.coordinates::geometry),
                'latitude', ST_Y(lc.coordinates::geometry)
              )
            ) as location,
            CASE 
              WHEN ${location
            ? client_1.Prisma.sql `(LOWER(lc.city) LIKE ${"%" + location.toLowerCase().trim() + "%"} OR
                     LOWER(lc.state) LIKE ${"%" + location.toLowerCase().trim() + "%"} OR
                     LOWER(lc.name) LIKE ${"%" + location.toLowerCase().trim() + "%"})`
            : client_1.Prisma.sql `false`} 
              THEN 1 
              ELSE 2 
            END as priority
          FROM "LocationCluster" lc
          WHERE ${client_1.Prisma.join(whereConditions, " ")}
          ORDER BY priority ASC, lc.count DESC
          LIMIT 50
        `;
        const locationClusters = yield prisma.$queryRaw(completeQuery);
        res.status(200).json({
            data: locationClusters,
            total: Array.isArray(locationClusters) ? locationClusters.length : 0,
            message: Array.isArray(locationClusters) && locationClusters.length === 0
                ? "No location clusters found for the given criteria."
                : "Location clusters retrieved successfully.",
        });
    }
    catch (error) {
        console.error("Error fetching location clusters by filter:", error);
        res.status(500).json({
            message: "Failed to fetch location clusters by filter.",
            error: process.env.NODE_ENV === "development"
                ? error instanceof Error
                    ? error.message
                    : String(error)
                : undefined,
        });
    }
});
exports.getLocationClustersByFilter = getLocationClustersByFilter;
const getAllLocationClusters = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { limit = "50", offset = "0" } = req.query;
        const limitNum = parseInt(limit);
        const offsetNum = parseInt(offset);
        if (isNaN(limitNum) || isNaN(offsetNum) || limitNum < 0 || offsetNum < 0) {
            return res.status(400).json({
                message: "Invalid limit or offset values.",
            });
        }
        const completeQuery = client_1.Prisma.sql `
          SELECT 
            lc.id,
            lc.name,
            lc.description,
            lc."createdAt",
            lc."updatedAt",
            lc.count,
            lc.affected,
            lc.city,
            lc.state,
            json_build_object(
              'coordinates', json_build_object(
                'longitude', ST_X(lc.coordinates::geometry),
                'latitude', ST_Y(lc.coordinates::geometry)
              )
            ) as location
          FROM "LocationCluster" lc
          ORDER BY lc.count DESC
          LIMIT ${limitNum}
          OFFSET ${offsetNum}
        `;
        const countQuery = client_1.Prisma.sql `
          SELECT COUNT(*) as total
          FROM "LocationCluster"
        `;
        const [locationClusters, countResult] = yield Promise.all([
            prisma.$queryRaw(completeQuery),
            prisma.$queryRaw(countQuery),
        ]);
        const total = Number(countResult[0].total);
        res.status(200).json({
            data: locationClusters,
            total: Array.isArray(locationClusters) ? locationClusters.length : 0,
            totalCount: total,
            limit: limitNum,
            offset: offsetNum,
            message: "Location clusters retrieved successfully.",
        });
    }
    catch (error) {
        console.error("Error fetching all location clusters:", error);
        res.status(500).json({
            message: "Failed to fetch location clusters.",
            error: process.env.NODE_ENV === "development"
                ? error instanceof Error
                    ? error.message
                    : String(error)
                : undefined,
        });
    }
});
exports.getAllLocationClusters = getAllLocationClusters;
const getLocationClusterById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const locationCluster = yield prisma.locationCluster.findUnique({
            where: { id: Number(id) },
        });
        if (!locationCluster) {
            return res.status(404).json({ message: "Location cluster not found." });
        }
        res.status(200).json(locationCluster);
    }
    catch (error) {
        console.error("Error fetching location cluster by ID:", error);
        res.status(500).json({ error: "Error fetching location cluster by ID" });
    }
});
exports.getLocationClusterById = getLocationClusterById;
const getTotalCasesByCluster = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId } = req.query;
        if (!clusterId) {
            return res.status(400).json({ message: "Cluster ID parameter is required." });
        }
        const clusterIdNum = parseInt(clusterId);
        if (isNaN(clusterIdNum)) {
            return res.status(400).json({ message: "Invalid cluster ID." });
        }
        // Get cluster information with city, state, and affected count
        const cluster = yield prisma.locationCluster.findUnique({
            where: { id: clusterIdNum },
            select: {
                id: true,
                name: true,
                city: true,
                state: true,
                affected: true,
            },
        });
        if (!cluster) {
            return res.status(404).json({ message: "Location cluster not found." });
        }
        // Get all health reports for the cluster from both self and others reports
        const [selfReports, othersReports] = yield Promise.all([
            prisma.healthReportSelf.findMany({
                where: {
                    status: "ACTIVE",
                    OR: [
                        { communityUser: { clusterId: clusterIdNum } },
                        { volunteer: { clusterId: clusterIdNum } },
                        { healthOfficial: { clusterId: clusterIdNum } },
                    ],
                },
                select: {
                    diseasePredicted: true,
                    severity: true,
                    createdAt: true,
                },
            }),
            prisma.healthReportOthers.findMany({
                where: {
                    status: "ACTIVE",
                    communityUser: { clusterId: clusterIdNum },
                },
                select: {
                    diseasePredicted: true,
                    severity: true,
                    createdAt: true,
                },
            }),
        ]);
        const allReports = [...selfReports, ...othersReports];
        // Group by disease and severity
        const diseaseStats = allReports.reduce((acc, report) => {
            const disease = report.diseasePredicted;
            const severity = report.severity;
            if (!acc[disease]) {
                acc[disease] = { total: 0, mild: 0, moderate: 0, severe: 0 };
            }
            acc[disease].total++;
            if (typeof severity === 'number') {
                if (severity < 0.33)
                    acc[disease].mild++;
                else if (severity < 0.66)
                    acc[disease].moderate++;
                else
                    acc[disease].severe++;
            }
            return acc;
        }, {});
        res.status(200).json({
            message: "Total cases by cluster fetched successfully.",
            cluster: {
                id: cluster.id,
                name: cluster.name,
                city: cluster.city,
                state: cluster.state,
                affected: cluster.affected,
            },
            totalCases: allReports.length,
            diseaseBreakdown: diseaseStats,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch total cases by cluster.",
            error: errorMessage,
        });
    }
});
exports.getTotalCasesByCluster = getTotalCasesByCluster;
