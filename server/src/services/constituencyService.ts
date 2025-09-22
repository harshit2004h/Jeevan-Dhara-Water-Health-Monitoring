import fs from "fs";
import path from "path";
import booleanPointInPolygon from "@turf/boolean-point-in-polygon";
import { point, polygon, multiPolygon } from "@turf/helpers";

interface ConstituencyFeature {
  type: "Feature";
  properties: {
    NAME: string;
    centroid: [number, number];
  };
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][] | number[][][][];
  };
}

interface ConstituenciesData {
  type: "FeatureCollection";
  features: ConstituencyFeature[];
}

interface ConstituencyResult {
  latitude: number;
  longitude: number;
  constituency: string;
  centroid: [number, number];
  type: "INSIDE" | "CLOSEST";
}

// Load GeoJSON file once (cached in memory)
const constituenciesFile = path.join(
  __dirname,
  "../utils/constituencies_with_centroids.json"
);
const constituencies: ConstituenciesData = JSON.parse(
  fs.readFileSync(constituenciesFile, "utf-8")
);

/**
 * Finds constituency by coordinates with fallback to closest centroid
 */
export function getConstituencyByCoordinates(
  latitude: number,
  longitude: number
): ConstituencyResult | null {
  const pt = point([longitude, latitude]);

  // 1. Check if point lies inside any constituency polygon
  for (const feature of constituencies.features) {
    const geom = feature.geometry;

    if (geom.type === "Polygon") {
      const poly = polygon(geom.coordinates as number[][][]);
      if (booleanPointInPolygon(pt, poly)) {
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
      const multiPoly = multiPolygon(geom.coordinates as number[][][][]);
      if (booleanPointInPolygon(pt, multiPoly)) {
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
  let closestFeature: ConstituencyFeature | null = null;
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
