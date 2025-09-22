import fs from 'fs';
import path from 'path';
import axios from 'axios';

interface ConstituencyFeature {
  type: 'Feature';
  geometry: {
    type: 'Polygon';
    coordinates: number[][][];
  };
  properties: {
    NAME: string;
    centroid: [number, number]; // [longitude, latitude]
  };
}

interface ConstituenciesData {
  type: 'FeatureCollection';
  features: ConstituencyFeature[];
}

interface LocationCluster {
  id: number;
  name: string;
  description: string;
  coordinates: string; // PostGIS format for point
  createdAt: string;
  updatedAt: string;
  count: number;
  district: string;
  state: string;
}

interface NominatimResponse {
  display_name: string;
  address: {
    city?: string;
    town?: string;
    village?: string;
    county?: string;
    state_district?: string;
    state?: string;
    country?: string;
  };
}

/**
 * Fetches location information from Nominatim API
 */
async function getLocationInfo(latitude: number, longitude: number): Promise<{district: string, state: string}> {
  try {
    const response = await axios.get<NominatimResponse>(
      `https://nominatim.openstreetmap.org/reverse`,
      {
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
      }
    );

    const address = response.data.address;
    
    // Extract district/city information
    const district = address.city || address.town || address.village || address.county || address.state_district || 'Unknown District';
    
    // Extract state information
    const state = address.state || 'Unknown State';

    return { district, state };
  } catch (error) {
    console.error(`Error fetching location info for coordinates ${latitude}, ${longitude}:`, error);
    return { district: 'Unknown District', state: 'Unknown State' };
  }
}

/**
 * Converts centroid coordinates to PostGIS point format
 */
function formatCentroidCoordinates(longitude: number, latitude: number): string {
  return `ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326)`;
}

/**
 * Generates location clusters JSON file from constituencies data
 */
export async function generateLocationClusters(): Promise<void> {
  try {
    console.log('Starting location clusters generation...');
    
    // Read constituencies data
    const constituenciesPath = path.join(__dirname, 'constituencies_with_centroids.json');
    const constituenciesData: ConstituenciesData = JSON.parse(
      fs.readFileSync(constituenciesPath, 'utf-8')
    );

    console.log(`Found ${constituenciesData.features.length} constituencies`);

    const locationClusters: LocationCluster[] = [];
    const currentTime = new Date().toISOString();

    // Process each constituency
    for (let i = 0; i < constituenciesData.features.length; i++) {
      const feature = constituenciesData.features[i];
      
      console.log(`Processing constituency ${i + 1}/${constituenciesData.features.length}: ${feature.properties.NAME}`);
      
      // Get centroid coordinates
      const [longitude, latitude] = feature.properties.centroid;
      
      // Fetch location information from Nominatim
      const { district, state } = await getLocationInfo(latitude, longitude);
      
      // Format centroid coordinates as PostGIS point
      const coordinates = formatCentroidCoordinates(longitude, latitude);
      
      // Create location cluster object
      const locationCluster: LocationCluster = {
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
        await new Promise(resolve => setTimeout(resolve, 1000)); // 1 second delay
      }
    }

    // Write to output file
    const outputPath = path.join(__dirname, 'location_clusters.json');
    fs.writeFileSync(outputPath, JSON.stringify(locationClusters, null, 2));

    console.log(`Successfully generated ${locationClusters.length} location clusters`);
    console.log(`Output written to: ${outputPath}`);

  } catch (error) {
    console.error('Error generating location clusters:', error);
    throw error;
  }
}

export type { LocationCluster, ConstituencyFeature, ConstituenciesData };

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
