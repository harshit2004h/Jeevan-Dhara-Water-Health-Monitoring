"/* eslint-disable @typescript-eslint/no-explicit-any */";
import {
  setFilters,
} from "@/state";
import { useAppSelector } from "@/state/redux";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { Input } from "./ui/input";


const FiltersBar = () => {
  const dispatch = useDispatch();
  const filters = useAppSelector((state) => state.global.filters);
  const [searchInput, setSearchInput] = useState(filters.location);

  const handleLocationSearch = async () => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchInput
        )}&limit=1`,
        {
          headers: {
            "User-Agent": "RealEstateRental (testdesk.personal@gmail.com)",
            "Accept-Language": "en",
          },
        }
      );
      const data = await response.json();
      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        dispatch(
          setFilters({
            location: searchInput,
            coordinates: [lon, lat],
          })
        );
      }
    } catch (err) {
      console.error("Error searching location:", err);
    }
  };

  return (
    <div className="flex justify-between items-center w-full py-5">
      <div className="flex justify-between items-center gap-4 p-2">
        {/* Search Location */}
        <div className="flex items-center">
          <Input
            placeholder="Search location"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleLocationSearch();
              }
            }}
            className="w-40 rounded-l-xl rounded-r-none border-primary-400 border-r-0"
          />
          <Button
            onClick={handleLocationSearch}
            className={`rounded-r-xl rounded-l-none border-l-none border-primary-400 shadow-none 
      border hover:bg-primary-700 hover:text-primary-50`}
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
