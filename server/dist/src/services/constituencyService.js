"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConstituencyByCoordinates = getConstituencyByCoordinates;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const boolean_point_in_polygon_1 = __importDefault(require("@turf/boolean-point-in-polygon"));
const helpers_1 = require("@turf/helpers");
// Load GeoJSON file once (cached in memory)
const constituenciesFile = path_1.default.join(__dirname, "../utils/constituencies_with_centroids.json");
const constituencies = JSON.parse(fs_1.default.readFileSync(constituenciesFile, "utf-8"));
/**
 * Finds constituency by coordinates with fallback to closest centroid
 */
function getConstituencyByCoordinates(latitude, longitude) {
    const pt = (0, helpers_1.point)([longitude, latitude]);
    // 1. Check if point lies inside any constituency polygon
    for (const feature of constituencies.features) {
        const geom = feature.geometry;
        if (geom.type === "Polygon") {
            const poly = (0, helpers_1.polygon)(geom.coordinates);
            if ((0, boolean_point_in_polygon_1.default)(pt, poly)) {
                return {
                    latitude,
                    longitude,
                    constituency: feature.properties.NAME,
                    centroid: feature.properties.centroid,
                    type: "INSIDE",
                };
            }
        }
        if (geom.type === "MultiPolygon") {
            const multiPoly = (0, helpers_1.multiPolygon)(geom.coordinates);
            if ((0, boolean_point_in_polygon_1.default)(pt, multiPoly)) {
                return {
                    latitude,
                    longitude,
                    constituency: feature.properties.NAME,
                    centroid: feature.properties.centroid,
                    type: "INSIDE",
                };
            }
        }
    }
    // 2. Fallback: Find the closest centroid
    let closestFeature = null;
    let minDist = Infinity;
    for (const feature of constituencies.features) {
        const [clon, clat] = feature.properties.centroid;
        const dist = Math.sqrt((latitude - clat) ** 2 + (longitude - clon) ** 2);
        if (dist < minDist) {
            minDist = dist;
            closestFeature = feature;
        }
    }
    if (closestFeature) {
        return {
            latitude,
            longitude,
            constituency: closestFeature.properties.NAME,
            centroid: closestFeature.properties.centroid,
            type: "CLOSEST",
        };
    }
    return null;
}
