"use client";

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
import { Input } from "@/components/ui/input";
import {
  Heart,
  TrendingUp,
  AlertTriangle,
  Users,
  MapPin,
  Calendar,
  Search,
  Filter,
  Download,
  FileText,
  Eye,
  Activity,
  Clock,
  Droplets,
} from "lucide-react";
import {
  useGetAuthUserQuery,
  useGetHealthOfficialByIdQuery,
  useGetAllHealthReportsQuery,
  useGetHealthReportsByClusterQuery,
  useGetAllWaterReportsQuery,
  useGetWaterReportsByClusterQuery,
} from "@/state/api";

export default function HealthReportsPage() {
  const { data: authUser, isLoading: authUserLoading } = useGetAuthUserQuery();

  // Get health official details
  const { data: healthOfficial, isLoading: healthOfficialLoading } =
    useGetHealthOfficialByIdQuery(authUser?.cognitoInfo.userId || "", {
      skip: !authUser?.cognitoInfo.userId,
    });

  // Get all health reports
  const { data: allHealthReports, isLoading: allHealthReportsLoading } =
    useGetAllHealthReportsQuery();

  // Get cluster-specific health reports
  const { data: clusterHealthReports, isLoading: clusterHealthReportsLoading } =
    useGetHealthReportsByClusterQuery(
      {
        clusterId: healthOfficial?.clusterId || 0,
      },
      {
        skip: !healthOfficial?.clusterId,
      }
    );

  // Get all water quality reports
  const { data: allWaterReports, isLoading: allWaterReportsLoading } =
    useGetAllWaterReportsQuery();

  // Get cluster-specific water reports
  const { data: clusterWaterReports, isLoading: clusterWaterReportsLoading } =
    useGetWaterReportsByClusterQuery(
      {
        clusterId: healthOfficial?.clusterId || 0,
      },
      {
        skip: !healthOfficial?.clusterId,
      }
    );

  // Calculate dynamic statistics from real data
  const calculateStats = () => {
    if (!allHealthReports?.data && !clusterHealthReports?.data) {
      return {
        totalReports: 0,
        newReports: 0,
        criticalCases: 0,
        underTreatment: 0,
        recovered: 0,
        pendingFollowUp: 0,
        waterRelatedCases: 0,
      };
    }

    const reports = clusterHealthReports?.data || allHealthReports?.data || [];
    const waterReports = clusterWaterReports?.data || allWaterReports || [];
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // Calculate statistics
    const newReports = reports.filter((report: any) => {
      const reportDate = new Date(report.createdAt);
      return reportDate >= yesterday;
    }).length;

    const criticalCases = reports.filter((report: any) => {
      return report.severity >= 4; // Assuming severity is numeric (1-5)
    }).length;

    const underTreatment = reports.filter((report: any) => {
      return report.status === "active" || report.status === "ACTIVE";
    }).length;

    const recovered = reports.filter((report: any) => {
      return report.status === "obsolete" || report.status === "OBSOLETE";
    }).length;

    const waterRelatedCases = waterReports.length; // Actual water quality reports count

    return {
      totalReports: reports.length,
      newReports,
      criticalCases,
      underTreatment,
      recovered,
      pendingFollowUp: Math.max(0, reports.length - recovered), // Estimate
      waterRelatedCases,
    };
  };

  const reportStats = calculateStats();

  // Helper function to get severity styling
  const getSeverityBadge = (severity: number) => {
    if (severity >= 4) {
      return {
        variant: "destructive" as const,
        className: "bg-red-100 text-red-800",
        label: "Severe",
      };
    } else if (severity >= 2.5) {
      return {
        variant: "secondary" as const,
        className: "bg-yellow-100 text-yellow-800",
        label: "Moderate",
      };
    } else {
      return {
        variant: "outline" as const,
        className: "bg-green-100 text-green-800",
        label: "Mild",
      };
    }
  };

  // Helper function to get status styling
  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active":
        return {
          variant: "destructive" as const,
          className: "bg-red-100 text-red-800",
          label: "Active",
        };
      case "obsolete":
        return {
          variant: "default" as const,
          className: "bg-green-100 text-green-800",
          label: "Resolved",
        };
      default:
        return {
          variant: "secondary" as const,
          className: "bg-yellow-100 text-yellow-800",
          label: status || "Unknown",
        };
    }
  };

  // Helper function to format disease name
  const formatDisease = (disease: string) => {
    return disease
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  // Get the data to display (prioritize cluster reports if available)
  const displayReports =
    clusterHealthReports?.data || allHealthReports?.data || [];
  const reportsLoading = allHealthReportsLoading || clusterHealthReportsLoading;
  return (
    <DashboardLayout
      userType="healthOfficial"
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Health Reports Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor and analyze water-related health incidents and patient
              reports
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <FileText className="w-4 h-4 mr-2" />
              New Report
            </Button>
          </div>
        </div>

        {/* Health Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Reports
              </CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {reportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold">
                    {reportStats.totalReports.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    All submissions
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Reports</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              {reportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-blue-600">
                    {reportStats.newReports}
                  </div>
                  <p className="text-xs text-muted-foreground">Last 24 hours</p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Critical Cases
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              {reportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-red-600">
                    {reportStats.criticalCases}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Immediate attention
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Under Treatment
              </CardTitle>
              <Heart className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              {reportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-orange-600">
                    {reportStats.underTreatment}
                  </div>
                  <p className="text-xs text-muted-foreground">Active cases</p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recovered</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              {reportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-green-600">
                    {reportStats.recovered.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {reportStats.totalReports > 0
                      ? `${Math.round(
                          (reportStats.recovered / reportStats.totalReports) *
                            100
                        )}% recovery rate`
                      : "No data"}
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Follow-up</CardTitle>
              <Calendar className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              {reportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-purple-600">
                    {reportStats.pendingFollowUp}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Pending visits
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Water Reports
              </CardTitle>
              <Droplets className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              {reportsLoading ||
              clusterWaterReportsLoading ||
              allWaterReportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-blue-600">
                    {reportStats.waterRelatedCases}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Quality monitoring reports
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Health Reports Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Patient Health Reports</CardTitle>
                <CardDescription>
                  Detailed water-related health incident reports and patient
                  management
                </CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search reports..."
                    className="pl-10 w-64"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All Reports</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="treatment">Treatment</TabsTrigger>
                <TabsTrigger value="water-related">Water Cases</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                {reportsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-16 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : displayReports.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Report ID</TableHead>
                        <TableHead>Patient Info</TableHead>
                        <TableHead>Disease</TableHead>
                        <TableHead>Symptoms</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Reporter</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayReports.map((report: any) => {
                        const severityBadge = getSeverityBadge(
                          report.severity || 0
                        );
                        const statusBadge = getStatusBadge(report.status);
                        const reportDate = new Date(
                          report.createdAt
                        ).toLocaleDateString();

                        return (
                          <TableRow key={report.id}>
                            <TableCell className="font-medium">
                              #{report.id}
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium text-sm">
                                  {report.reportType === "self"
                                    ? "Self Report"
                                    : report.patientName || "Patient"}
                                </div>
                                <div className="text-xs text-gray-500">
                                  Age:{" "}
                                  {report.age || report.patientAge || "N/A"}
                                </div>
                                <div className="text-xs text-gray-500">
                                  Gender:{" "}
                                  {report.gender ||
                                    report.patientGender ||
                                    "N/A"}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {reportDate}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="max-w-32">
                                <div className="font-medium text-sm">
                                  {formatDisease(report.diseasePredicted)}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="max-w-32">
                                <div className="text-xs text-gray-500">
                                  {Array.isArray(report.symptoms)
                                    ? report.symptoms.slice(0, 3).join(", ")
                                    : "No symptoms listed"}
                                  {Array.isArray(report.symptoms) &&
                                    report.symptoms.length > 3 &&
                                    ` +${report.symptoms.length - 3} more`}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={severityBadge.variant}
                                className={severityBadge.className}
                              >
                                {severityBadge.label}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={statusBadge.variant}
                                className={statusBadge.className}
                              >
                                {statusBadge.label}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-3 h-3 text-gray-400" />
                                <span className="text-xs">
                                  {report.user?.location?.city ||
                                    report.patientLocation?.city ||
                                    "Unknown"}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">
                              {report.user?.name ||
                                report.reporter?.name ||
                                "System"}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="outline" size="sm">
                                  <Eye className="w-3 h-3 mr-1" />
                                  View
                                </Button>
                                <Button variant="outline" size="sm">
                                  Edit
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-gray-400 mb-2">
                      <FileText className="w-12 h-12 mx-auto" />
                    </div>
                    <p className="text-gray-600 font-medium">
                      No health reports found
                    </p>
                    <p className="text-gray-500 text-sm">
                      Reports will appear here once they are submitted
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="critical" className="mt-6">
                {reportsLoading ? (
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-32 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {displayReports
                      .filter((report: any) => report.severity >= 4)
                      .map((report: any) => {
                        const reportDate = new Date(
                          report.createdAt
                        ).toLocaleDateString();

                        return (
                          <Card
                            key={report.id}
                            className="border-red-200 bg-red-50"
                          >
                            <CardContent className="pt-6">
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-2">
                                    <AlertTriangle className="w-5 h-5 text-red-600" />
                                    <h3 className="text-lg font-semibold text-red-900">
                                      {formatDisease(report.diseasePredicted)}
                                    </h3>
                                    <Badge variant="destructive">
                                      CRITICAL
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <p>
                                        <strong>Patient:</strong>{" "}
                                        {report.reportType === "self"
                                          ? "Self Report"
                                          : report.patientName || "Patient"}
                                        (Age:{" "}
                                        {report.age ||
                                          report.patientAge ||
                                          "N/A"}
                                        ,
                                        {report.gender ||
                                          report.patientGender ||
                                          "N/A"}
                                        )
                                      </p>
                                      <p>
                                        <strong>Location:</strong>{" "}
                                        {report.user?.location?.city ||
                                          report.patientLocation?.city ||
                                          "Unknown"}
                                      </p>
                                      <p>
                                        <strong>Report Date:</strong>{" "}
                                        {reportDate}
                                      </p>
                                    </div>
                                    <div>
                                      <p>
                                        <strong>Status:</strong>{" "}
                                        {report.status?.toUpperCase() ||
                                          "ACTIVE"}
                                      </p>
                                      <p>
                                        <strong>Severity:</strong>{" "}
                                        {report.severity}/5
                                      </p>
                                      <p>
                                        <strong>Symptoms:</strong>{" "}
                                        {Array.isArray(report.symptoms)
                                          ? report.symptoms
                                              .slice(0, 2)
                                              .join(", ")
                                          : "Not specified"}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                <Button variant="destructive">
                                  <Activity className="w-4 h-4 mr-2" />
                                  Immediate Action
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}

                    {displayReports.filter(
                      (report: any) => report.severity >= 4
                    ).length === 0 && (
                      <div className="text-center py-8">
                        <div className="text-gray-400 mb-2">
                          <AlertTriangle className="w-12 h-12 mx-auto" />
                        </div>
                        <p className="text-gray-600 font-medium">
                          No critical cases
                        </p>
                        <p className="text-gray-500 text-sm">
                          All cases are under control
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="water-related" className="mt-6">
                {clusterWaterReportsLoading || allWaterReportsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-16 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Water Quality Reports Statistics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                      <Card className="bg-blue-50 border-blue-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-medium text-blue-900">
                            Total Water Reports
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold text-blue-700">
                            {
                              (
                                clusterWaterReports?.data ||
                                allWaterReports ||
                                []
                              ).length
                            }
                          </div>
                          <p className="text-xs text-blue-600">
                            {healthOfficial?.clusterId
                              ? "In your cluster"
                              : "All locations"}
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-green-50 border-green-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-medium text-green-900">
                            Safe Water Sources
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold text-green-700">
                            {
                              (
                                clusterWaterReports?.data ||
                                allWaterReports ||
                                []
                              ).filter(
                                (report: any) => report.qualityPredicted >= 0.7
                              ).length
                            }
                          </div>
                          <p className="text-xs text-green-600">
                            Quality score ≥ 70%
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-yellow-50 border-yellow-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-medium text-yellow-900">
                            Moderate Quality
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold text-yellow-700">
                            {
                              (
                                clusterWaterReports?.data ||
                                allWaterReports ||
                                []
                              ).filter(
                                (report: any) =>
                                  report.qualityPredicted >= 0.5 &&
                                  report.qualityPredicted < 0.7
                              ).length
                            }
                          </div>
                          <p className="text-xs text-yellow-600">
                            Needs monitoring
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-red-50 border-red-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-medium text-red-900">
                            Poor Quality
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold text-red-700">
                            {
                              (
                                clusterWaterReports?.data ||
                                allWaterReports ||
                                []
                              ).filter(
                                (report: any) => report.qualityPredicted < 0.5
                              ).length
                            }
                          </div>
                          <p className="text-xs text-red-600">
                            Requires immediate action
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Water Quality Reports Table */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Droplets className="w-5 h-5 text-blue-600" />
                          Water Quality Reports
                        </CardTitle>
                        <CardDescription>
                          {healthOfficial?.clusterId
                            ? `Water quality reports from your assigned cluster`
                            : `All water quality reports in the system`}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {(clusterWaterReports?.data || allWaterReports || [])
                          .length > 0 ? (
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Report ID</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Quality Score</TableHead>
                                <TableHead>pH Level</TableHead>
                                <TableHead>TDS</TableHead>
                                <TableHead>Water Source</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Reported By</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {(
                                clusterWaterReports?.data ||
                                allWaterReports ||
                                []
                              ).map((report: any) => {
                                const qualityScore = (
                                  report.qualityPredicted * 100
                                ).toFixed(1);
                                const getQualityStatus = (score: number) => {
                                  if (score >= 0.7)
                                    return {
                                      status: "Safe",
                                      color: "bg-green-100 text-green-800",
                                    };
                                  if (score >= 0.5)
                                    return {
                                      status: "Moderate",
                                      color: "bg-yellow-100 text-yellow-800",
                                    };
                                  return {
                                    status: "Poor",
                                    color: "bg-red-100 text-red-800",
                                  };
                                };
                                const qualityInfo = getQualityStatus(
                                  report.qualityPredicted
                                );
                                const reportDate = new Date(
                                  report.createdAt
                                ).toLocaleDateString();

                                const getReporterName = (report: any) => {
                                  if (report.communityUser)
                                    return report.communityUser.name;
                                  if (report.healthOfficial)
                                    return report.healthOfficial.name;
                                  if (report.volunteer)
                                    return report.volunteer.name;
                                  return "Unknown";
                                };

                                return (
                                  <TableRow key={report.id}>
                                    <TableCell className="font-medium">
                                      WR{report.id.toString().padStart(3, "0")}
                                    </TableCell>
                                    <TableCell>
                                      <div className="max-w-48">
                                        <div className="font-medium text-sm">
                                          {report.cluster?.name ||
                                            "Unknown Cluster"}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                          {report.cluster?.city},{" "}
                                          {report.cluster?.state}
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <div className="text-sm font-medium">
                                        {qualityScore}%
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <span
                                        className={`font-medium ${
                                          report.phLevel >= 6.5 &&
                                          report.phLevel <= 8.5
                                            ? "text-green-600"
                                            : "text-red-600"
                                        }`}
                                      >
                                        {report.phLevel.toFixed(1)}
                                      </span>
                                    </TableCell>
                                    <TableCell>
                                      <span
                                        className={`font-medium ${
                                          report.tds <= 500
                                            ? "text-green-600"
                                            : "text-red-600"
                                        }`}
                                      >
                                        {report.tds} ppm
                                      </span>
                                    </TableCell>
                                    <TableCell>
                                      <Badge
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        {report.waterSource
                                          .replace("_", " ")
                                          .toLowerCase()}
                                      </Badge>
                                    </TableCell>
                                    <TableCell>
                                      <Badge className={qualityInfo.color}>
                                        {qualityInfo.status}
                                      </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm">
                                      {getReporterName(report)}
                                    </TableCell>
                                    <TableCell className="text-sm">
                                      {reportDate}
                                    </TableCell>
                                    <TableCell>
                                      <div className="flex space-x-2">
                                        <Button variant="outline" size="sm">
                                          <Eye className="w-3 h-3 mr-1" />
                                          View
                                        </Button>
                                      </div>
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        ) : (
                          <div className="text-center py-8">
                            <div className="text-gray-400 mb-2">
                              <Droplets className="w-12 h-12 mx-auto" />
                            </div>
                            <p className="text-gray-600 font-medium">
                              No water quality reports found
                            </p>
                            <p className="text-gray-500 text-sm">
                              {healthOfficial?.clusterId
                                ? "No reports have been submitted for your cluster yet"
                                : "No water quality reports available in the system"}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="treatment" className="mt-6">
                {reportsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-32 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {displayReports
                      .filter(
                        (report: any) =>
                          report.status === "active" ||
                          report.status === "ACTIVE"
                      )
                      .map((report: any) => {
                        const reportDate = new Date(
                          report.createdAt
                        ).toLocaleDateString();

                        return (
                          <Card key={report.id} className="border-orange-200">
                            <CardContent className="pt-6">
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-2">
                                    <Heart className="w-5 h-5 text-orange-600" />
                                    <h3 className="text-lg font-medium">
                                      {formatDisease(report.diseasePredicted)}
                                    </h3>
                                    <Badge
                                      variant="secondary"
                                      className="bg-orange-100 text-orange-800"
                                    >
                                      UNDER TREATMENT
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div>
                                      <p>
                                        <strong>Patient:</strong>{" "}
                                        {report.reportType === "self"
                                          ? "Self Report"
                                          : report.patientName || "Patient"}
                                      </p>
                                      <p>
                                        <strong>Age/Gender:</strong>{" "}
                                        {report.age ||
                                          report.patientAge ||
                                          "N/A"}{" "}
                                        •{" "}
                                        {report.gender ||
                                          report.patientGender ||
                                          "N/A"}
                                      </p>
                                      <p>
                                        <strong>Location:</strong>{" "}
                                        {report.user?.location?.city ||
                                          report.patientLocation?.city ||
                                          "Unknown"}
                                      </p>
                                    </div>
                                    <div>
                                      <p>
                                        <strong>Severity:</strong>{" "}
                                        {report.severity}/5
                                      </p>
                                      <p>
                                        <strong>Symptoms:</strong>{" "}
                                        {Array.isArray(report.symptoms)
                                          ? report.symptoms
                                              .slice(0, 3)
                                              .join(", ")
                                          : "Not specified"}
                                      </p>
                                      <p>
                                        <strong>Reporter:</strong>{" "}
                                        {report.user?.name ||
                                          report.reporter?.name ||
                                          "System"}
                                      </p>
                                    </div>
                                    <div>
                                      <p>
                                        <strong>Report Date:</strong>{" "}
                                        {reportDate}
                                      </p>
                                      <p>
                                        <strong>Status:</strong>{" "}
                                        {report.status?.toUpperCase() ||
                                          "ACTIVE"}
                                      </p>
                                      <p>
                                        <strong>Updated:</strong>{" "}
                                        {new Date(
                                          report.updatedAt
                                        ).toLocaleDateString()}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-col space-y-2">
                                  <Button variant="default" size="sm">
                                    <Activity className="w-4 h-4 mr-2" />
                                    Update Status
                                  </Button>
                                  <Button variant="outline" size="sm">
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Details
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}

                    {displayReports.filter(
                      (report: any) =>
                        report.status === "active" || report.status === "ACTIVE"
                    ).length === 0 && (
                      <div className="text-center py-8">
                        <div className="text-gray-400 mb-2">
                          <Heart className="w-12 h-12 mx-auto" />
                        </div>
                        <p className="text-gray-600 font-medium">
                          No active treatments
                        </p>
                        <p className="text-gray-500 text-sm">
                          All cases have been resolved or are awaiting
                          assessment
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
