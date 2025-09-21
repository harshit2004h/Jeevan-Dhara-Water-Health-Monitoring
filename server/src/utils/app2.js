// app.js
const express = require('express');
const fs = require('fs');
const turf = require('@turf/turf');

const app = express();
const PORT = 3000;

// Load preprocessed constituencies
const constituencies = JSON.parse(fs.readFileSync('constituencies_with_centroids.json', 'utf-8'));

app.get('/constituency', (req, res) => {
  const lat = parseFloat(req.query.lat);
  const lon = parseFloat(req.query.lon);

  if (!lat || !lon) {
    return res.status(400).json({ message: 'Latitude and Longitude are required' });
  }

  const point = turf.point([lon, lat]);
  let found = false;

  for (const feature of constituencies.features) {
    if (turf.booleanPointInPolygon(point, feature)) {
      found = true;
      return res.json({
        latitude: lat,
        longitude: lon,
        constituency: feature.properties.NAME,
        centroid: feature.properties.centroid
      });
    }
  }

  if (!found) {
    res.json({ message: 'No constituency found for the given coordinates' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
