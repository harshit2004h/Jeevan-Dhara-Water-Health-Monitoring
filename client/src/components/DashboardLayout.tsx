/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  useGetAuthUserQuery,
  useGetAllWaterReportsQuery,
  useGetAllHealthReportsQuery,
} from "@/state/api";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Menu,
  X,
  Home,
  Users,
  Activity,
  Settings,
  LogOut,
  Bell,
  Search,
  Droplets,
  Shield,
  AlertTriangle,
  BarChart3,
  FileText,
  MapPin,
  UserCheck,
  Heart,
  ChevronLeft,
  ChevronRight,
  Bot,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
  userType: "admin" | "communityUser" | "healthOfficial" | "volunteer";
}

const sidebarItems = {
  admin: [
    { name: "Dashboard", href: "/admin/home", icon: Home },
    { name: "User Management", href: "/admin/users", icon: Users },
    {
      name: "Water Quality Reports",
      href: "/admin/water-reports",
      icon: Droplets,
    },
    { name: "Health Reports", href: "/admin/health-reports", icon: Heart },
    {
      name: "Alerts & Notifications",
      href: "/admin/alerts",
      icon: AlertTriangle,
    },
    { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { name: "System Settings", href: "/admin/settings", icon: Settings },
  ],
  communityUser: [
    { name: "Dashboard", href: "/communityUser/home", icon: Home },
    {
      name: "Report Water Quality",
      href: "/communityUser/report",
      icon: Droplets,
    },
    {
      name: "Report Health Symptoms",
      href: "/communityUser/my-reports",
      icon: FileText,
    },
    {
      name: "Community Alerts",
      href: "/communityUser/alerts",
      icon: AlertTriangle,
    },
    { name: "Health Resources", href: "/communityUser/health", icon: Heart },
    {
      name: "Nearby Facilities",
      href: "/communityUser/facilities",
      icon: MapPin,
    },
    {name: "AI Assistant", href: "/communityUser/ai-assistant", icon: Bot},
  ],
  healthOfficial: [
    { name: "Dashboard", href: "/healthOfficial/home", icon: Home },
    { name: "Health Reports", href: "/healthOfficial/reports", icon: Heart },
    {name: "Tasks", href: "/healthOfficial/tasks", icon: UserCheck},
    {
      name: "Disease Tracking",
      href: "/healthOfficial/diseases",
      icon: Activity,
    },
    {
      name: "Water Quality Analysis",
      href: "/healthOfficial/water-analysis",
      icon: Droplets,
    },
    {
      name: "Public Health Alerts",
      href: "/healthOfficial/alerts",
      icon: AlertTriangle,
    },
    { name: "Settings", href: "/healthOfficial/settings", icon: Settings },
  ],
  volunteer: [
    { name: "Dashboard", href: "/volunteer/home", icon: Home },
    { name: "Field Activities", href: "/volunteer/activities", icon: Activity },
    {
      name: "Health Data Collection",
      href: "/volunteer/data-collection",
      icon: FileText,
    },
    {
      name: "Water Data Collection",
      href: "/volunteer/water-testing",
      icon: Droplets,
    },
    { name: "My Assignments", href: "/volunteer/assignments", icon: UserCheck },
    { name: "Training Resources", href: "/volunteer/training", icon: Shield },
  ],
};

const userTypeLabels = {
  admin: "System Administrator",
  communityUser: "Community Member",
  healthOfficial: "Health Official",
  volunteer: "Field Volunteer",
};

export default function DashboardLayout({
  children,
  userType,
}: DashboardLayoutProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Fetch real user data from API
  const { data: authUser, isLoading: userLoading } = useGetAuthUserQuery();
  const { data: waterReports = [] } = useGetAllWaterReportsQuery();
  const { data: healthReports = [] } = useGetAllHealthReportsQuery();

  // Extract user information from API response
  const userName = authUser?.userInfo?.name || "User";
  const userEmail = authUser?.userInfo?.email || "user@example.com";
  const userAvatar = ""; // No avatar field in current schema

  const menuItems = sidebarItems[userType];

  // Debug: Log current state
  console.log(
    "DashboardLayout render - searchTerm:",
    searchTerm,
    "showSearchResults:",
    showSearchResults,
    "searchResults.length:",
    searchResults.length
  );
  console.log(
    "Available menu items for",
    userType,
    ":",
    menuItems.map((item) => item.name)
  );

  // Search functionality
  const handleSearch = (term: string) => {
    console.log("handleSearch called with term:", term);
    setSearchTerm(term);

    if (!term.trim()) {
      console.log("Empty search term, clearing results");
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    console.log("Searching for:", term);
    console.log("Menu items:", menuItems);

    const results: any[] = [];

    // TODO: Re-enable water and health report search later
    // For now, focus on navigation search to ensure it works

    // Search through menu items for navigation (this should always work)
    console.log("Searching through menu items...");
    menuItems.forEach((item) => {
      console.log("Checking item:", item.name, "against term:", term);
      if (item.name.toLowerCase().includes(term.toLowerCase())) {
        console.log("Match found:", item.name);
        results.push({
          id: item.href,
          title: item.name,
          // subtitle: 'Navigation',
          type: "navigation",
          href: item.href,
        });
      }
    });

    // Always show at least one test result for debugging
    if (results.length === 0 && term.length > 0) {
      console.log("No direct matches found, adding test result");
      results.push({
        id: "test-result",
        title: `Search test for "${term}"`,
        subtitle: "This is a test result to verify search is working",
        type: "test",
        href: `/${userType}/home`,
      });
    }

    console.log("Final search results:", results);
    console.log("Setting search results and showing dropdown");
    setSearchResults(results.slice(0, 10)); // Limit to 10 results
    setShowSearchResults(true);
    console.log("showSearchResults set to true");
  };

  const handleSearchResultClick = (result: any) => {
    console.log("Navigating to:", result.href);
    router.push(result.href);
    setShowSearchResults(false);
    setSearchTerm("");
  };

  // Handle click outside search to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debug: Monitor search state changes
  useEffect(() => {
    console.log("Search state changed:", {
      searchTerm,
      showSearchResults,
      resultsCount: searchResults.length,
      results: searchResults,
    });
    if (showSearchResults && searchResults.length > 0) {
      console.log("Dropdown should be visible with results:", searchResults);
    }
    if (showSearchResults && searchResults.length === 0 && searchTerm) {
      console.log("Dropdown should show no results message for:", searchTerm);
    }
  }, [searchTerm, showSearchResults, searchResults]);

  return (
    <div className="h-screen flex relative overflow-hidden">
      {/* Enhanced Dotted Background Pattern with Radial Fade */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white">
        <div className="absolute h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900 bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-white shadow-xl transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex lg:flex-col",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          sidebarMinimized ? "lg:w-16" : "lg:w-64",
          sidebarOpen || !sidebarMinimized ? "w-64" : "w-16"
        )}
      >
        <div
          className={cn(
            "flex items-center h-16 bg-white border-b border-gray-200 flex-shrink-0",
            sidebarMinimized ? "justify-center px-4" : "justify-between px-6"
          )}
        >
          {!sidebarMinimized && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Jeevan Dhara
                </h1>
                <p className="text-xs text-gray-500">Health Monitoring</p>
              </div>
            </div>
          )}

          {sidebarMinimized && (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white" />
            </div>
          )}

          <div className="flex items-center space-x-2">
            {/* Minimize/Expand button for desktop */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden lg:flex text-gray-600 hover:bg-gray-100"
              onClick={() => setSidebarMinimized(!sidebarMinimized)}
            >
              {sidebarMinimized ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </Button>

            {/* Close button for mobile */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-gray-600 hover:bg-gray-100"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {!sidebarMinimized && (
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <Badge
              variant="secondary"
              className="bg-blue-100 text-blue-800 border-blue-200"
            >
              {userTypeLabels[userType]}
            </Badge>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors relative group",
                  sidebarMinimized ? "px-4 py-4 justify-center" : "px-6 py-3",
                  isActive &&
                    "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                )}
                title={sidebarMinimized ? item.name : undefined}
              >
                <Icon
                  className={cn("w-5 h-5", sidebarMinimized ? "" : "mr-3")}
                />
                {!sidebarMinimized && (
                  <span className="text-sm font-medium">{item.name}</span>
                )}

                {/* Tooltip for minimized sidebar */}
                {sidebarMinimized && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen">
        {/* Top navbar */}
        <header className="bg-white border-b border-gray-200 flex-shrink-0 sticky top-0 z-30">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden mr-3 text-gray-600 hover:bg-gray-100"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-4">
                <div ref={searchRef} className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  {/* Debug indicator */}
                  {/* {searchTerm && (
                    // <div className="absolute -top-6 left-0 text-xs bg-green-100 px-2 py-1 rounded">
                    //   Term: "{searchTerm}" | Results: {searchResults.length} | Show: {showSearchResults.toString()}
                    // </div>
                  )} */}
                  <input
                    type="text"
                    placeholder="Search navigation..."
                    value={searchTerm}
                    onChange={(e) => {
                      console.log(
                        "Input onChange fired with value:",
                        e.target.value
                      );
                      handleSearch(e.target.value);
                    }}
                    onFocus={() => {
                      console.log("Input focused, searchTerm:", searchTerm);
                      searchTerm && setShowSearchResults(true);
                    }}
                    onKeyDown={(e) => {
                      console.log("Key pressed:", e.key);
                      if (e.key === "Enter" && searchResults.length > 0) {
                        handleSearchResultClick(searchResults[0]);
                      }
                      if (e.key === "Escape") {
                        setShowSearchResults(false);
                        setSearchTerm("");
                      }
                    }}
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 w-64"
                  />

                  {/* Search Results Dropdown */}
                  {showSearchResults && searchResults.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[60] max-h-80 overflow-y-auto">
                      {searchResults.map((result, index) => (
                        <button
                          key={`${result.type}-${result.id}-${index}`}
                          onClick={() => handleSearchResultClick(result)}
                          className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors focus:bg-blue-50 focus:outline-none"
                        >
                          <div className="font-medium text-gray-900 text-sm">
                            {result.title}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {result.subtitle}
                          </div>
                          <div className="text-xs text-blue-600 mt-1 capitalize">
                            {result.type.replace("-", " ")}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {showSearchResults &&
                    searchResults.length === 0 &&
                    searchTerm && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[60] p-4">
                        <div className="text-gray-500 text-sm text-center">
                          <div>No results found for ${searchTerm}</div>
                          <div className="text-xs mt-2 text-gray-400">
                            Try searching for: dashboard, reports, water,
                            health, or activities
                          </div>
                        </div>
                      </div>
                    )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                className="relative text-gray-600 hover:bg-gray-100"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center space-x-3 hover:bg-gray-50"
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={userAvatar} alt={userName} />
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {userLoading
                          ? "..."
                          : userName
                              .split(" ")
                              .map((n: string) => n[0])
                              .join("")
                              .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:block text-left">
                      <p className="text-sm font-medium text-gray-700">
                        {userLoading ? "Loading..." : userName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {userLoading ? "Loading..." : userEmail}
                      </p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
