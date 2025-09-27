"use client";

import React, { useState, useEffect, useMemo } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import SymptomReportForm from "@/components/SymptomReportForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useGetAuthUserQuery,
  useGetHealthReportsOfUserByIdQuery,
  useGetAllHealthReportsQuery,
} from "@/state/api";
import { HealthReportSelf } from "@/types/prismaTypes";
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
  Pill,
  Stethoscope,
  User,
  Timer,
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

// Helper function to format the enum values for display
const formatEnumValue = (value: string | undefined | null): string => {
  if (!value) return "N/A";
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
    case "active":
      return "bg-red-100 text-red-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "in_progress":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Helper function to get severity badge color
const getSeverityBadgeColor = (severity: number) => {
  if (severity >= 0.8) return "bg-red-100 text-red-800";
  if (severity >= 0.6) return "bg-orange-100 text-orange-800";
  if (severity >= 0.4) return "bg-yellow-100 text-yellow-800";
  return "bg-green-100 text-green-800";
};

// Helper function to get severity text
const getSeverityText = (severity: number) => {
  if (severity >= 0.8) return "Critical";
  if (severity >= 0.6) return "High";
  if (severity >= 0.4) return "Moderate";
  return "Low";
};

export default function HealthReportPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<HealthReportSelf | null>(
    null
  );
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Get authenticated user data
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();

  // Get health reports for the user
  const {
    data: healthReportsData,
    isLoading: reportsLoading,
    refetch: refetchReports,
  } = useGetHealthReportsOfUserByIdQuery(
    {
      userId: authUser?.cognitoInfo.userId || "",
      userType: "COMMUNITY_USER",
    },
    {
      skip: !authUser?.cognitoInfo.userId,
    }
  );

  // Get all community health reports for statistics
  const { data: allHealthReports, isLoading: allReportsLoading } =
    useGetAllHealthReportsQuery();

  // Extract health reports from data
  const healthReports = useMemo(() => {
    return healthReportsData?.data || [];
  }, [healthReportsData?.data]);

  // Calculate dynamic statistics
  const calculateStats = () => {
    if (!allHealthReports || !Array.isArray(allHealthReports.data)) {
      return {
        communityReports: healthReports?.length || 0,
        activeCases: 0,
        resolvedCases: 0,
        responseTime: "N/A",
        trends: { reports: "+0%", active: "0%", resolved: "+0%", time: "0%" },
      };
    }

    const totalReports = allHealthReports.data.length;
    const activeCases = allHealthReports.data.filter(
      (report: HealthReportSelf) => report.status === "ACTIVE"
    ).length;
    const resolvedCases = allHealthReports.data.filter(
      (report: HealthReportSelf) => report.status === "RESOLVED"
    ).length;

    // Hardcoded response time
    const avgResponseTime = "1.8h";
    const responseTimeTrend = "-12%";

    // Calculate trends (simplified)
    const reportsThisWeek = allHealthReports.data.filter(
      (report: HealthReportSelf) => {
        const created = new Date(report.createdAt);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return created >= weekAgo;
      }
    ).length;

    const reportsTrend =
      reportsThisWeek > 0
        ? `+${Math.round((reportsThisWeek / totalReports) * 100)}%`
        : "+0%";
    const activeTrend = activeCases > resolvedCases ? "+8%" : "-5%";
    const resolvedTrend = resolvedCases > activeCases ? "+15%" : "+3%";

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
  useEffect(() => {
    if (healthReportsData) {
      console.log("Raw health reports response:", healthReportsData);
      console.log("Health reports data array:", healthReportsData?.data);
      console.log("Number of reports:", healthReportsData?.data?.length);
      console.log("Self reports count:", healthReportsData?.selfReports);
      console.log("Others reports count:", healthReportsData?.othersReports);
      console.log("Total reports count:", healthReportsData?.totalReports);
    }
    if (healthReports) {
      console.log("Processed health reports:", healthReports);
      console.log("Number of processed reports:", healthReports.length);
    }
  }, [healthReportsData, healthReports]);

  const handleReportSuccess = () => {
    console.log("Health report submitted successfully!");
    setIsDialogOpen(false); // Close the dialog after successful submission
    // Refetch reports to show the new submission
    refetchReports();
  };

  const handleViewDetails = (report: HealthReportSelf) => {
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
              My Health Reports
            </h1>
            <p className="text-gray-600 mt-1">
              Track your health symptom reports and AI-powered health
              assessments
            </p>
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
            const TrendIcon = TrendingUp;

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
                  <div className={`text-xs flex items-center ${trendColor}`}>
                    <TrendIcon
                      className={`inline w-3 h-3 mr-1 ${trendColor}`}
                    />
                    {allReportsLoading ? (
                      <div className="h-3 w-20 bg-gray-200 rounded animate-pulse"></div>
                    ) : (
                      `${stat.trend} from last period`
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Form - Takes 3 columns */}
          <div className="lg:col-span-3">
            <SymptomReportForm onSubmitSuccess={handleReportSuccess} />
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

        {/* Historical Health Reports Table */}
        <Card className="shadow-lg border-0 mt-8">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Clock className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800">
                    Your Previous Health Reports
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Track your health symptom reports and their status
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
                      Symptoms
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Severity
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4 min-w-[120px]">
                      Duration
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Onset
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Status
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4 min-w-[160px]">
                      Date Submitted
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Age
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Gender
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Disease Predicted
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Severity Predicted
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {healthReports && healthReports.length > 0 ? (
                    healthReports.map((report: HealthReportSelf) => (
                      <TableRow
                        key={report.id}
                        className="hover:bg-gray-50/50 transition-colors"
                      >
                        <TableCell className="px-6 py-4 text-gray-700">
                          <div className="max-w-xs">
                            <div className="flex flex-wrap gap-1">
                              {report.symptoms && report.symptoms.length > 0 ? (
                                <>
                                  {report.symptoms
                                    .slice(0, 2)
                                    .map((symptom: any, idx: any) => (
                                      <Badge
                                        key={idx}
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        {formatEnumValue(symptom)}
                                      </Badge>
                                    ))}
                                  {report.symptoms.length > 2 && (
                                    <Badge
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      +{report.symptoms.length - 2} more
                                    </Badge>
                                  )}
                                </>
                              ) : (
                                <Badge
                                  variant="outline"
                                  className="text-xs text-gray-500"
                                >
                                  No symptoms
                                </Badge>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                report.severity >= 0.8
                                  ? "bg-red-500"
                                  : report.severity >= 0.6
                                  ? "bg-orange-500"
                                  : report.severity >= 0.4
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                              }`}
                            ></div>
                            <span
                              className={`text-sm font-medium ${
                                report.severity >= 0.8
                                  ? "text-red-700"
                                  : report.severity >= 0.6
                                  ? "text-orange-700"
                                  : report.severity >= 0.4
                                  ? "text-yellow-700"
                                  : "text-green-700"
                              }`}
                            >
                              {getSeverityText(report.severity)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-700 min-w-[120px]">
                          <div className="flex items-center gap-1">
                            <Timer className="h-4 w-4 text-gray-400" />
                            {report.symptomsDuration} days
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-700">
                          {formatEnumValue(report.symptomsOnset)}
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
                            {report.status === "ACTIVE" && (
                              <Activity className="w-3 h-3 mr-1" />
                            )}
                            {report.status === "PENDING" && (
                              <AlertTriangle className="w-3 h-3 mr-1" />
                            )}
                            {formatEnumValue(report.status)}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-600 min-w-[160px]">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            {formatDate(report.createdAt)}
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-600">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4 text-gray-400" />
                            {report.age}
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-gray-700">
                          {formatEnumValue(report.gender)}
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Stethoscope className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-blue-700">
                              {formatEnumValue(report.diseasePredicted)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityBadgeColor(
                              report.severity
                            )}`}
                          >
                            {(report.severity * 100).toFixed(0)}%
                          </span>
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
                        colSpan={11}
                        className="px-6 py-8 text-center text-gray-500"
                      >
                        <div className="flex flex-col items-center justify-center">
                          <FileText className="h-12 w-12 text-gray-300 mb-3" />
                          <p className="text-lg font-medium">
                            No health reports found
                          </p>
                          <p className="text-sm">
                            Submit your first health symptom report using the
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
            {healthReports.length > 0 && (
              <div className="flex items-center justify-center px-6 py-4 border-t border-gray-100">
                <p className="text-sm text-gray-600">
                  Total: {healthReports.length} health report{healthReports.length !== 1 ? 's' : ''}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
        {/* Health Report Details Modal */}
        <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <FileText className="h-6 w-6 text-blue-600" />
                Health Report Details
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
                          #HR-{selectedReport.id.toString().padStart(4, "0")}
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
                          {selectedReport.status === "ACTIVE" && (
                            <Activity className="w-3 h-3 mr-1" />
                          )}
                          {selectedReport.status === "PENDING" && (
                            <AlertTriangle className="w-3 h-3 mr-1" />
                          )}
                          {formatEnumValue(selectedReport.status)}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Age</p>
                        <p className="text-sm">{selectedReport.age} years</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">
                          Gender
                        </p>
                        <p className="text-sm">
                          {formatEnumValue(selectedReport.gender)}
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
                    </div>
                  </CardContent>
                </Card>

                {/* Symptoms Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-600" />
                      Symptoms & Severity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">
                          Reported Symptoms
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedReport.symptoms &&
                          selectedReport.symptoms.length > 0 ? (
                            selectedReport.symptoms.map(
                              (symptom: any, idx: any) => (
                                <Badge
                                  key={idx}
                                  variant="secondary"
                                  className="text-sm"
                                >
                                  {formatEnumValue(symptom)}
                                </Badge>
                              )
                            )
                          ) : (
                            <Badge
                              variant="secondary"
                              className="text-sm text-gray-500"
                            >
                              No symptoms reported
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">
                          Symptoms Severity Levels
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedReport.symptomsSeverity &&
                          selectedReport.symptomsSeverity.length > 0 ? (
                            selectedReport.symptomsSeverity.map(
                              (severity: any, idx: any) => (
                                <Badge
                                  key={idx}
                                  variant="outline"
                                  className={`text-sm ${
                                    severity === "HIGH"
                                      ? "border-red-500 text-red-700"
                                      : severity === "MEDIUM"
                                      ? "border-orange-500 text-orange-700"
                                      : "border-green-500 text-green-700"
                                  }`}
                                >
                                  {formatEnumValue(severity)}
                                </Badge>
                              )
                            )
                          ) : (
                            <Badge
                              variant="outline"
                              className="text-sm text-gray-500"
                            >
                              No severity data
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-gray-500">
                            Overall Severity Score
                          </p>
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                selectedReport.severity >= 0.8
                                  ? "bg-red-500"
                                  : selectedReport.severity >= 0.6
                                  ? "bg-orange-500"
                                  : selectedReport.severity >= 0.4
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                              }`}
                            ></div>
                            <span className="text-lg font-semibold">
                              {(selectedReport.severity * 100).toFixed(0)}%
                            </span>
                            <span
                              className={`text-sm font-medium ${
                                selectedReport.severity >= 0.8
                                  ? "text-red-700"
                                  : selectedReport.severity >= 0.6
                                  ? "text-orange-700"
                                  : selectedReport.severity >= 0.4
                                  ? "text-yellow-700"
                                  : "text-green-700"
                              }`}
                            >
                              ({getSeverityText(selectedReport.severity)})
                            </span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-gray-500">
                            Duration
                          </p>
                          <p className="text-sm font-semibold">
                            {selectedReport.symptomsDuration} days
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-gray-500">
                            Onset
                          </p>
                          <p className="text-sm font-semibold">
                            {formatEnumValue(selectedReport.symptomsOnset)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Medical Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Pill className="h-5 w-5 text-blue-600" />
                      Medical Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">
                          Current Medications
                        </p>
                        <p className="text-sm bg-gray-50 p-3 rounded-lg">
                          {selectedReport.currentMedication ||
                            "No current medications reported"}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">
                          Chronic Conditions
                        </p>
                        {selectedReport.cronicConditions &&
                        selectedReport.cronicConditions.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {selectedReport.cronicConditions.map(
                              (condition: any, idx: any) => (
                                <Badge
                                  key={idx}
                                  variant="outline"
                                  className="text-sm"
                                >
                                  {condition}
                                </Badge>
                              )
                            )}
                          </div>
                        ) : (
                          <p className="text-sm bg-gray-50 p-3 rounded-lg text-gray-500">
                            No chronic conditions reported
                          </p>
                        )}
                      </div>

                      {selectedReport.additionalNotes && (
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-500">
                            Additional Notes
                          </p>
                          <p className="text-sm bg-gray-50 p-3 rounded-lg">
                            {selectedReport.additionalNotes}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* AI Predictions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Stethoscope className="h-5 w-5 text-blue-600" />
                      AI Health Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">
                          Predicted Disease
                        </p>
                        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                          <Stethoscope className="h-5 w-5 text-blue-600" />
                          <span className="text-lg font-semibold text-blue-800">
                            {formatEnumValue(selectedReport.diseasePredicted)}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">
                          Prediction Confidence
                        </p>
                        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              getSeverityBadgeColor(
                                selectedReport.severity
                              ).includes("red")
                                ? "bg-red-500"
                                : getSeverityBadgeColor(
                                    selectedReport.severity
                                  ).includes("orange")
                                ? "bg-orange-500"
                                : getSeverityBadgeColor(
                                    selectedReport.severity
                                  ).includes("yellow")
                                ? "bg-yellow-500"
                                : "bg-green-500"
                            }`}
                          ></div>
                          <span className="text-lg font-semibold text-blue-800">
                            {(selectedReport.severity * 100).toFixed(1)}%
                          </span>
                        </div>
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

                {/* Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      Report Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                        <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Report Created</p>
                          <p className="text-xs text-gray-500">
                            {formatDate(selectedReport.createdAt)}
                          </p>
                        </div>
                      </div>
                      {selectedReport.updatedAt !==
                        selectedReport.createdAt && (
                        <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                          <div>
                            <p className="text-sm font-medium">Last Updated</p>
                            <p className="text-xs text-gray-500">
                              {formatDate(selectedReport.updatedAt)}
                            </p>
                          </div>
                        </div>
                      )}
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
