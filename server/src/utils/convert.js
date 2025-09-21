// convertConstituencies.js
const fs = require('fs');
const turf = require('@turf/turf');

// Read your original GeoJSON
const data = JSON.parse(fs.readFileSync('constituencies.json', 'utf-8'));

// Prepare new FeatureCollection
const features = [];

data.geometries.forEach((geom, index) => {
  if (geom.type === 'Polygon') {
    // Create a polygon feature
    const polygonFeature = {
      type: 'Feature',
      geometry: geom,
      properties: {
        NAME: `Constituency_${index + 1}`
      }
    };

    // Compute a point inside the polygon
    const insidePoint = turf.pointOnFeature(polygonFeature);

    // Add centroid/insidePoint coordinates to properties
    polygonFeature.properties.centroid = insidePoint.geometry.coordinates;

    // Add to features array
    features.push(polygonFeature);
  }
});

// Write the new GeoJSON
const output = {
  type: 'FeatureCollection',
  features
};

fs.writeFileSync('constituencies_with_centroids.json', JSON.stringify(output, null, 2));

console.log('Conversion complete! Output saved as constituencies_with_centroids.json');
