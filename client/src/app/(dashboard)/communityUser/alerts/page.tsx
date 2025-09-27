"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertTriangle,
  Bell,
  MapPin,
  Clock,
  Users,
  Droplets,
  Heart,
  CheckCircle,
  X,
} from "lucide-react";
import { useGetAuthUserQuery, useGetAlertByClusterIdQuery } from "@/state/api";
import Loading from "@/components/Loading";

export default function CommunityAlertsPage() {
  const [activeTab, setActiveTab] = useState("all");

  // Get auth user to access cluster ID
  const {
    data: authUser,
    isLoading: authLoading,
    error: authError,
  } = useGetAuthUserQuery();

  // Get cluster-specific alerts only (since there's no global active alerts endpoint)
  const {
    data: allAlerts = [],
    isLoading: alertsLoading,
    error: alertsError,
  } = useGetAlertByClusterIdQuery(authUser?.userInfo?.clusterId || 0, {
    skip: !authUser?.userInfo?.clusterId,
  });

  console.log("Alerts data:", {
    allAlerts,
    clusterId: authUser?.userInfo?.clusterId,
    alertsLoading,
    alertsError,
  });

  // Calculate dynamic alert statistics
  const alertStats = {
    totalAlerts: allAlerts.length,
    activeAlerts: allAlerts.length, // All fetched alerts are considered active
    criticalAlerts: allAlerts.filter((alert) => alert.severity === "CRITICAL")
      .length,
    highAlerts: allAlerts.filter((alert) => alert.severity === "HIGH").length,
    mediumAlerts: allAlerts.filter((alert) => alert.severity === "MEDIUM")
      .length,
    lowAlerts: allAlerts.filter((alert) => alert.severity === "LOW").length,
    // For health/water breakdown, we can use disease type or create categories
    healthAlerts: allAlerts.filter(
      (alert) =>
        alert.disease === "CHOLERA" ||
        alert.disease === "TYPHOID" ||
        alert.disease === "HEPATITIS_A" ||
        alert.disease === "DYSENTERY" ||
        alert.disease === "GASTROENTERITIS"
    ).length,
    waterAlerts: allAlerts.filter(
      (alert) =>
        alert.disease === "WATER_CONTAMINATION" ||
        alert.message.toLowerCase().includes("water") ||
        alert.description.toLowerCase().includes("water")
    ).length,
    resolvedToday: 0, // We don't have resolved alerts in current API
  };

  // Filter alerts based on active tab
  const filteredAlerts = allAlerts.filter((alert) => {
    switch (activeTab) {
      case "critical":
        return alert.severity === "CRITICAL";
      case "health":
        return (
          alert.disease === "CHOLERA" ||
          alert.disease === "TYPHOID" ||
          alert.disease === "HEPATITIS_A" ||
          alert.disease === "DYSENTERY" ||
          alert.disease === "GASTROENTERITIS"
        );
      case "water":
        return (
          alert.disease === "WATER_CONTAMINATION" ||
          alert.message.toLowerCase().includes("water") ||
          alert.description.toLowerCase().includes("water")
        );
      case "all":
      default:
        return true;
    }
  });

  if (authLoading || alertsLoading) {
    return (
      <DashboardLayout userType="communityUser">
        <Loading />
      </DashboardLayout>
    );
  }

  if (authError) {
    return (
      <DashboardLayout userType="communityUser">
        <div className="text-center py-8">
          <p className="text-red-600">
            Error loading user data: {authError.toString()}
          </p>
        </div>
      </DashboardLayout>
    );
  }

  if (alertsError) {
    return (
      <DashboardLayout userType="communityUser">
        <div className="text-center py-8">
          <p className="text-red-600">
            Error loading alerts: {alertsError.toString()}
          </p>
          <p className="text-gray-500 mt-2">
            Cluster ID: {authUser?.userInfo?.clusterId || "Not found"}
          </p>
        </div>
      </DashboardLayout>
    );
  }
  return (
    <DashboardLayout
      userType="communityUser"
      userName={authUser?.userInfo.name}
      userEmail={authUser?.userInfo.email}
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Community Alerts
            </h1>
            <p className="text-gray-600 mt-1">
              Stay informed about water quality and health alerts in your area
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-red-50 text-red-700">
              <Bell className="w-4 h-4 mr-1" />
              {alertStats.activeAlerts} Active Alerts
            </Badge>
            <Button variant="outline">
              <Bell className="w-4 h-4 mr-2" />
              Notification Settings
            </Button>
          </div>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Alerts
              </CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertStats.totalAlerts}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Alerts
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {alertStats.activeAlerts}
              </div>
              <p className="text-xs text-muted-foreground">Current alerts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-700" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700">
                {alertStats.criticalAlerts}
              </div>
              <p className="text-xs text-muted-foreground">High priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Health Alerts
              </CardTitle>
              <Heart className="h-4 w-4 text-pink-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-pink-600">
                {alertStats.healthAlerts}
              </div>
              <p className="text-xs text-muted-foreground">Health related</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Water Alerts
              </CardTitle>
              <Droplets className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {alertStats.waterAlerts}
              </div>
              <p className="text-xs text-muted-foreground">Water quality</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                High Priority
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {alertStats.highAlerts}
              </div>
              <p className="text-xs text-muted-foreground">High severity</p>
            </CardContent>
          </Card>
        </div>

        {/* Critical Alerts Banner */}
        {alertStats.criticalAlerts > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-red-900">
                    Critical Alert Active
                  </h3>
                  <p className="text-red-700">
                    There are {alertStats.criticalAlerts} critical water quality
                    or health alerts in your area. Please review them
                    immediately and take necessary precautions.
                  </p>
                </div>
                <Button variant="destructive">View Critical Alerts</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Alerts List */}
        <Card>
          <CardHeader>
            <CardTitle>Community Alert Center</CardTitle>
            <CardDescription>
              Stay updated with the latest water and health alerts affecting
              your area
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All Alerts</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="water">Water Quality</TabsTrigger>
                <TabsTrigger value="health">Health</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6 space-y-4">
                {allAlerts.length === 0 ? (
                  <div className="text-center py-12">
                    <AlertTriangle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No Alerts Found
                    </h3>
                    <p className="text-gray-500">
                      There are currently no active alerts in your area.
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                      Cluster ID:{" "}
                      {authUser?.userInfo?.clusterId || "Not assigned"}
                    </p>
                  </div>
                ) : filteredAlerts.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">
                      No alerts match the current filter
                    </p>
                  </div>
                ) : (
                  filteredAlerts.map((alert) => (
                    <Card
                      key={alert.id}
                      className={`${
                        alert.severity === "CRITICAL"
                          ? "border-red-200 bg-red-50"
                          : alert.severity === "HIGH"
                          ? "border-orange-200 bg-orange-50"
                          : alert.severity === "MEDIUM"
                          ? "border-yellow-200 bg-yellow-50"
                          : "border-blue-200 bg-blue-50"
                      }`}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <Badge
                                variant={
                                  alert.severity === "CRITICAL"
                                    ? "destructive"
                                    : alert.severity === "HIGH"
                                    ? "secondary"
                                    : alert.severity === "MEDIUM"
                                    ? "outline"
                                    : "default"
                                }
                                className={
                                  alert.severity === "CRITICAL"
                                    ? "bg-red-100 text-red-800"
                                    : alert.severity === "HIGH"
                                    ? "bg-orange-100 text-orange-800"
                                    : alert.severity === "MEDIUM"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-blue-100 text-blue-800"
                                }
                              >
                                {alert.severity}
                              </Badge>
                              <Badge variant="outline">
                                {alert.disease.replace("_", " ")}
                              </Badge>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              {alert.message}
                            </h3>
                            <p className="text-gray-700 mb-3">
                              {alert.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>Cluster ID: {alert.clusterId}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Clock className="w-4 h-4 text-gray-400" />
                                <span>
                                  {new Date(alert.createdAt).toLocaleString()}
                                </span>
                              </div>
                            </div>

                            <div className="mt-4 p-3 bg-white/60 rounded-lg">
                              <p className="text-sm">
                                <strong>Disease Type:</strong>{" "}
                                {alert.disease.replace("_", " ")}
                              </p>
                              <p className="text-sm mt-1">
                                <strong>Last Updated:</strong>{" "}
                                {new Date(alert.updatedAt).toLocaleString()}
                              </p>
                            </div>
                          </div>

                          <div className="ml-4 flex flex-col space-y-2">
                            <Button variant="outline" size="sm">
                              Share Alert
                            </Button>
                            <Button variant="outline" size="sm">
                              Get Updates
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="critical" className="mt-6">
                <div className="space-y-4">
                  {filteredAlerts.filter(
                    (alert) => alert.severity === "CRITICAL"
                  ).length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-gray-500">
                        No critical alerts in your area
                      </p>
                    </div>
                  ) : (
                    filteredAlerts
                      .filter((alert) => alert.severity === "CRITICAL")
                      .map((alert) => (
                        <Card
                          key={alert.id}
                          className="border-red-200 bg-red-50"
                        >
                          <CardContent className="pt-6">
                            <div className="flex items-center space-x-4">
                              <AlertTriangle className="w-8 h-8 text-red-600" />
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-red-900">
                                  {alert.message}
                                </h3>
                                <p className="text-red-700">
                                  {alert.description}
                                </p>
                                <p className="text-red-600 text-sm mt-2">
                                  Disease: {alert.disease.replace("_", " ")} |
                                  Cluster ID: {alert.clusterId}
                                </p>
                              </div>
                              <Badge variant="destructive">CRITICAL</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                  )}
                </div>
              </TabsContent>

              <TabsContent value="water" className="mt-6">
                <div className="space-y-4">
                  {filteredAlerts.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-gray-500">
                        No water quality alerts in your area
                      </p>
                    </div>
                  ) : (
                    filteredAlerts.map((alert) => (
                      <Card
                        key={alert.id}
                        className="border-blue-200 bg-blue-50"
                      >
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-4">
                            <Droplets className="w-8 h-8 text-blue-600" />
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-blue-900">
                                {alert.message}
                              </h3>
                              <p className="text-blue-700">
                                {alert.description}
                              </p>
                              <p className="text-blue-600 text-sm mt-2">
                                Severity: {alert.severity} | Created:{" "}
                                {new Date(alert.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge className="bg-blue-100 text-blue-800">
                              WATER
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>

              <TabsContent value="health" className="mt-6">
                <div className="space-y-4">
                  {filteredAlerts.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-gray-500">
                        No health alerts in your area
                      </p>
                    </div>
                  ) : (
                    filteredAlerts.map((alert) => (
                      <Card
                        key={alert.id}
                        className="border-pink-200 bg-pink-50"
                      >
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-4">
                            <Heart className="w-8 h-8 text-pink-600" />
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-pink-900">
                                {alert.message}
                              </h3>
                              <p className="text-pink-700">
                                {alert.description}
                              </p>
                              <p className="text-pink-600 text-sm mt-2">
                                Disease: {alert.disease.replace("_", " ")} |
                                Severity: {alert.severity}
                              </p>
                            </div>
                            <Badge className="bg-pink-100 text-pink-800">
                              HEALTH
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900">
              Emergency Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <h4 className="font-semibold text-orange-900">
                  Health Emergency
                </h4>
                <p className="text-2xl font-bold text-orange-700">108</p>
                <p className="text-sm text-orange-600">
                  Medical Emergency Services
                </p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-orange-900">
                  Water Board Emergency
                </h4>
                <p className="text-2xl font-bold text-orange-700">1916</p>
                <p className="text-sm text-orange-600">
                  Water Supply Complaints
                </p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-orange-900">
                  Pollution Control
                </h4>
                <p className="text-2xl font-bold text-orange-700">
                  1800-11-0031
                </p>
                <p className="text-sm text-orange-600">
                  Environmental Emergencies
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
