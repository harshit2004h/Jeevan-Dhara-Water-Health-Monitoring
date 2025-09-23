"use client";
import React, { useEffect, useRef, useState } from "react";
import "ol/ol.css";
import { Map as OLMap, View } from "ol";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { fromLonLat } from "ol/proj";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { Icon, Style } from "ol/style";
import Overlay from "ol/Overlay";
import { useAppSelector } from "@/state/redux";
import {
  useGetHealthOfficialByFilterQuery,
  useGetVolunteerByFilterQuery,
  useGetCommunityUserByFilterQuery,
} from "@/state/api";
import { HealthOfficial, Volunteer, CommunityUser } from "@/types/prismaTypes";
// Import required modules for MapTiler integration
import olms from "ol-mapbox-style";
import Loading from "./Loading";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Define union type for all user types
type UserType = HealthOfficial | Volunteer | CommunityUser;

// Define user type options
type UserTypeOption = "healthOfficial" | "volunteer" | "communityUser" | "all";

const Map = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const mapObjRef = useRef<OLMap | null>(null);
  const filters = useAppSelector((state) => state.global.filters);
  const [selectedUserType, setSelectedUserType] =
    useState<UserTypeOption>("all");

  // Conditional API calls based on selected user type
  const {
    data: healthOfficials,
    isLoading: isHealthOfficialsLoading,
    isError: isHealthOfficialsError,
  } = useGetHealthOfficialByFilterQuery(filters, {
    skip: selectedUserType !== "healthOfficial" && selectedUserType !== "all",
  });

  const {
    data: volunteers,
    isLoading: isVolunteersLoading,
    isError: isVolunteersError,
  } = useGetVolunteerByFilterQuery(filters, {
    skip: selectedUserType !== "volunteer" && selectedUserType !== "all",
  });

  const {
    data: communityUsers,
    isLoading: isCommunityUsersLoading,
    isError: isCommunityUsersError,
  } = useGetCommunityUserByFilterQuery(filters, {
    skip: selectedUserType !== "communityUser" && selectedUserType !== "all",
  });

  // Determine current data based on selected user type
  const getCurrentData = (): Array<UserType & { userType: UserTypeOption }> => {
    switch (selectedUserType) {
      case "healthOfficial":
        return (healthOfficials || []).map((user) => ({
          ...user,
          userType: "healthOfficial" as UserTypeOption,
        }));
      case "volunteer":
        return (volunteers || []).map((user) => ({
          ...user,
          userType: "volunteer" as UserTypeOption,
        }));
      case "communityUser":
        return (communityUsers || []).map((user) => ({
          ...user,
          userType: "communityUser" as UserTypeOption,
        }));
      case "all":
        return [
          ...(healthOfficials || []).map((user) => ({
            ...user,
            userType: "healthOfficial" as UserTypeOption,
          })),
          ...(volunteers || []).map((user) => ({
            ...user,
            userType: "volunteer" as UserTypeOption,
          })),
          ...(communityUsers || []).map((user) => ({
            ...user,
            userType: "communityUser" as UserTypeOption,
          })),
        ];
      default:
        return [];
    }
  };

  // Determine loading state
  const isLoading =
    isHealthOfficialsLoading || isVolunteersLoading || isCommunityUsersLoading;

  // Determine error state
  const isError =
    isHealthOfficialsError || isVolunteersError || isCommunityUsersError;

  const users = getCurrentData();

  useEffect(() => {
    if (isLoading || isError || !users) return;

    // Function to add markers to the map
    const addMarkersToMap = (
      map: any,
      users: Array<UserType & { userType: UserTypeOption }>
    ) => {
      // Define colors for different user types
      const getColorForUserType = (userType: UserTypeOption): string => {
        switch (userType) {
          case "healthOfficial":
            return "rgba(34, 197, 94, 0.7)"; // Green translucent
          case "volunteer":
            return "rgba(59, 130, 246, 0.7)"; // Blue translucent
          case "communityUser":
            return "rgba(239, 68, 68, 0.7)"; // Red translucent
          default:
            return "rgba(107, 114, 128, 0.7)"; // Gray translucent
        }
      };

      const vectorSource = new VectorSource();
      const vectorLayer = new VectorLayer({
        source: vectorSource,
      });

      map.addLayer(vectorLayer);

      users.forEach((property: UserType & { userType: UserTypeOption }) => {
        const coord = fromLonLat([
          property.location.coordinates.longitude,
          property.location.coordinates.latitude,
        ]);

        // Create individual style for each marker based on its user type
        const markerStyle = new Style({
          image: new Icon({
            src: `data:image/svg+xml;base64,${btoa(`
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="8" fill="${getColorForUserType(
                  property.userType
                )}" stroke="white" stroke-width="2"/>
              </svg>
            `)}`,
            scale: 2,
            anchor: [0.5, 0.5],
          }),
        });

        const feature = new Feature({
          geometry: new Point(coord),
          property,
        });

        feature.setStyle(markerStyle);
        vectorSource.addFeature(feature);
      });
    };

    const mapCenter = filters.coordinates || [-74.5, 40];
    const view = new View({
      center: fromLonLat(mapCenter),
      zoom: 15,
    });

    // Create an empty map with just the view
    const map = new OLMap({
      target: mapRef.current!,
      view: view,
    });

    mapObjRef.current = map;

    // Apply the MapTiler style using olms
    const apiKey = process.env.NEXT_PUBLIC_MAPTILER_API_KEY;
    const mapTilerStyleUrl = `https://api.maptiler.com/maps/satellite/style.json?key=${apiKey}`;

    // Apply the style to the map
    olms(map, mapTilerStyleUrl).then(() => {
      // Create vector layer for markers after the base map is loaded
      addMarkersToMap(map, users);
    });

    const overlay = new Overlay({
      element: popupRef.current!,
      positioning: "bottom-center",
      stopEvent: true,
      offset: [0, -20],
    });
    map.addOverlay(overlay);

    // Single click handler with improved popup closing functionality
    map.on("click", function (event) {
      const feature = map.forEachFeatureAtPixel(event.pixel, (feat) => feat);

      // Always hide the popup first
      overlay.setPosition(undefined);

      // If a feature was clicked, show the popup for that feature
      if (feature) {
        const user: UserType & { userType: UserTypeOption } =
          feature.get("property");
        const geometry = feature.getGeometry();

        // Make sure geometry exists and is a Point
        if (geometry && geometry instanceof Point) {
          const coord = geometry.getCoordinates();
          if (popupRef.current) {
            // Create popup content based on user type
            let popupContent = `
              <div class="marker-popup">
                <p class="marker-popup-name font-semibold">${user.name}</p>
                <p class="text-sm">Age: ${user.age || "N/A"}</p>
                <p class="text-sm">Phone: ${user.phone}</p>
            `;

            // Add type-specific information based on the actual user type
            const actualUserType =
              selectedUserType === "all" ? user.userType : selectedUserType;

            if (actualUserType === "healthOfficial") {
              const healthOfficial = user as HealthOfficial;
              popupContent += `
                <p class="text-sm">License: ${
                  healthOfficial.licenseNumber || "N/A"
                }</p>
                <p class="text-sm">Hospital: ${
                  healthOfficial.hospitalName || "N/A"
                }</p>
                <p class="text-sm">Beds Available: ${
                  healthOfficial.bedsAvailable || "N/A"
                }</p>
              `;
            } else if (actualUserType === "volunteer") {
              const volunteer = user as Volunteer;
              popupContent += `
                <p class="text-sm">Active Assignments: ${volunteer.activeAssignments}</p>
                <p class="text-sm">Tasks Completed: ${volunteer.tasksCompleted}</p>
                <p class="text-sm">People Helped: ${volunteer.peopleHelped}</p>
              `;
            } else if (actualUserType === "communityUser") {
              popupContent += `
                <p class="text-sm">Role: Community User</p>
              `;
            }

            popupContent += `</div>`;
            popupRef.current.innerHTML = popupContent;

            // Set position after content is updated
            overlay.setPosition(coord);
          }
        }
      }
    });

    // Add a pointer move event to show cursor when hovering over markers
    map.on("pointermove", function (e) {
      const pixel = map.getEventPixel(e.originalEvent);
      const hit = map.hasFeatureAtPixel(pixel);
      map.getTargetElement().style.cursor = hit ? "pointer" : "";
    });

    const resizeMap = () => {
      if (map) setTimeout(() => map.updateSize(), 700);
    };
    resizeMap();

    return () => {
      map.setTarget(undefined);
    };
  }, [isLoading, isError, users, filters.coordinates, selectedUserType]);

  if (isLoading) return <Loading />;
  if (isError || !users) return <div>Failed to fetch users</div>;

  return (
    <div className="basis-5/12 grow relative rounded-xl">
      {/* User type selector dropdown */}
      <div className="absolute top-4 right-4 z-10 bg-white rounded-md shadow-md">
        <Select
          value={selectedUserType}
          onValueChange={(value: UserTypeOption) => setSelectedUserType(value)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select user type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Show All</SelectItem>
            <SelectItem value="healthOfficial">Health Officials</SelectItem>
            <SelectItem value="volunteer">Volunteers</SelectItem>
            <SelectItem value="communityUser">Community Users</SelectItem>
          </SelectContent>
        </Select>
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

export default Map;
