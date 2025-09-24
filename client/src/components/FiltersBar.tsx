"/* eslint-disable @typescript-eslint/no-explicit-any */";
import { setFilters } from "@/state";
import { useAppSelector } from "@/state/redux";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Button } from "./ui/button";
import { Search, MapPin } from "lucide-react";
import { Input } from "./ui/input";

const FiltersBar = () => {
  const dispatch = useDispatch();
  const filters = useAppSelector((state) => state.global.filters);
  const [searchInput, setSearchInput] = useState(filters.location);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Get current location
  const getCurrentLocation = () => {
    setIsSearching(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          
          try {
            // Reverse geocode to get location name
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
              {
                headers: {
                  "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                  "Accept-Language": "en",
                },
              }
            );
            
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            const locationName = data.display_name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
            
            setSearchInput(locationName);
            dispatch(
              setFilters({
                location: locationName,
                coordinates: [lon, lat],
              })
            );
          } catch (error) {
            console.error("Error getting location name:", error);
            const fallbackName = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
            setSearchInput(fallbackName);
            dispatch(
              setFilters({
                location: fallbackName,
                coordinates: [lon, lat],
              })
            );
          }
          setIsSearching(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsSearching(false);
          let errorMessage = "Location access denied";
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location access denied. Please enable location access.";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information unavailable.";
              break;
            case error.TIMEOUT:
              errorMessage = "Location request timed out.";
              break;
            default:
              errorMessage = "An unknown error occurred while getting location.";
          }
          alert(errorMessage);
        },
        {
          timeout: 10000,
          enableHighAccuracy: true,
        }
      );
    } else {
      setIsSearching(false);
      alert("Geolocation is not supported by this browser.");
    }
  };

  // Search for location suggestions
  const searchSuggestions = async (query: string) => {
    if (query.length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=5&addressdetails=1`,
        {
          headers: {
            "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
            "Accept-Language": "en",
          },
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setSuggestions(data || []);
      setShowSuggestions(data && data.length > 0);
    } catch (err) {
      console.error("Error searching suggestions:", err);
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Handle suggestion selection
  const selectSuggestion = (suggestion: any) => {
    const lat = parseFloat(suggestion.lat);
    const lon = parseFloat(suggestion.lon);
    setSearchInput(suggestion.display_name);
    setShowSuggestions(false);
    dispatch(
      setFilters({
        location: suggestion.display_name,
        coordinates: [lon, lat],
      })
    );
  };

  // Handle manual search
  const handleLocationSearch = async () => {
    if (!searchInput.trim()) return;
    
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchInput
        )}&limit=1`,
        {
          headers: {
            "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
            "Accept-Language": "en",
          },
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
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
        setShowSuggestions(false);
      } else {
        alert("Location not found. Please try a different search term.");
      }
    } catch (err) {
      console.error("Error searching location:", err);
      alert("Error searching for location. Please try again.");
    }
  };

  // Debounce search suggestions
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchInput && searchInput !== filters.location) {
        searchSuggestions(searchInput);
      }
    }, 300);
    
    return () => clearTimeout(timeoutId);
  }, [searchInput, filters.location]);

  return (
    <div className="flex justify-between items-center w-full py-5">
      <div className="flex justify-between items-center gap-4 p-2">
        {/* Search Location with suggestions */}
        <div className="relative flex items-center">
          <Input
            placeholder="Search location"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleLocationSearch();
              } else if (e.key === "Escape") {
                setShowSuggestions(false);
              }
            }}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            className="w-60 rounded-l-xl rounded-r-none border-primary-400 border-r-0"
          />
          <Button
            onClick={handleLocationSearch}
            className={`rounded-none border-l-none border-primary-400 shadow-none 
              border hover:bg-primary-700 hover:text-primary-50`}
          >
            <Search className="w-4 h-4" />
          </Button>
          <Button
            onClick={getCurrentLocation}
            disabled={isSearching}
            className={`rounded-r-xl rounded-l-none border-l-none border-primary-400 shadow-none 
              border hover:bg-primary-700 hover:text-primary-50`}
          >
            <MapPin className="w-4 h-4" />
          </Button>

          {/* Suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-y-auto">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => selectSuggestion(suggestion)}
                  className="w-full px-3 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none text-sm"
                >
                  <div className="font-medium">{suggestion.display_name}</div>
                  {suggestion.address && (
                    <div className="text-xs text-gray-500">
                      {suggestion.address.city}, {suggestion.address.state || suggestion.address.country}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Current location info */}
      <div className="text-sm text-gray-600">
        Showing clusters near: <span className="font-medium">{filters.location}</span>
      </div>
    </div>
  );
};

export default FiltersBar;
