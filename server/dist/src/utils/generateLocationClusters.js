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
exports.generateLocationClusters = generateLocationClusters;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const axios_1 = __importDefault(require("axios"));
/**
 * Fetches location information from Nominatim API
 */
function getLocationInfo(latitude, longitude) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield axios_1.default.get(`https://nominatim.openstreetmap.org/reverse`, {
                params: {
                    format: 'json',
                    lat: latitude,
                    lon: longitude,
                    zoom: 12,
                    addressdetails: 1
                },
                headers: {
                    'User-Agent': 'Jeevan-Dhara-Water-Health-Monitoring/1.0'
                }
            });
            const address = response.data.address;
            // Extract district/city information
            const district = address.city || address.town || address.village || address.county || address.state_district || 'Unknown District';
            // Extract state information
            const state = address.state || 'Unknown State';
            return { district, state };
        }
        catch (error) {
            console.error(`Error fetching location info for coordinates ${latitude}, ${longitude}:`, error);
            return { district: 'Unknown District', state: 'Unknown State' };
        }
    });
}
/**
 * Converts centroid coordinates to PostGIS point format
 */
function formatCentroidCoordinates(longitude, latitude) {
    return `ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326)`;
}
/**
 * Generates location clusters JSON file from constituencies data
 */
function generateLocationClusters() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            console.log('Starting location clusters generation...');
            // Read constituencies data
            const constituenciesPath = path_1.default.join(__dirname, 'constituencies_with_centroids.json');
            const constituenciesData = JSON.parse(fs_1.default.readFileSync(constituenciesPath, 'utf-8'));
            console.log(`Found ${constituenciesData.features.length} constituencies`);
            const locationClusters = [];
            const currentTime = new Date().toISOString();
            // Process each constituency
            for (let i = 0; i < constituenciesData.features.length; i++) {
                const feature = constituenciesData.features[i];
                console.log(`Processing constituency ${i + 1}/${constituenciesData.features.length}: ${feature.properties.NAME}`);
                // Get centroid coordinates
                const [longitude, latitude] = feature.properties.centroid;
                // Fetch location information from Nominatim
                const { district, state } = yield getLocationInfo(latitude, longitude);
                // Format centroid coordinates as PostGIS point
                const coordinates = formatCentroidCoordinates(longitude, latitude);
                // Create location cluster object
                const locationCluster = {
                    id: i + 1,
                    name: feature.properties.NAME,
                    description: `Constituency area for ${feature.properties.NAME} in ${district}, ${state}`,
                    coordinates: coordinates,
                    createdAt: currentTime,
                    updatedAt: currentTime,
                    count: 0, // Default count as integer
                    district: district,
                    state: state
                };
                locationClusters.push(locationCluster);
                // Add delay to avoid overwhelming Nominatim API
                if (i < constituenciesData.features.length - 1) {
                    yield new Promise(resolve => setTimeout(resolve, 1000)); // 1 second delay
                }
            }
            // Write to output file
            const outputPath = path_1.default.join(__dirname, 'location_clusters.json');
            fs_1.default.writeFileSync(outputPath, JSON.stringify(locationClusters, null, 2));
            console.log(`Successfully generated ${locationClusters.length} location clusters`);
            console.log(`Output written to: ${outputPath}`);
        }
        catch (error) {
            console.error('Error generating location clusters:', error);
            throw error;
        }
    });
}
// Execute the function when this file is run directly
if (require.main === module) {
    generateLocationClusters()
        .then(() => {
        console.log('Location clusters generation completed successfully!');
        process.exit(0);
    })
        .catch((error) => {
        console.error('Failed to generate location clusters:', error);
        process.exit(1);
    });
}
