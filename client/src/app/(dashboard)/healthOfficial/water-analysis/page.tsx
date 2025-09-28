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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Droplets,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Search,
  Download,
  Filter,
  MapPin,
  Calendar,
} from "lucide-react";
import {
  useGetAuthUserQuery,
  useGetAllWaterReportsQuery,
  useGetWaterReportsByClusterQuery,
  useGetWaterReportsByUserQuery,
} from "@/state/api";
import { useMemo, useState, useCallback } from "react";
import Loading from "@/components/Loading";
import WaterQualityReportForm from "@/components/WaterQualityReportForm";

export default function WaterAnalysisPage() {
  const { data: authUser, isLoading: isLoadingAuthUser } =
    useGetAuthUserQuery();
  const user = authUser?.userInfo;
  const clusterId = user?.clusterId || null;

  const {
    data: userWaterReportsData,
    error: userWaterReportsError,
    isLoading: isUserWaterReportsLoading,
  } = useGetWaterReportsByUserQuery(authUser?.cognitoInfo.userId || "", {
    skip: !authUser?.cognitoInfo.userId,
  });

  const {
    data: clusterWaterReportsData,
    error: clusterWaterReportsError,
    isLoading: isClusterWaterReportsLoading,
  } = useGetWaterReportsByClusterQuery(
    { clusterId: clusterId! },
    { skip: !clusterId }
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"cluster" | "personal">("cluster");

  // Transform API data to required format with simplified structure
  const transformedReports = useMemo(() => {
    // Choose data source based on viewMode
    const sourceData =
      viewMode === "personal"
        ? userWaterReportsData
        : clusterWaterReportsData?.data;

    if (!sourceData || !Array.isArray(sourceData)) return [];

    return sourceData.map((report: any) => {
      // Get user information based on userType
      let reportedBy = "Unknown User";
      let userLocation = null;

      if (report.communityUser) {
        reportedBy = report.communityUser.name || "Community User";
        userLocation = report.communityUser.location;
      } else if (report.healthOfficial) {
        reportedBy = report.healthOfficial.name || "Health Official";
        userLocation = report.healthOfficial.location;
      } else if (report.volunteer) {
        reportedBy = report.volunteer.name || "Volunteer";
        userLocation = report.volunteer.location;
      }

      // Use cluster location if user location is not available
      const clusterInfo =
        viewMode === "cluster"
          ? clusterWaterReportsData?.cluster
          : report.cluster;
      const city = userLocation?.city || clusterInfo?.city || "N/A";
      const state = userLocation?.state || clusterInfo?.state || "N/A";

      // Try to get constituency from user location or cluster location
      const constituency =
        userLocation?.constituency ||
        clusterInfo?.constituency ||
        clusterInfo?.city ||
        "N/A";

      return {
        id: report.id,
        waterColor: report.waterLooks || "N/A",
        waterSource: report.waterSource || "N/A",
        waterAppearance: report.waterTaste || "N/A",
        constituency,
        city,
        state,
        reportedBy,
        // Include more location details for better display
        fullLocation: {
          constituency,
          city,
          state,
          area: clusterInfo?.name, // Use cluster name as area
          district: city, // District is typically the same as city in this context
          pincode: userLocation?.postalCode, // Now this should work with proper API include
          address: userLocation?.address, // Now this should work with proper API include
          country: userLocation?.country, // Now this should work with proper API include
          clusterName: clusterInfo?.name,
          clusterDescription: clusterInfo?.description,
        },
        qualityPredicted: report.qualityPredicted
          ? report.qualityPredicted > 0.7
            ? "Safe"
            : report.qualityPredicted > 0.4
            ? "Moderate"
            : "Poor"
          : "Pending",
        submittedDate: report.createdAt
          ? new Date(report.createdAt).toLocaleDateString()
          : "N/A",
        // Include all raw data for the modal
        rawData: {
          ...report,
          userLocation,
          clusterInfo,
          reporterDetails: {
            name: reportedBy,
            type: report.userType || "N/A",
            id:
              report.communityUserId ||
              report.healthOfficialId ||
              report.volunteerId ||
              "N/A",
          },
        },
      };
    });
  }, [clusterWaterReportsData, userWaterReportsData, viewMode]);

  // Filter reports based on search and filters
  const filteredReports = useMemo(() => {
    return transformedReports.filter((report: any) => {
      const matchesSearch =
        report.id.toString().includes(searchTerm) ||
        report.constituency.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.reportedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.waterSource.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.waterColor.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSource =
        sourceFilter === "all" || report.waterSource === sourceFilter;

      return matchesSearch && matchesSource;
    });
  }, [transformedReports, searchTerm, sourceFilter]);

  // Calculate statistics
  const analysisStats = useMemo(() => {
    if (transformedReports.length === 0)
      return {
        totalSamples: 0,
        samplesThisWeek: 0,
        pendingSamples: 0,
        completedSamples: 0,
      };

    const pendingReports = transformedReports.filter(
      (r: any) => r.qualityPredicted === "Pending"
    );
    const completedReports = transformedReports.filter(
      (r: any) => r.qualityPredicted !== "Pending"
    );

    // Calculate samples from this week
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const thisWeekReports = transformedReports.filter((r: any) => {
      if (r.submittedDate === "N/A") return false;
      const reportDate = new Date(r.submittedDate);
      return reportDate >= oneWeekAgo;
    });

    return {
      totalSamples: transformedReports.length,
      samplesThisWeek: thisWeekReports.length,
      pendingSamples: pendingReports.length,
      completedSamples: completedReports.length,
    };
  }, [transformedReports]);

  const getParameterStatus = (param: string, value: number) => {
    // Simplified status check for basic parameters
    if (param === "ph") {
      if (value >= 6.5 && value <= 8.5) return "safe";
      if (value < 6.0 || value > 9.0) return "critical";
      return "warning";
    }
    return "unknown";
  };

  const handleViewReport = (report: any) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const formatParameterValue = (value: any, unit?: string) => {
    if (value === null || value === undefined) return "N/A";
    if (typeof value === "number") {
      return `${value.toFixed(2)}${unit ? ` ${unit}` : ""}`;
    }
    return value.toString();
  };

  if (
    isLoadingAuthUser ||
    (viewMode === "cluster" && isClusterWaterReportsLoading) ||
    (viewMode === "personal" && isUserWaterReportsLoading)
  ) {
    return <Loading />;
  }

  const currentError =
    viewMode === "cluster" ? clusterWaterReportsError : userWaterReportsError;

  if (currentError) {
    return (
      <DashboardLayout userType="healthOfficial">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Error Loading Water Reports
            </h3>
            <p className="text-gray-600">
              Unable to load water quality reports. Please try again later.
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout userType="healthOfficial">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Water Quality Analysis
            </h1>
            <p className="text-gray-600 mt-1">
              Comprehensive laboratory analysis and quality assessment of water
              samples
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Analysis
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Droplets className="w-4 h-4 mr-2" />
              New Analysis
            </Button>
          </div>
        </div>

        {/* Analysis Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Reports
              </CardTitle>
              <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {analysisStats.totalSamples.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">From your cluster</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {analysisStats.samplesThisWeek}
              </div>
              <p className="text-xs text-muted-foreground">New reports</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {analysisStats.completedSamples}
              </div>
              <p className="text-xs text-muted-foreground">
                {transformedReports.length > 0
                  ? Math.round(
                      (analysisStats.completedSamples /
                        transformedReports.length) *
                        100
                    )
                  : 0}
                % analyzed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {analysisStats.pendingSamples}
              </div>
              <p className="text-xs text-muted-foreground">Awaiting analysis</p>
            </CardContent>
          </Card>
        </div>

        {/* Water Quality Report Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <WaterQualityReportForm />
          </div>
          <div className="space-y-4">
            {/* Quick Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  Testing Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="font-medium text-blue-800">
                      pH Level (6.5-8.5)
                    </div>
                    <div className="text-blue-600 text-xs">
                      Test immediately after collection
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="font-medium text-green-800">
                      Turbidity (&lt;5 NTU)
                    </div>
                    <div className="text-green-600 text-xs">
                      Clear water should be &lt;1 NTU
                    </div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="font-medium text-orange-800">
                      TDS (&lt;500 mg/L)
                    </div>
                    <div className="text-orange-600 text-xs">
                      Higher values may affect taste
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sample Collection Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Droplets className="w-5 h-5 mr-2 text-blue-600" />
                  Collection Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="text-sm space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Collect from running tap after 2-3 minutes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Use sterile containers for bacterial testing</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Test within 6 hours of collection</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Record exact location coordinates</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Note weather conditions if relevant</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Risk Indicators */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 text-red-600" />
                  Risk Indicators
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                    <span className="font-medium text-red-800">
                      Cloudy/Murky Water
                    </span>
                    <Badge variant="destructive">High Risk</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                    <span className="font-medium text-yellow-800">
                      Unusual Odor
                    </span>
                    <Badge className="bg-yellow-100 text-yellow-800">
                      Caution
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                    <span className="font-medium text-orange-800">
                      Metallic Taste
                    </span>
                    <Badge className="bg-orange-100 text-orange-800">
                      Monitor
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                    <span className="font-medium text-red-800">
                      pH &lt;6.0 or &gt;9.0
                    </span>
                    <Badge variant="destructive">Critical</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
                  Best Practices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="font-medium text-purple-800">
                      Regular Testing
                    </div>
                    <div className="text-purple-600 text-xs">
                      Test water sources weekly for consistency
                    </div>
                  </div>
                  <div className="p-3 bg-indigo-50 rounded-lg">
                    <div className="font-medium text-indigo-800">
                      Document Everything
                    </div>
                    <div className="text-indigo-600 text-xs">
                      Keep detailed records of all observations
                    </div>
                  </div>
                  <div className="p-3 bg-teal-50 rounded-lg">
                    <div className="font-medium text-teal-800">
                      Follow Standards
                    </div>
                    <div className="text-teal-600 text-xs">
                      Adhere to WHO/BIS water quality guidelines
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quality Standards Reference */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  Quality Standards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <div className="border-l-4 border-blue-500 pl-3">
                    <div className="font-medium">WHO Guidelines</div>
                    <div className="text-gray-600 text-xs">
                      World Health Organization standards
                    </div>
                  </div>
                  <div className="border-l-4 border-green-500 pl-3">
                    <div className="font-medium">BIS 10500:2012</div>
                    <div className="text-gray-600 text-xs">
                      Indian Standard for Drinking Water
                    </div>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-3">
                    <div className="font-medium">EPA Standards</div>
                    <div className="text-gray-600 text-xs">
                      Environmental Protection Agency
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Water Analysis Results */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Laboratory Analysis Results</CardTitle>
                <CardDescription>
                  Comprehensive water quality testing results and compliance
                  assessment
                </CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by ID, location, reporter..."
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={sourceFilter} onValueChange={setSourceFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sources</SelectItem>
                    <SelectItem value="TAP_WATER">Tap Water</SelectItem>
                    <SelectItem value="WELL_WATER">Well Water</SelectItem>
                    <SelectItem value="BOREHOLE">Borehole</SelectItem>
                    <SelectItem value="SPRING_WATER">Spring Water</SelectItem>
                    <SelectItem value="RIVER_WATER">River Water</SelectItem>
                    <SelectItem value="LAKE_WATER">Lake Water</SelectItem>
                    <SelectItem value="RAINWATER">Rainwater</SelectItem>
                    <SelectItem value="BOTTLED_WATER">Bottled Water</SelectItem>
                    <SelectItem value="TANKER_WATER">Tanker Water</SelectItem>
                    <SelectItem value="OTHER">Other</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant={viewMode === "personal" ? "default" : "outline"}
                  onClick={() => setViewMode("personal")}
                  className={
                    viewMode === "personal"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : ""
                  }
                >
                  My Reports
                </Button>
                <Button
                  variant={viewMode === "cluster" ? "default" : "outline"}
                  onClick={() => setViewMode("cluster")}
                  className={
                    viewMode === "cluster"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : ""
                  }
                >
                  Cluster Reports
                </Button>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>
                  Showing {filteredReports.length}{" "}
                  {viewMode === "personal" ? "personal" : "cluster"} reports
                </span>
                <span className="text-xs bg-muted px-2 py-1 rounded">
                  {viewMode === "personal"
                    ? "My Reports"
                    : "All Cluster Reports"}
                </span>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Water Color</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Appearance</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Reported By</TableHead>
                    <TableHead>Quality Predicted</TableHead>
                    <TableHead>Submitted Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReports.length > 0 ? (
                    filteredReports.map((report: any) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">
                          #{report.id}
                        </TableCell>
                        <TableCell className="font-medium">
                          {report.waterColor}
                        </TableCell>
                        <TableCell>{report.waterSource}</TableCell>
                        <TableCell>{report.waterAppearance}</TableCell>
                        <TableCell>
                          <div className="max-w-48">
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-gray-400" />
                              <div className="text-sm">
                                <div className="font-medium">
                                  {report.constituency !== "N/A"
                                    ? report.constituency
                                    : report.fullLocation?.area ||
                                      "Cluster Area"}
                                </div>
                                <div className="text-gray-500">
                                  {report.city}, {report.state}
                                </div>
                                {report.fullLocation?.district &&
                                  report.fullLocation.district !==
                                    report.city && (
                                    <div className="text-xs text-gray-400">
                                      {report.fullLocation.district}
                                    </div>
                                  )}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{report.reportedBy}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              report.qualityPredicted === "Safe"
                                ? "default"
                                : report.qualityPredicted === "Pending"
                                ? "secondary"
                                : "destructive"
                            }
                            className={
                              report.qualityPredicted === "Safe"
                                ? "bg-green-100 text-green-800"
                                : report.qualityPredicted === "Pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : report.qualityPredicted === "Moderate"
                                ? "bg-orange-100 text-orange-800"
                                : "bg-red-100 text-red-800"
                            }
                          >
                            {report.qualityPredicted}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">
                              {report.submittedDate}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewReport(report)}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={9}
                        className="text-center py-8 text-gray-500"
                      >
                        {transformedReports.length === 0
                          ? "No water quality reports found in your cluster."
                          : "No reports match your current filters."}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Report Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                Water Quality Report Details - #{selectedReport?.id}
              </DialogTitle>
              <DialogDescription>
                Comprehensive analysis and testing results
              </DialogDescription>
            </DialogHeader>

            {selectedReport && (
              <div className="space-y-6 mt-4">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Report Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="font-medium">Report ID:</span>
                        <span>#{selectedReport.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Submitted Date:</span>
                        <span>{selectedReport.submittedDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Device ID:</span>
                        <span>{selectedReport.rawData?.deviceId || "N/A"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Status:</span>
                        <Badge variant="outline">
                          {selectedReport.rawData?.status || "ACTIVE"}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Cluster ID:</span>
                        <span>
                          {selectedReport.rawData?.clusterId || "N/A"}
                        </span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Reporter Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="font-medium">Name:</span>
                        <span>{selectedReport.reportedBy}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">User Type:</span>
                        <Badge variant="secondary">
                          {selectedReport.rawData?.reporterDetails?.type?.replace(
                            "_",
                            " "
                          )}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">User ID:</span>
                        <span className="text-sm font-mono">
                          {selectedReport.rawData?.reporterDetails?.id?.substring(
                            0,
                            8
                          )}
                          ...
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Location Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Location Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <span className="font-medium text-sm">
                          Primary Location
                        </span>
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Constituency:</strong>{" "}
                            {selectedReport.constituency}
                          </div>
                          <div>
                            <strong>City:</strong> {selectedReport.city}
                          </div>
                          <div>
                            <strong>State:</strong> {selectedReport.state}
                          </div>
                          {selectedReport.fullLocation?.district && (
                            <div>
                              <strong>District:</strong>{" "}
                              {selectedReport.fullLocation.district}
                            </div>
                          )}
                          {selectedReport.fullLocation?.pincode && (
                            <div>
                              <strong>Pincode:</strong>{" "}
                              {selectedReport.fullLocation.pincode}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="font-medium text-sm">
                          Detailed Address
                        </span>
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Address:</strong>{" "}
                            {selectedReport.fullLocation?.address || "N/A"}
                          </div>
                          <div>
                            <strong>Area/Cluster:</strong>{" "}
                            {selectedReport.fullLocation?.area ||
                              selectedReport.fullLocation?.clusterName ||
                              "N/A"}
                          </div>
                          <div>
                            <strong>Postal Code:</strong>{" "}
                            {selectedReport.fullLocation?.pincode || "N/A"}
                          </div>
                          {selectedReport.fullLocation?.clusterDescription && (
                            <div>
                              <strong>Cluster Description:</strong>{" "}
                              <span className="text-xs text-gray-500">
                                {selectedReport.fullLocation.clusterDescription}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="font-medium text-sm">
                          Administrative
                        </span>
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Cluster:</strong>{" "}
                            {selectedReport.rawData?.clusterInfo?.name || "N/A"}
                          </div>
                          <div>
                            <strong>Country:</strong>{" "}
                            {selectedReport.rawData?.userLocation?.country ||
                              "India"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Water Characteristics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Water Characteristics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">Water Color:</span>
                          <Badge variant="outline">
                            {selectedReport.waterColor}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Water Source:</span>
                          <Badge variant="outline">
                            {selectedReport.waterSource}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Water Taste:</span>
                          <Badge variant="outline">
                            {selectedReport.waterAppearance}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">
                            Quality Predicted:
                          </span>
                          <Badge
                            className={
                              selectedReport.qualityPredicted === "Safe"
                                ? "bg-green-100 text-green-800"
                                : selectedReport.qualityPredicted === "Moderate"
                                ? "bg-orange-100 text-orange-800"
                                : selectedReport.qualityPredicted === "Poor"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {selectedReport.qualityPredicted}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Quality Score:</span>
                          <span>
                            {formatParameterValue(
                              selectedReport.rawData?.qualityPredicted
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Chemical Parameters */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Chemical Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          pH Level
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.phLevel
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Range: 6.5 - 8.5
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          Turbidity
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.turbidity,
                            "NTU"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">Max: 5 NTU</div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          TDS
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.tds,
                            "mg/L"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Max: 500 mg/L
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          Hardness
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.hardness,
                            "mg/L"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Max: 300 mg/L
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          Chloramines
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.chloramines,
                            "mg/L"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">Max: 4 mg/L</div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          Sulfates
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.sulfates,
                            "mg/L"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Max: 250 mg/L
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          Conductivity
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.conductivity,
                            "μS/cm"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Electrical conductivity
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          Organic Carbon
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.organicCarbon,
                            "mg/L"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Total organic carbon
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="text-sm font-medium text-gray-600">
                          Trihalomethanes
                        </div>
                        <div className="text-lg font-bold">
                          {formatParameterValue(
                            selectedReport.rawData?.trihalomethanes,
                            "μg/L"
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Max: 100 μg/L
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <div className="flex justify-end space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Close
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
