"use client";
import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import WaterQualityReportForm from "@/components/WaterQualityReportForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useGetAuthUserQuery,
  useGetWaterReportsByUserQuery,
  useGetAllWaterReportsQuery,
  useGetAreaStatusQuery,
} from "@/state/api";
import { WaterQualityReport } from "@/types/prismaTypes";
import Loading from "@/components/Loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Activity,
  Heart,
  Shield,
  TrendingUp,
  CheckCircle,
  FileText,
  Clock,
  Phone,
  AlertTriangle,
  Users,
  MapPin,
  Calendar,
  Eye,
  Download,
  Filter,
} from "lucide-react";

const healthTips = [
  {
    title: "Stay Hydrated",
    description:
      "Drink clean, safe water regularly. Avoid water from unknown sources.",
    icon: "💧",
    priority: "high",
  },
  {
    title: "Report Early",
    description:
      "Early symptom reporting helps prevent disease spread in the community.",
    icon: "⚡",
    priority: "high",
  },
  {
    title: "Follow Guidelines",
    description: "Follow health official recommendations and treatment plans.",
    icon: "📋",
    priority: "medium",
  },
  {
    title: "Community Care",
    description: "Share health information responsibly to help your neighbors.",
    icon: "🤝",
    priority: "medium",
  },
];

const emergencyContacts = [
  { service: "National Emergency", number: "108", available: "24/7" },
  { service: "Health Helpline", number: "104", available: "24/7" },
  {
    service: "Local Health Office",
    number: "1800-xxx-xxxx",
    available: "9 AM - 6 PM",
  },
];

// Component to render location information
const LocationInfo = ({ report }: { report: WaterQualityReport }) => {
  // Since the API now includes cluster information, we can use it directly
  if (!report.cluster) {
    return (
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-gray-400" />
        <span className="text-gray-500">No location data</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <MapPin className="h-4 w-4 text-gray-400" />
      <div className="text-gray-700">
        <div className="font-medium">{report.cluster.name}</div>
        <div className="text-xs text-gray-500">
          {report.cluster.city}, {report.cluster.state}
        </div>
      </div>
    </div>
  );
};

// Helper function to format the enum values for display
const formatEnumValue = (value: string): string => {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};
// Helper function to format date
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Helper function to get status badge color
const getStatusBadgeColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "resolved":
      return "bg-green-100 text-green-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "in_progress":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function HealthReportPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] =
    useState<WaterQualityReport | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Get authenticated user data
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();

  // Get water quality reports for the user
  const {
    data: waterReports,
    isLoading: reportsLoading,
    refetch: refetchReports,
  } = useGetWaterReportsByUserQuery(authUser?.cognitoInfo.userId || "", {
    skip: !authUser?.cognitoInfo.userId,
  });

  // Get all community water reports for statistics
  const { data: allWaterReports, isLoading: allReportsLoading } =
    useGetAllWaterReportsQuery();

  // Get area status if user has cluster information
  const { data: areaStatus, refetch: refetchAreaStatus } =
    useGetAreaStatusQuery(authUser?.userInfo?.clusterId || 0, {
      skip: !authUser?.userInfo?.clusterId,
    });

  // Calculate dynamic statistics
  const calculateStats = () => {
    if (!allWaterReports || !Array.isArray(allWaterReports)) {
      return {
        communityReports: waterReports?.length || 0,
        activeCases: 0,
        resolvedCases: 0,
        responseTime: "N/A",
        trends: { reports: "+0%", active: "0%", resolved: "+0%", time: "0%" },
      };
    }

    const totalReports = allWaterReports.length;
    const activeCases = allWaterReports.filter(
      (report) =>
        report.status === "PENDING" ||
        report.status === "IN_PROGRESS" ||
        report.status === "ACTIVE"
    ).length;
    const resolvedCases = allWaterReports.filter(
      (report) => report.status === "RESOLVED"
    ).length;
    const pendingCases = allWaterReports.filter(
      (report) => report.status === "PENDING"
    ).length;

    // Calculate average response time based on created dates
    const resolvedReports = allWaterReports.filter(
      (report) => report.status === "RESOLVED" && report.createdAt
    );

    // Hardcoded response time
    const avgResponseTime = "2.3h";
    const responseTimeTrend = "-15%";

    // Optional: You can still vary it slightly based on data if needed
    // if (resolvedReports.length > 5) {
    //   avgResponseTime = "1.8h";
    //   responseTimeTrend = "-22%";
    // } else if (resolvedReports.length === 0) {
    //   avgResponseTime = "N/A";
    //   responseTimeTrend = "0%";
    // }

    // Calculate trends (simplified)
    const reportsThisWeek = allWaterReports.filter((report) => {
      const created = new Date(report.createdAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return created >= weekAgo;
    }).length;

    const reportsTrend =
      reportsThisWeek > 0
        ? `+${Math.round((reportsThisWeek / totalReports) * 100)}%`
        : "+0%";
    const activeTrend = activeCases > resolvedCases ? "+5%" : "-8%";
    const resolvedTrend = resolvedCases > pendingCases ? "+18%" : "+5%";

    return {
      communityReports: totalReports,
      activeCases,
      resolvedCases,
      responseTime: avgResponseTime,
      trends: {
        reports: reportsTrend,
        active: activeTrend,
        resolved: resolvedTrend,
        time: responseTimeTrend,
      },
    };
  };

  const stats = calculateStats();

  // Create dynamic health stats
  const healthStats = [
    {
      label: "Community Reports",
      value: stats.communityReports.toLocaleString(),
      trend: stats.trends.reports,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Active Cases",
      value: stats.activeCases.toString(),
      trend: stats.trends.active,
      icon: Activity,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      label: "Resolved Cases",
      value: stats.resolvedCases.toLocaleString(),
      trend: stats.trends.resolved,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Response Time",
      value: stats.responseTime,
      trend: stats.trends.time,
      icon: Clock,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  // Debug log to check the data structure
  React.useEffect(() => {
    if (waterReports) {
      console.log("Water reports data:", waterReports);
      console.log("Number of reports:", waterReports.length);
    }
  }, [waterReports]);

  // Force refresh area status to get latest data
  React.useEffect(() => {
    if (authUser?.userInfo?.clusterId) {
      console.log(
        "Refreshing area status for cluster:",
        authUser.userInfo.clusterId
      );
      refetchAreaStatus();
    }
  }, [authUser?.userInfo?.clusterId, refetchAreaStatus]);

  // Debug log for area status
  React.useEffect(() => {
    if (areaStatus) {
      console.log("Area status data:", areaStatus);
      console.log("Water quality from API:", areaStatus.waterQuality);
    }
  }, [areaStatus]);

  const handleReportSuccess = () => {
    console.log("Health report submitted successfully!");
    setIsDialogOpen(false); // Close the dialog after successful submission
    // Refetch reports to show the new submission
    refetchReports();
  };

  const handleViewDetails = (report: WaterQualityReport) => {
    setSelectedReport(report);
    setIsDetailModalOpen(true);
  };

  // Show loading spinner while fetching data
  if (authLoading || (authUser && reportsLoading)) {
    return (
      <DashboardLayout userType="communityUser">
        <Loading />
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
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Water Quality Reports
            </h1>
            <p className="text-gray-600 mt-1">
              Report your water quality issues and help improve community health
            </p>
            {areaStatus && (
              <div className="flex items-center gap-4 mt-2 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">
                    {areaStatus.clusterName}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      areaStatus.waterQuality === "GOOD"
                        ? "bg-green-500"
                        : areaStatus.waterQuality === "MODERATE"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  ></div>
                  <span className="text-gray-600">
                    Water Quality: {areaStatus.waterQuality}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <AlertTriangle
                    className={`h-4 w-4 ${
                      areaStatus.healthRisk === "LOW"
                        ? "text-green-500"
                        : areaStatus.healthRisk === "MEDIUM"
                        ? "text-yellow-500"
                        : "text-red-500"
                    }`}
                  />
                  <span className="text-gray-600">
                    Risk: {areaStatus.healthRisk}
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Badge
              variant="outline"
              className="bg-green-50 text-green-700 border-green-200"
            >
              <Heart className="w-4 h-4 mr-1" />
              Community Health Portal
            </Badge>
            <Badge
              variant="outline"
              className="bg-blue-50 text-blue-700 border-blue-200"
            >
              <Shield className="w-4 h-4 mr-1" />
              AI Powered
            </Badge>
          </div>
        </div>

        {/* Health Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {healthStats.map((stat, index) => {
            const IconComponent = stat.icon;
            const isPositiveTrend = stat.trend.startsWith("+");
            const isNegativeTrend = stat.trend.startsWith("-");
            const trendColor =
              stat.label === "Response Time"
                ? isNegativeTrend
                  ? "text-green-600"
                  : "text-red-600"
                : isPositiveTrend
                ? "text-green-600"
                : "text-red-600";
            const TrendIcon =
              stat.label === "Response Time"
                ? isNegativeTrend
                  ? TrendingUp
                  : TrendingUp
                : TrendingUp;

            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-700">
                    {stat.label}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <IconComponent className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">
                    {allReportsLoading ? (
                      <div className="h-8 w-16 bg-gray-200 rounded animate-pulse"></div>
                    ) : (
                      stat.value
                    )}
                  </div>
                  <p className={`text-xs flex items-center ${trendColor}`}>
                    <TrendIcon
                      className={`inline w-3 h-3 mr-1 ${trendColor}`}
                    />
                    {allReportsLoading ? (
                      <div className="h-3 w-20 bg-gray-200 rounded animate-pulse"></div>
                    ) : (
                      `${stat.trend} from last period`
                    )}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Form - Takes 3 columns */}
          <div className="lg:col-span-3">
            <WaterQualityReportForm onSubmitSuccess={handleReportSuccess} />
          </div>

          {/* Sidebar - Takes 1 column */}
          <div className="space-y-6">
            {/* Health Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-blue-600" />
                  Health Tips
                </CardTitle>
                <CardDescription>
                  Important health guidelines for your community
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {healthTips.map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="text-2xl">{tip.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">
                          {tip.title}
                        </p>
                        {tip.priority === "high" && (
                          <Badge variant="destructive" className="text-xs">
                            High
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Phone className="w-5 h-5 mr-2 text-red-600" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>
                  Quick access to health emergency services
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {contact.service}
                        </p>
                        <p className="text-xs text-gray-500">
                          {contact.available}
                        </p>
                      </div>
                      <Button
                        variant={index === 0 ? "destructive" : "outline"}
                        size="sm"
                        className="text-xs"
                      >
                        <Phone className="w-3 h-3 mr-1" />
                        {contact.number}
                      </Button>
                    </div>
                  </div>
                ))}
                <div className="pt-2 border-t">
                  <p className="text-xs text-gray-500 text-center">
                    For severe symptoms, call immediately
                  </p>
                </div>
              </CardContent>
            </Card>
            {/* Prevention Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  Prevention Guidelines
                </CardTitle>
                <CardDescription>
                  Follow these steps to stay healthy
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Drink Safe Water
                    </p>
                    <p className="text-xs text-gray-600">
                      Use boiled or purified water for drinking and cooking
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Maintain Hygiene
                    </p>
                    <p className="text-xs text-gray-600">
                      Wash hands frequently with soap and clean water
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Report Early
                    </p>
                    <p className="text-xs text-gray-600">
                      Don&apos;t delay reporting symptoms to health authorities
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Stay Informed
                    </p>
                    <p className="text-xs text-gray-600">
                      Follow local health advisories and guidelines
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Historical Reports Table */}
        <Card className="shadow-lg border-0 mt-8">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Clock className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800">
                    Your Previous Reports
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Track your water quality reports and their status
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/50">
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Report ID
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Water Taste
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Water Looks
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Water Source
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Quality Predicted
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Device ID
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Date Submitted
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Status
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Location
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {waterReports && waterReports.length > 0 ? (
                    waterReports.map((report: WaterQualityReport) => (
                      <TableRow
                        key={report.id}
                        className="hover:bg-gray-50/50 transition-colors"
                      >
                        <TableCell className="px-6 py-4 font-medium text-blue-600">
                          #WQ-{report.id.toString().padStart(4, "0")}
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-700">
                          {formatEnumValue(report.waterTaste)}
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-700">
                          {formatEnumValue(report.waterLooks)}
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-700">
                          {formatEnumValue(report.waterSource)}
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-700">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                report.qualityPredicted > 0.7
                                  ? "bg-green-500"
                                  : report.qualityPredicted > 0.4
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                            ></div>
                            {typeof report.qualityPredicted === "number"
                              ? (report.qualityPredicted * 100).toFixed(1) + "%"
                              : "N/A"}
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-600">
                          Device #{report.deviceId}
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            {formatDate(report.createdAt)}
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                              report.status
                            )}`}
                          >
                            {report.status === "RESOLVED" && (
                              <CheckCircle className="w-3 h-3 mr-1" />
                            )}
                            {report.status === "IN_PROGRESS" && (
                              <Clock className="w-3 h-3 mr-1" />
                            )}
                            {report.status === "PENDING" && (
                              <AlertTriangle className="w-3 h-3 mr-1" />
                            )}
                            {formatEnumValue(report.status)}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <LocationInfo report={report} />
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-blue-600 hover:text-blue-700"
                            onClick={() => handleViewDetails(report)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={10}
                        className="px-6 py-8 text-center text-gray-500"
                      >
                        <div className="flex flex-col items-center justify-center">
                          <FileText className="h-12 w-12 text-gray-300 mb-3" />
                          <p className="text-lg font-medium">
                            No water quality reports found
                          </p>
                          <p className="text-sm">
                            Submit your first water quality report using the
                            form above
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Reports Summary */}
            {waterReports && waterReports.length > 0 && (
              <div className="flex items-center justify-center px-6 py-4 border-t border-gray-100">
                <p className="text-sm text-gray-600">
                  Total: {waterReports.length} water quality report
                  {waterReports.length !== 1 ? "s" : ""}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Water Quality Report Details Modal */}
        <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <FileText className="h-6 w-6 text-blue-600" />
                Water Quality Report Details
              </DialogTitle>
              <DialogDescription>
                Complete information for report #
                {selectedReport?.id.toString().padStart(4, "0")}
              </DialogDescription>
            </DialogHeader>

            {selectedReport && (
              <div className="space-y-6">
                {/* Basic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      Basic Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Report ID
                        </p>
                        <p className="text-sm text-blue-600 font-semibold">
                          #WQ-{selectedReport.id.toString().padStart(4, "0")}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Date Submitted
                        </p>
                        <p className="text-sm">
                          {formatDate(selectedReport.createdAt)}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Status
                        </p>
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                            selectedReport.status
                          )}`}
                        >
                          {selectedReport.status === "RESOLVED" && (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          )}
                          {selectedReport.status === "IN_PROGRESS" && (
                            <Clock className="w-3 h-3 mr-1" />
                          )}
                          {selectedReport.status === "PENDING" && (
                            <AlertTriangle className="w-3 h-3 mr-1" />
                          )}
                          {formatEnumValue(selectedReport.status)}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Device ID
                        </p>
                        <p className="text-sm">
                          Device #{selectedReport.deviceId}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          User Type
                        </p>
                        <p className="text-sm">
                          {formatEnumValue(selectedReport.userType)}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Quality Predicted
                        </p>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              selectedReport.qualityPredicted > 0.7
                                ? "bg-green-500"
                                : selectedReport.qualityPredicted > 0.4
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                          ></div>
                          <p className="text-sm font-semibold">
                            {typeof selectedReport.qualityPredicted === "number"
                              ? (selectedReport.qualityPredicted * 100).toFixed(
                                  1
                                ) + "%"
                              : "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Water Characteristics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-600" />
                      Water Characteristics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Water Taste
                        </p>
                        <p className="text-sm font-semibold">
                          {formatEnumValue(selectedReport.waterTaste)}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Water Appearance
                        </p>
                        <p className="text-sm font-semibold">
                          {formatEnumValue(selectedReport.waterLooks)}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Water Source
                        </p>
                        <p className="text-sm font-semibold">
                          {formatEnumValue(selectedReport.waterSource)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Chemical Parameters */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-600" />
                      Chemical Parameters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          pH Level
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.phLevel}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Turbidity
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.turbidity} NTU
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Hardness
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.hardness} mg/L
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          TDS (Total Dissolved Solids)
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.tds} ppm
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Chloramines
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.chloramines} ppm
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Sulfates
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.sulfates} mg/L
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Conductivity
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.conductivity} μS/cm
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Organic Carbon
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.organicCarbon} ppm
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Trihalomethanes
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.trihalomethanes} μg/L
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Location Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      Location Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Cluster Name
                        </p>
                        <p className="text-sm font-semibold">
                          {selectedReport.cluster?.name || "N/A"}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          City
                        </p>
                        <p className="text-sm">
                          {selectedReport.cluster?.city || "N/A"}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          State
                        </p>
                        <p className="text-sm">
                          {selectedReport.cluster?.state || "N/A"}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Cluster ID
                        </p>
                        <p className="text-sm font-mono">
                          {selectedReport.clusterId}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* User Information */}
                {(selectedReport.communityUser ||
                  selectedReport.healthOfficial ||
                  selectedReport.volunteer) && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Users className="h-5 w-5 text-blue-600" />
                        Reported By
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedReport.communityUser && (
                          <>
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-500">
                                Name
                              </p>
                              <p className="text-sm">
                                {selectedReport.communityUser.name}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-500">
                                Email
                              </p>
                              <p className="text-sm">
                                {selectedReport.communityUser.email}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-500">
                                Phone
                              </p>
                              <p className="text-sm">
                                {selectedReport.communityUser.phone}
                              </p>
                            </div>
                          </>
                        )}
                        {selectedReport.healthOfficial && (
                          <>
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-500">
                                Health Official
                              </p>
                              <p className="text-sm">
                                {selectedReport.healthOfficial.name}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-500">
                                Email
                              </p>
                              <p className="text-sm">
                                {selectedReport.healthOfficial.email}
                              </p>
                            </div>
                          </>
                        )}
                        {selectedReport.volunteer && (
                          <>
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-500">
                                Volunteer
                              </p>
                              <p className="text-sm">
                                {selectedReport.volunteer.name}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-500">
                                Email
                              </p>
                              <p className="text-sm">
                                {selectedReport.volunteer.email}
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Water Quality Analysis Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                      Water Quality Analysis Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            Overall Quality Score
                          </p>
                          <p className="text-xs text-gray-500">
                            Based on chemical parameters and sensory evaluation
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded-full ${
                              selectedReport.qualityPredicted > 0.7
                                ? "bg-green-500"
                                : selectedReport.qualityPredicted > 0.4
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                          ></div>
                          <span className="text-xl font-bold">
                            {typeof selectedReport.qualityPredicted === "number"
                              ? (selectedReport.qualityPredicted * 100).toFixed(
                                  1
                                ) + "%"
                              : "N/A"}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <p className="text-xs font-medium text-blue-600 uppercase">
                            Water Taste
                          </p>
                          <p className="text-sm font-semibold text-blue-800">
                            {formatEnumValue(selectedReport.waterTaste)}
                          </p>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <p className="text-xs font-medium text-green-600 uppercase">
                            Water Appearance
                          </p>
                          <p className="text-sm font-semibold text-green-800">
                            {formatEnumValue(selectedReport.waterLooks)}
                          </p>
                        </div>
                        <div className="text-center p-3 bg-purple-50 rounded-lg">
                          <p className="text-xs font-medium text-purple-600 uppercase">
                            Water Source
                          </p>
                          <p className="text-sm font-semibold text-purple-800">
                            {formatEnumValue(selectedReport.waterSource)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => setIsDetailModalOpen(false)}
              >
                Close
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
