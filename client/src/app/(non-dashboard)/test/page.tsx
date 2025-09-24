"use client";

import { NAVBAR_HEIGHT } from "@/lib/constants";
import { useAppDispatch, useAppSelector } from "@/state/redux";
import { useSearchParams } from "next/navigation";
import React, { useEffect, Suspense } from "react";
import FiltersBar from "@/components/FiltersBar";
import { cleanParams } from "@/lib/utils";
import { setFilters } from "@/state";
import Map from "@/components/Map";
import WaterQualityReportForm from "@/components/WaterQualityReportForm";
import MapClusters from "@/components/MapClusters";

// Create a separate component that uses useSearchParams
const SearchPageContent = () => {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const initialFilters = Array.from(searchParams.entries()).reduce(
      (acc: any, [key, value]) => {
        if (key === "coordinates") {
          acc[key] = value.split(",").map(Number);
        } else {
          acc[key] = value === "any" ? null : value;
        }

        return acc;
      },
      {}
    );

    const cleanedFilters = cleanParams(initialFilters);
    dispatch(setFilters(cleanedFilters));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="w-full mx-auto px-5 flex flex-col"
      style={{
        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
      }}
    >
      <FiltersBar />
      <div className="flex justify-between flex-1 overflow-hidden gap-3 mb-5">
        <Map />
      </div>
    </div>
  );
};

const SearchPageContentByCluster = () => {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const initialFilters = Array.from(searchParams.entries()).reduce(
      (acc: any, [key, value]) => {
        if (key === "coordinates") {
          acc[key] = value.split(",").map(Number);
        } else {
          acc[key] = value === "any" ? null : value;
        }

        return acc;
      },
      {}
    );

    const cleanedFilters = cleanParams(initialFilters);
    dispatch(setFilters(cleanedFilters));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="w-full mx-auto px-5 flex flex-col"
      style={{
        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
      }}
    >
      <FiltersBar />
      <div className="flex justify-between flex-1 overflow-hidden gap-3 mb-5">
        <MapClusters />
      </div>
    </div>
  );
};

// Loading component for Suspense fallback
const SearchPageLoading = () => (
  <div
    className="w-full mx-auto px-5 flex flex-col items-center justify-center"
    style={{
      height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
    }}
  >
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    <p className="mt-4 text-gray-600">Loading search...</p>
  </div>
);

// Main component wrapped in Suspense
const SearchPage = () => {
  return (
    <Suspense fallback={<SearchPageLoading />}>
      <SearchPageContent />
      <WaterQualityReportForm />
      <SearchPageContentByCluster />
    </Suspense>
  );
};

export default SearchPage;
