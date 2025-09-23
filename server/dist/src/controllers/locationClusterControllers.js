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
exports.getLocationClustersByFilter = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getLocationClustersByFilter = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { latitude, longitude } = req.query;
        if (!latitude || !longitude) {
            return res
                .status(400)
                .json({ message: "Latitude and Longitude are required." });
        }
        let whereConditions = [];
        if (latitude && longitude) {
            const lat = parseFloat(latitude);
            const lng = parseFloat(longitude);
            const radiusInKilometers = 50;
            const degrees = radiusInKilometers / 111; // Converts kilometers to degrees
            whereConditions.push(client_1.Prisma.sql `ST_DWithin(
                  l.coordinates::geometry,
                  ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326),
                  ${degrees}
                )`);
        }
        const completeQuery = client_1.Prisma.sql `
          SELECT 
            u.*,
            json_build_object(
              'id', l.id,
              'address', l.address,
              'city', l.city,
              'state', l.state,
              'country', l.country,
              'postalCode', l."postalCode",
              'coordinates', json_build_object(
                'longitude', ST_X(l."coordinates"::geometry),
                'latitude', ST_Y(l."coordinates"::geometry)
              )
            ) as location
          FROM "LocationClusters" u
          JOIN "Location" l ON u."locationId" = l.id
          ${whereConditions.length > 0
            ? client_1.Prisma.sql `WHERE ${client_1.Prisma.join(whereConditions, " AND ")}`
            : client_1.Prisma.empty}
        `;
        const locationClusters = yield prisma.$queryRaw(completeQuery);
        res.status(200).json(locationClusters);
    }
    catch (error) {
        console.error("Error fetching location clusters by filter:", error);
        res.status(500).json({
            message: "Failed to fetch location clusters by filter.",
        });
    }
});
exports.getLocationClustersByFilter = getLocationClustersByFilter;
