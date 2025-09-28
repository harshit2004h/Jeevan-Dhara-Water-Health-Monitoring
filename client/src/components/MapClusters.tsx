"use client";
import React, { useEffect, useRef } from "react";
import "ol/ol.css";
import { Map as OLMap, View } from "ol";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { fromLonLat } from "ol/proj";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { Icon, Style, Circle, Fill, Stroke, Text } from "ol/style";
import Overlay from "ol/Overlay";
import { useAppSelector } from "@/state/redux";
import { useGetLocationClustersByFilterQuery } from "@/state/api";
// Import required modules for MapTiler integration
import olms from "ol-mapbox-style";
import Loading from "./Loading";
import { LocationCluster } from "@/types/prismaTypes";

const MapClusters = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const mapObjRef = useRef<OLMap | null>(null);
  const vectorLayerRef = useRef<VectorLayer<VectorSource> | null>(null);
  const filters = useAppSelector((state) => state.global.filters);

  // API call to get location clusters based on filters
  const {
    data: locationClusters,
    isLoading,
    isError,
    error,
  } = useGetLocationClustersByFilterQuery(filters);

  useEffect(() => {
    // Cleanup function
    const cleanup = () => {
      if (vectorLayerRef.current && mapObjRef.current) {
        try {
          mapObjRef.current.removeLayer(vectorLayerRef.current);
          vectorLayerRef.current = null;
        } catch (e) {
          // Ignore cleanup errors
        }
      }
      if (mapObjRef.current) {
        try {
          mapObjRef.current.setTarget(undefined);
          mapObjRef.current = null;
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    };

    // Skip if still loading or no data
    if (isLoading) return cleanup;
    if (isError || !locationClusters || locationClusters.length === 0) {
      cleanup();
      return;
    }

    // Ensure map container exists
    if (!mapRef.current || !popupRef.current) {
      return cleanup;
    }

    // Clean up existing map and layer
    cleanup();

    // Function to add cluster markers to the map
    const addClustersToMap = (map: OLMap, clusters: any[]) => {
      // Create vector source and layer for clusters
      const vectorSource = new VectorSource();
      const vectorLayer = new VectorLayer({
        source: vectorSource,
      });

      // Store reference for cleanup
      vectorLayerRef.current = vectorLayer;
      map.addLayer(vectorLayer);

      clusters.forEach((cluster) => {
        // Handle both direct coordinates and nested location structure
        const coords =
          cluster.location?.coordinates ||
          (cluster.coordinates
            ? {
                longitude: cluster.coordinates.longitude || cluster.longitude,
                latitude: cluster.coordinates.latitude || cluster.latitude,
              }
            : null);

        if (coords && coords.longitude && coords.latitude) {
          const coord = fromLonLat([
            parseFloat(coords.longitude),
            parseFloat(coords.latitude),
          ]);

          // Create cluster marker style with count
          const affectedCount = cluster.affected || 0;
          const markerStyle = new Style({
            image: new Circle({
              radius: Math.max(15, Math.min(30, 10 + affectedCount * 0.5)), // Size based on affected count
              fill: new Fill({
                color:
                  affectedCount >= 10
                    ? "rgba(239, 68, 68, 0.8)" // Red for high affected count (>=10)
                    : affectedCount >= 5
                    ? "rgba(251, 146, 60, 0.8)" // Orange for medium affected count (>=5)
                    : "rgba(34, 197, 94, 0.8)", // Green for low affected count (<5)
              }),
              stroke: new Stroke({
                color: "white",
                width: 2,
              }),
            }),
            text: new Text({
              text: affectedCount.toString(),
              fill: new Fill({
                color: "white",
              }),
              font: "bold 12px Arial",
            }),
          });

          const feature = new Feature({
            geometry: new Point(coord),
            cluster: cluster,
          });

          feature.setStyle(markerStyle);
          vectorSource.addFeature(feature);
        }
      });
    };

    const mapCenter = filters.coordinates || [
      91.73180119876639, 26.158919509327944,
    ]; // Default to LA
    const view = new View({
      center: fromLonLat(mapCenter),
      zoom: 8, // Adjusted zoom for better cluster visibility
    });

    // Create an empty map with just the view
    const map = new OLMap({
      target: mapRef.current!,
      view: view,
    });

    mapObjRef.current = map;

    // Create popup overlay
    const overlay = new Overlay({
      element: popupRef.current!,
      positioning: "bottom-center",
      stopEvent: true,
      offset: [0, -20],
    });
    map.addOverlay(overlay);

    // Apply the MapTiler style using olms with error handling
    const apiKey = process.env.NEXT_PUBLIC_MAPTILER_API_KEY;
    if (apiKey) {
      const mapTilerStyleUrl = `https://api.maptiler.com/maps/openstreetmap/style.json?key=${apiKey}`;

      // Apply the style to the map with error handling
      olms(map, mapTilerStyleUrl)
        .then(() => {
          // Create vector layer for clusters after the base map is loaded
          if (locationClusters && locationClusters.length > 0) {
            addClustersToMap(map, locationClusters);
          }
        })
        .catch((error) => {
          console.error("Error loading map style:", error);
          // Still add clusters even if style fails
          if (locationClusters && locationClusters.length > 0) {
            addClustersToMap(map, locationClusters);
          }
        });
    } else {
      // No API key, just add clusters
      if (locationClusters && locationClusters.length > 0) {
        addClustersToMap(map, locationClusters);
      }
    }

    // Single click handler for cluster popup
    map.on("click", function (event) {
      const feature = map.forEachFeatureAtPixel(event.pixel, (feat) => feat);

      // Always hide the popup first
      overlay.setPosition(undefined);

      // If a feature was clicked, show the popup for that feature
      if (feature) {
        const cluster = feature.get("cluster");
        const geometry = feature.getGeometry();

        // Make sure geometry exists and is a Point
        if (geometry && geometry instanceof Point && popupRef.current) {
          const coord = geometry.getCoordinates();
          try {
            // Create popup content for cluster
            const popupContent = `
              <div class="marker-popup">
                <p class="marker-popup-name font-semibold">${
                  cluster.name || "Location Cluster"
                }</p>
                <p class="text-sm">Location: ${cluster.city || "Unknown"}, ${
              cluster.state || "Unknown"
            }</p>
                <p class="text-sm">Affected: ${cluster.affected || 0} people</p>
                <p class="text-sm text-gray-600">${
                  cluster.description || "No description available"
                }</p>
                <p class="text-xs text-gray-500 mt-2">Click to view details</p>
              </div>
            `;

            popupRef.current.innerHTML = popupContent;
            // Set position after content is updated
            overlay.setPosition(coord);
          } catch (e) {
            console.error("Error creating popup:", e);
          }
        }
      }
    });

    // Add a pointer move event to show cursor when hovering over markers
    map.on("pointermove", function (e) {
      try {
        const pixel = map.getEventPixel(e.originalEvent);
        const hit = map.hasFeatureAtPixel(pixel);
        const target = map.getTargetElement();
        if (target) {
          target.style.cursor = hit ? "pointer" : "";
        }
      } catch (e) {
        // Ignore cursor update errors
      }
    });

    const resizeMap = () => {
      if (map)
        setTimeout(() => {
          try {
            map.updateSize();
          } catch (e) {
            // Ignore resize errors
          }
        }, 100);
    };
    resizeMap();

    return cleanup;
  }, [filters.coordinates, locationClusters, isError, isLoading]);

  // Handle loading state
  if (isLoading) return <Loading />;

  // Handle error state
  if (isError) {
    console.error("Location clusters API error:", error);
    return (
      <div className="basis-5/12 grow relative rounded-xl bg-gray-100 flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-red-600 font-medium">
            Failed to load location clusters
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Please check your connection and try again
          </p>
        </div>
      </div>
    );
  }

  // Handle no data state
  if (!locationClusters || locationClusters.length === 0) {
    return (
      <div className="basis-5/12 grow relative rounded-xl bg-gray-100 flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-gray-600 font-medium">
            No location clusters found
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Try searching a different location
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="basis-5/12 grow relative rounded-xl">
      {/* Info panel */}
      <div className="absolute top-4 right-4 z-10 bg-white rounded-md shadow-md p-3 max-w-xs">
        <h3 className="font-semibold text-sm mb-2">Affected Count</h3>
        <div className="text-xs space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span>Low (&lt;5 affected)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
            <span>Medium (5-9 affected)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span>High (≥10 affected)</span>
          </div>
        </div>
        {locationClusters && (
          <p className="text-xs text-gray-600 mt-2">
            Showing {locationClusters.length} clusters
          </p>
        )}
      </div>

      <div
        ref={mapRef}
        className="rounded-xl"
        style={{ height: "100%", width: "100%" }}
      />
      <div
        ref={popupRef}
        style={{
          background: "#fff",
          padding: "8px",
          borderRadius: "6px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
          position: "absolute",
          bottom: "12px",
          left: "-50%",
          minWidth: "200px",
          zIndex: 1000,
        }}
      ></div>
    </div>
  );
};

export default MapClusters;
