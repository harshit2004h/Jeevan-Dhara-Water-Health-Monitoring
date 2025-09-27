"use client";
import React from "react";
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
  Droplets,
  AlertTriangle,
  Heart,
  MapPin,
  Camera,
  FileText,
  Phone,
  Shield,
  Activity,
  Clock,
  CheckCircle,
  Users,
  Bell,
  Plus,
  TrendingUp,
} from "lucide-react";
import {
  useGetAuthUserQuery,
  useGetAreaStatusQuery,
  useGetAlertByClusterIdQuery,
  useGetHealthReportsOfUserByIdQuery,
  useGetWaterReportsByUserQuery,
} from "@/state/api";
import Link from "next/link";

export default function CommunityUserDashboard() {
  const { data: authUser } = useGetAuthUserQuery();
  const clusterId = authUser?.userInfo?.clusterId;
  const cognitoId = authUser?.cognitoInfo?.userId;

  const {
    data: areaStatus,
    isLoading: isLoadingAreaStatus,
    error: areaStatusError,
  } = useGetAreaStatusQuery(clusterId!, {
    skip: !clusterId,
  });

  // Get alerts for the cluster
  const {
    data: alerts,
    isLoading: isLoadingAlerts,
    error: alertsError,
  } = useGetAlertByClusterIdQuery(clusterId!, {
    skip: !clusterId,
  });

  // Debug logs
  React.useEffect(() => {
    console.log("Alerts debug:", {
      clusterId,
      isLoadingAlerts,
      alerts,
      alertsError,
    });
  }, [clusterId, isLoadingAlerts, alerts, alertsError]);

  // Get user's health reports
  const { data: healthReports, isLoading: isLoadingHealthReports } =
    useGetHealthReportsOfUserByIdQuery(
      {
        userId: cognitoId!,
        userType: "COMMUNITY_USER",
      },
      {
        skip: !cognitoId,
      }
    );

  // Get user's water reports
  const { data: waterReports, isLoading: isLoadingWaterReports } =
    useGetWaterReportsByUserQuery(cognitoId!, {
      skip: !cognitoId,
    });

  // Combine and sort all user reports by date (newest first)
  const allUserReports = React.useMemo(() => {
    const reports: any[] = [];

    // Add health reports
    if (healthReports?.data) {
      healthReports.data.forEach((report: any) => {
        reports.push({
          ...report,
          type: "health",
          title: report.diseasePredicted || "Health Report",
          createdAt: report.createdAt,
        });
      });
    }

    // Add water reports
    if (waterReports) {
      waterReports.forEach((report: any) => {
        reports.push({
          ...report,
          type: "water",
          title: `Water Quality Report`,
          createdAt: report.createdAt,
        });
      });
    }

    // Sort by creation date (newest first)
    return reports.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [healthReports, waterReports]);

  // Helper function to format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "today";
    if (diffDays === 2) return "1 day ago";
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
  };

  // Helper function to get severity badge color
  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
        return "bg-red-100 text-red-700";
      case "high":
        return "bg-orange-100 text-orange-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
      default:
        return "bg-green-100 text-green-700";
    }
  };
  return (
    <DashboardLayout
      userType="communityUser"
      userName={authUser?.userInfo.name}
      userEmail={authUser?.userInfo.email}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Community Dashboard
            </h1>
            <p className="mt-2 text-gray-600">
              Report water issues, stay informed about your community&apos;s
              health
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-2">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Report Issue
            </Button>
            <Button variant="outline">
              <Bell className="w-4 h-4 mr-2" />
              Alerts
            </Button>
          </div>
        </div>

        {/* Quick Report Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-900">
                <Droplets className="w-5 h-5 mr-2" />
                Water Quality Issues
              </CardTitle>
              <CardDescription className="text-blue-700">
                Help your community by reporting water quality issues in your
                area
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="h-20 flex flex-col items-center justify-center space-y-2 bg-red-100 text-red-700 border border-red-300 rounded-md">
                  <AlertTriangle className="w-6 h-6" />
                  <span className="text-sm font-medium">
                    Contaminated Water
                  </span>
                </div>
                <div className="h-20 flex flex-col items-center justify-center space-y-2 bg-orange-100 text-orange-700 border border-orange-300 rounded-md">
                  <Droplets className="w-6 h-6" />
                  <span className="text-sm font-medium">Bad Taste/Smell</span>
                </div>
                <div className="h-20 flex flex-col items-center justify-center space-y-2 bg-yellow-100 text-yellow-700 border border-yellow-300 rounded-md">
                  <Activity className="w-6 h-6" />
                  <span className="text-sm font-medium">No Water Supply</span>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <Droplets className="w-4 h-4 mr-2" />
                Report Water Quality
              </Button>
            </CardContent>
          </Card>

          {/* Community Health Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2 text-green-500" />
                Your Area Status
              </CardTitle>
              <CardDescription>
                {areaStatus?.clusterName
                  ? `Health status in ${areaStatus.clusterName}`
                  : "Health status in your neighborhood"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoadingAreaStatus ? (
                <div className="flex items-center justify-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                </div>
              ) : areaStatusError ? (
                <div className="text-center py-4 text-gray-500">
                  <p className="text-sm">Unable to load area status</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Water Quality</span>
                    <Badge
                      variant="secondary"
                      className={
                        areaStatus?.waterQuality === "GOOD"
                          ? "bg-green-100 text-green-700"
                          : areaStatus?.waterQuality === "MODERATE"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }
                    >
                      {areaStatus?.waterQuality || "Good"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Health Risk</span>
                    <Badge
                      variant="secondary"
                      className={
                        areaStatus?.healthRisk === "LOW"
                          ? "bg-green-100 text-green-700"
                          : areaStatus?.healthRisk === "MEDIUM"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }
                    >
                      {areaStatus?.healthRisk || "Low"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Active Reports</span>
                    <Badge
                      variant="secondary"
                      className="bg-blue-100 text-blue-700"
                    >
                      {areaStatus?.activeReports || 0} Recent
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Population</span>
                    <Badge
                      variant="secondary"
                      className="bg-gray-100 text-gray-700"
                    >
                      {areaStatus?.totalPopulation || "N/A"}
                    </Badge>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-500 mb-2">
                      Last Updated:{" "}
                      {areaStatus?.lastUpdated
                        ? new Date(areaStatus.lastUpdated).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )
                        : "2 hours ago"}
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      <MapPin className="w-4 h-4 mr-2" />
                      View Area Map
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Active Alerts and My Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                Active Alerts
              </CardTitle>
              <CardDescription>
                Important health and safety notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingAlerts ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <span className="ml-2 text-gray-500 text-sm">Loading alerts...</span>
                </div>
              ) : alertsError ? (
                <div className="text-center py-8">
                  <AlertTriangle className="w-12 h-12 text-red-300 mx-auto mb-3" />
                  <p className="text-red-500 text-sm font-medium">
                    Failed to load alerts
                  </p>
                  <p className="text-red-400 text-xs mt-1">
                    {"data" in alertsError && alertsError.data 
                      ? (alertsError.data as any)?.message || "Please try again later"
                      : "Please try again later"}
                  </p>
                </div>
              ) : alerts && alerts.length > 0 ? (
                <div className="space-y-4">
                  {alerts.map((alert: any) => (
                    <div
                      key={alert.id}
                      className="p-3 border rounded-lg bg-red-50 border-red-200"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-red-900">
                            {alert.title}
                          </h4>
                          <p className="text-sm text-red-600 mt-1">
                            {alert.message}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge
                              className={`text-xs ${getSeverityColor(
                                alert.severity
                              )}`}
                            >
                              {alert.severity}
                            </Badge>
                            <span className="text-xs text-red-500">
                              {formatDate(alert.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm font-medium">
                    No Active Alerts
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    Your area is currently safe
                  </p>
                </div>
              )}

              <Button variant="outline" className="w-full mt-4">
                View All Alerts
              </Button>
            </CardContent>
          </Card>

          {/* My Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-500" />
                My Reports
              </CardTitle>
              <CardDescription>Track your submitted reports</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingHealthReports || isLoadingWaterReports ? (
                <div className="space-y-3">
                  <div className="animate-pulse">
                    <div className="h-16 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-16 bg-gray-200 rounded w-full"></div>
                  </div>
                </div>
              ) : allUserReports.length > 0 ? (
                <div className="space-y-4">
                  {allUserReports.slice(0, 3).map((report: any) => (
                    <div
                      key={`${report.type}-${report.id}`}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        {report.type === "health" ? (
                          <Activity className="w-5 h-5 text-red-500" />
                        ) : (
                          <Droplets className="w-5 h-5 text-blue-500" />
                        )}
                        <div>
                          <p className="font-medium">{report.title}</p>
                          <p className="text-sm text-gray-600">
                            Reported {formatDate(report.createdAt)}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          report.type === "health"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {report.type === "health" ? "Health" : "Water"}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">
                  No reports submitted yet
                </p>
              )}

              <Button variant="outline" className="w-full mt-4">
                <FileText className="w-4 h-4 mr-2" />
                View Report History
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Health Resources and Emergency Contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Health Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2 text-red-500" />
                Health Resources
              </CardTitle>
              <CardDescription>
                Important health information and tips
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Droplets className="w-4 h-4 mr-2" />
                Water Safety Tips
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Disease Prevention
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Activity className="w-4 h-4 mr-2" />
                First Aid Guide
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Community Support
              </Button>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-green-500" />
                Emergency Contacts
              </CardTitle>
              <CardDescription>
                Quick access to emergency services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full bg-red-600 hover:bg-red-700">
                <Phone className="w-4 h-4 mr-2" />
                Emergency: 108
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Heart className="w-4 h-4 mr-2" />
                Health Helpline: 104
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Droplets className="w-4 h-4 mr-2" />
                Water Authority: 1916
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Local Health Officer
              </Button>
            </CardContent>
          </Card>

          {/* Nearby Facilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                Nearby Facilities
              </CardTitle>
              <CardDescription>
                Health facilities and services near you
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  Primary Health Center
                </span>
                <span className="text-xs text-gray-500">0.5 km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Water Testing Lab</span>
                <span className="text-xs text-gray-500">1.2 km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">District Hospital</span>
                <span className="text-xs text-gray-500">3.8 km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Pharmacy</span>
                <span className="text-xs text-gray-500">0.3 km</span>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-3">
                <MapPin className="w-4 h-4 mr-2" />
                View on Map
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Community Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
              Community Impact
            </CardTitle>
            <CardDescription>
              See how your reports are making a difference
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-gray-600">Reports Submitted</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">8</div>
                <div className="text-sm text-gray-600">Issues Resolved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">245</div>
                <div className="text-sm text-gray-600">People Helped</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">95%</div>
                <div className="text-sm text-gray-600">
                  Community Health Score
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
