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
  Heart,
  Activity,
  Users,
  AlertTriangle,
  BarChart3,
  Calendar,
  Stethoscope,
  Shield,
  TrendingUp,
  TrendingDown,
  FileText,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  Droplets,
  Plus,
  Download,
  Phone,
} from "lucide-react";
import {
  useGetAuthUserQuery,
  useGetHealthOfficialByIdQuery,
  useGetTotalCasesByClusterIdQuery,
  useGetTasksByHealthOfficialIdQuery,
  useGetHealthReportsByClusterQuery,
  useGetActiveAlertsQuery,
  useGetAlertByClusterIdQuery,
  useGetAllWaterReportsQuery,
} from "@/state/api";

export default function HealthOfficialDashboard() {
  const { data: authUser, isLoading } = useGetAuthUserQuery();

  // Get health official details
  const { data: healthOfficial, isLoading: healthOfficialLoading } =
    useGetHealthOfficialByIdQuery(authUser?.cognitoInfo.userId || "", {
      skip: !authUser?.cognitoInfo.userId,
    });

  // Get disease data for the health official's cluster
  const { data: clusterCases, isLoading: clusterCasesLoading } =
    useGetTotalCasesByClusterIdQuery(healthOfficial?.clusterId || 0, {
      skip: !healthOfficial?.clusterId,
    });

  // Get active tasks for the health official
  const { data: activeTasks, isLoading: activeTasksLoading } =
    useGetTasksByHealthOfficialIdQuery(
      {
        cognitoId: authUser?.cognitoInfo.userId || "",
        status: "active",
      },
      {
        skip: !authUser?.cognitoInfo.userId,
      }
    );

  // Get all tasks for calculating metrics
  const { data: allTasks, isLoading: allTasksLoading } =
    useGetTasksByHealthOfficialIdQuery(
      {
        cognitoId: authUser?.cognitoInfo.userId || "",
      },
      {
        skip: !authUser?.cognitoInfo.userId,
      }
    );

  // Get health reports for the cluster
  const { data: clusterHealthReports, isLoading: clusterHealthReportsLoading } =
    useGetHealthReportsByClusterQuery(
      {
        clusterId: healthOfficial?.clusterId || 0,
      },
      {
        skip: !healthOfficial?.clusterId,
      }
    );

  // Get active alerts
  const { data: activeAlerts, isLoading: activeAlertsLoading } =
    useGetActiveAlertsQuery();

  // Get cluster-specific alerts
  const { data: clusterAlerts, isLoading: clusterAlertsLoading } =
    useGetAlertByClusterIdQuery(healthOfficial?.clusterId || 0, {
      skip: !healthOfficial?.clusterId,
    });

  // Get water quality reports
  const { data: waterReports, isLoading: waterReportsLoading } =
    useGetAllWaterReportsQuery();

  // Calculate dynamic metrics
  const totalActiveCases = clusterCases?.totalCases || 0;
  const recoveryRate =
    clusterHealthReports?.statistics?.totalReports &&
    clusterHealthReports.statistics.totalReports > 0
      ? Math.round(
          ((clusterHealthReports.statistics.totalReports - totalActiveCases) /
            clusterHealthReports.statistics.totalReports) *
            100
        )
      : 0;
  const totalInterventions = allTasks?.summary?.total || 0;
  const activeInterventions = allTasks?.summary?.active || 0;
  const riskAreas = Object.keys(clusterCases?.diseaseBreakdown || {}).length;

  // Helper function to get disease styling
  const getDiseaseStyle = (disease: string) => {
    const diseaseStyles: Record<
      string,
      {
        bg: string;
        border: string;
        text: string;
        accent: string;
        description: string;
      }
    > = {
      CHOLERA: {
        bg: "bg-red-50",
        border: "border-red-200",
        text: "text-red-900",
        accent: "text-red-600",
        description: "Waterborne disease outbreak",
      },
      DIARRHEA: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        text: "text-orange-900",
        accent: "text-orange-600",
        description: "Acute GASTROENTERITIS",
      },
      TYPHOID: {
        bg: "bg-yellow-50",
        border: "border-yellow-200",
        text: "text-yellow-900",
        accent: "text-yellow-600",
        description: "Bacterial infection",
      },
      HEPATITIS_A: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        text: "text-blue-900",
        accent: "text-blue-600",
        description: "Viral liver infection",
      },
      HEPATITIS_E: {
        bg: "bg-purple-50",
        border: "border-purple-200",
        text: "text-purple-900",
        accent: "text-purple-600",
        description: "Severe intestinal infection",
      },
      GASTROENTERITIS: {
        bg: "bg-green-50",
        border: "border-green-200",
        text: "text-green-900",
        accent: "text-green-600",
        description: "Stomach and intestinal inflammation",
      },
    };

    return (
      diseaseStyles[disease] || {
        bg: "bg-gray-50",
        border: "border-gray-200",
        text: "text-gray-900",
        accent: "text-gray-600",
        description: "Other condition",
      }
    );
  };

  return (
    <DashboardLayout
      userType="healthOfficial"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Health Official Dashboard
            </h1>
            <p className="mt-2 text-gray-600">
              Manage resources, track interventions, and monitor public health
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-2">
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              New Intervention
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Health Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Cases
              </CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {clusterCasesLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-red-600">
                    {totalActiveCases}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-red-600 flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      In your cluster
                    </span>
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Recovery Rate
              </CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {clusterHealthReportsLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-green-600">
                    {recoveryRate}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600 flex items-center">
                      {recoveryRate > 75 ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      Estimated rate
                    </span>
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Interventions
              </CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {allTasksLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-blue-600">
                    {totalInterventions}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-blue-600 flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {activeInterventions} active programs
                    </span>
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Risk Areas</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {clusterCasesLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ) : (
                <>
                  <div className="text-2xl font-bold text-orange-600">
                    {riskAreas}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-red-600 flex items-center">
                      {riskAreas > 3 ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      Disease types detected
                    </span>
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Resource Management and Disease Tracking */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Resource Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="w-5 h-5 mr-2 text-blue-500" />
                Resource Management
              </CardTitle>
              <CardDescription>
                Track and allocate medical resources efficiently
              </CardDescription>
            </CardHeader>
            <CardContent>
              {healthOfficialLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : healthOfficial ? (
                <div className="space-y-4">
                  {/* Hospital Information */}
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-blue-900">
                        Hospital Information
                      </h4>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-700"
                      >
                        Medical Facility
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-900">
                          {healthOfficial.hospitalName ||
                            "Hospital Name Not Available"}
                        </span>
                      </div>
                      <div className="text-sm text-blue-700">
                        {healthOfficial.hospitalLocation?.address && (
                          <span>{healthOfficial.hospitalLocation.address}</span>
                        )}
                        {healthOfficial.hospitalLocation?.city &&
                          healthOfficial.hospitalLocation?.state && (
                            <span className="block">
                              {healthOfficial.hospitalLocation.city},{" "}
                              {healthOfficial.hospitalLocation.state}
                            </span>
                          )}
                      </div>
                    </div>
                  </div>

                  {/* Medical Resources & Capacity */}
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-green-900">
                        Medical Resources & Capacity
                      </h4>
                      <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-700"
                      >
                        Available
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-center justify-between p-3 bg-white rounded border">
                        <div className="flex items-center space-x-3">
                          <Users className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium text-green-900">
                              Beds Available
                            </p>
                            <p className="text-sm text-green-700">
                              {healthOfficial.bedsAvailable !== null
                                ? healthOfficial.bedsAvailable
                                : "Not specified"}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-white rounded border">
                        <div className="flex items-center space-x-3">
                          <Stethoscope className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium text-green-900">
                              Doctors Available
                            </p>
                            <p className="text-sm text-green-700">
                              {healthOfficial.doctorsAvailable !== null
                                ? healthOfficial.doctorsAvailable
                                : "Not specified"}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-white rounded border">
                        <div className="flex items-center space-x-3">
                          <AlertTriangle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium text-green-900">
                              Emergency Wards
                            </p>
                            <p className="text-sm text-green-700">
                              {healthOfficial.emergencyWardsAvailable !== null
                                ? healthOfficial.emergencyWardsAvailable
                                : "Not specified"}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-white rounded border">
                        <div className="flex items-center space-x-3">
                          <Phone className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium text-green-900">
                              Emergency Contact
                            </p>
                            <p className="text-sm text-green-700">
                              {healthOfficial.emergencyContact ||
                                "Not specified"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Medical Specializations */}
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-purple-900">
                        Medical Specializations
                      </h4>
                      <Badge
                        variant="secondary"
                        className="bg-purple-100 text-purple-700"
                      >
                        {healthOfficial.specialization?.length || 0} Specialties
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {healthOfficial.specialization &&
                      healthOfficial.specialization.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {healthOfficial.specialization.map(
                            (spec: any, index: any) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="bg-white border-purple-300 text-purple-700"
                              >
                                {spec
                                  .replace(/_/g, " ")
                                  .replace(/\b\w/g, (char: any) =>
                                    char.toUpperCase()
                                  )}
                              </Badge>
                            )
                          )}
                        </div>
                      ) : (
                        <p className="text-sm text-purple-600">
                          No specializations listed
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No hospital information available</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Disease Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-red-500" />
                Disease Tracking & Trends
              </CardTitle>
              <CardDescription>
                Monitor disease patterns and outbreaks
              </CardDescription>
            </CardHeader>
            <CardContent>
              {clusterCasesLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
                </div>
              ) : clusterCases?.diseaseBreakdown ? (
                <div className="space-y-4">
                  {Object.entries(clusterCases.diseaseBreakdown).map(
                    ([disease, countData]) => {
                      const style = getDiseaseStyle(disease);
                      const diseaseDisplayName = disease
                        .replace(/_/g, " ")
                        .toLowerCase()
                        .replace(/\b\w/g, (char: string) => char.toUpperCase());

                      // Handle both number and object formats
                      const totalCount =
                        typeof countData === "number"
                          ? countData
                          : (countData as any)?.total || 0;

                      const severityBreakdown =
                        typeof countData === "object" && countData !== null
                          ? (countData as any)
                          : null;

                      return (
                        <div
                          key={disease}
                          className={`p-3 ${style.bg} rounded-lg border ${style.border}`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className={`font-medium ${style.text}`}>
                                {diseaseDisplayName}
                              </p>
                              <p className={`text-sm ${style.accent}`}>
                                {style.description}
                              </p>
                              {severityBreakdown && (
                                <div className="text-xs mt-1 space-x-2">
                                  {severityBreakdown.mild > 0 && (
                                    <span className="text-green-600">
                                      Mild: {severityBreakdown.mild}
                                    </span>
                                  )}
                                  {severityBreakdown.moderate > 0 && (
                                    <span className="text-yellow-600">
                                      Moderate: {severityBreakdown.moderate}
                                    </span>
                                  )}
                                  {severityBreakdown.severe > 0 && (
                                    <span className="text-red-600">
                                      Severe: {severityBreakdown.severe}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="text-right">
                              <p
                                className={`text-lg font-bold ${style.accent}`}
                              >
                                {totalCount}
                              </p>
                              <p
                                className={`text-xs ${style.accent.replace(
                                  "600",
                                  "500"
                                )}`}
                              >
                                {totalCount > 0 ? "Active cases" : "No cases"}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    }
                  )}

                  {Object.keys(clusterCases.diseaseBreakdown).length === 0 && (
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200 text-center">
                      <p className="text-green-800 font-medium">
                        No disease cases reported in this cluster
                      </p>
                      <p className="text-green-600 text-sm">
                        Great health status!
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
                  <p className="text-gray-700 font-medium">
                    No disease data available
                  </p>
                  <p className="text-gray-600 text-sm">
                    Data will appear as reports are submitted
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Active Interventions and Field Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Interventions */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-green-500" />
                Active Health Interventions
              </CardTitle>
              <CardDescription>
                Track ongoing public health programs and their effectiveness
              </CardDescription>
            </CardHeader>
            <CardContent>
              {activeTasksLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                </div>
              ) : activeTasks?.data && activeTasks.data.length > 0 ? (
                <div className="space-y-4">
                  {activeTasks.data.map((task) => {
                    // Get priority styling
                    const getPriorityStyle = (priority: string) => {
                      switch (priority?.toLowerCase()) {
                        case "high":
                        case "critical":
                          return {
                            bg: "bg-red-50",
                            border: "border-red-200",
                            text: "text-red-900",
                            accent: "text-red-600",
                            badge: "bg-red-100 text-red-700",
                            icon: (
                              <AlertTriangle className="w-5 h-5 text-red-500" />
                            ),
                          };
                        case "medium":
                          return {
                            bg: "bg-orange-50",
                            border: "border-orange-200",
                            text: "text-orange-900",
                            accent: "text-orange-600",
                            badge: "bg-orange-100 text-orange-700",
                            icon: <Clock className="w-5 h-5 text-orange-500" />,
                          };
                        default:
                          return {
                            bg: "bg-green-50",
                            border: "border-green-200",
                            text: "text-green-900",
                            accent: "text-green-600",
                            badge: "bg-green-100 text-green-700",
                            icon: (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            ),
                          };
                      }
                    };

                    const style = getPriorityStyle(task.priority || "low");
                    const createdDate = new Date(task.createdAt);
                    const daysAgo = Math.floor(
                      (Date.now() - createdDate.getTime()) /
                        (1000 * 60 * 60 * 24)
                    );

                    return (
                      <div
                        key={task.id}
                        className={`flex items-center justify-between p-4 ${style.bg} rounded-lg border ${style.border}`}
                      >
                        <div className="flex items-center space-x-3">
                          {style.icon}
                          <div>
                            <p className={`font-medium ${style.text}`}>
                              {task.name}
                            </p>
                            <p className={`text-sm ${style.accent}`}>
                              {task.location?.address ||
                                `${task.location?.city}, ${task.location?.state}`}
                            </p>
                            <p
                              className={`text-xs ${style.accent.replace(
                                "600",
                                "500"
                              )}`}
                            >
                              Started{" "}
                              {daysAgo === 0
                                ? "today"
                                : `${daysAgo} day${daysAgo > 1 ? "s" : ""} ago`}
                            </p>
                            {task.description && (
                              <p
                                className={`text-xs ${style.accent.replace(
                                  "600",
                                  "500"
                                )} mt-1`}
                              >
                                {task.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary" className={style.badge}>
                            {task.status?.charAt(0).toUpperCase() +
                              task.status?.slice(1).toLowerCase() || "Active"}
                          </Badge>
                          <p
                            className={`text-xs ${style.accent.replace(
                              "600",
                              "500"
                            )} mt-1`}
                          >
                            Priority:{" "}
                            {task.priority?.charAt(0).toUpperCase() +
                              task.priority?.slice(1).toLowerCase() || "Low"}
                          </p>
                          {task.volunteerRequired && (
                            <p
                              className={`text-xs ${style.accent.replace(
                                "600",
                                "500"
                              )}`}
                            >
                              Volunteers needed: {task.volunteerRequired}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-gray-400 mb-2">
                    <Calendar className="w-12 h-12 mx-auto" />
                  </div>
                  <p className="text-gray-600 font-medium">
                    No active interventions
                  </p>
                  <p className="text-gray-500 text-sm">
                    Create a new task to get started
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Priority Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                Priority Actions
              </CardTitle>
              <CardDescription>
                Urgent tasks requiring immediate attention
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeAlertsLoading || clusterAlertsLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-20 bg-gray-200 rounded-lg"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  {/* Show high priority tasks first */}
                  {activeTasks?.data
                    ?.filter(
                      (task) =>
                        task.priority === "HIGH" ||
                        task.priority === "CRITICAL" ||
                        task.priority === "URGENT"
                    )
                    .slice(0, 2)
                    .map((task) => {
                      const getPriorityActionStyle = (priority: string) => {
                        switch (priority?.toLowerCase()) {
                          case "critical":
                          case "urgent":
                            return {
                              bg: "bg-red-50",
                              border: "border-red-200",
                              text: "text-red-900",
                              accent: "text-red-700",
                              button: "bg-red-600 hover:bg-red-700 text-white",
                              icon: (
                                <XCircle className="w-4 h-4 text-red-500" />
                              ),
                              label: "Critical",
                            };
                          case "high":
                            return {
                              bg: "bg-orange-50",
                              border: "border-orange-200",
                              text: "text-orange-900",
                              accent: "text-orange-700",
                              button:
                                "border-orange-300 text-orange-700 hover:bg-orange-50",
                              icon: (
                                <Clock className="w-4 h-4 text-orange-500" />
                              ),
                              label: "High",
                            };
                          default:
                            return {
                              bg: "bg-yellow-50",
                              border: "border-yellow-200",
                              text: "text-yellow-900",
                              accent: "text-yellow-700",
                              button:
                                "border-yellow-300 text-yellow-700 hover:bg-yellow-50",
                              icon: (
                                <Activity className="w-4 h-4 text-yellow-500" />
                              ),
                              label: "Medium",
                            };
                        }
                      };

                      const style = getPriorityActionStyle(
                        task.priority || "medium"
                      );

                      return (
                        <div
                          key={task.id}
                          className={`p-3 ${style.bg} rounded-lg border ${style.border}`}
                        >
                          <div className="flex items-center space-x-2 mb-2">
                            {style.icon}
                            <span
                              className={`font-medium ${style.text} text-sm`}
                            >
                              {style.label}
                            </span>
                          </div>
                          <p className={`text-sm ${style.accent}`}>
                            {task.name} -{" "}
                            {task.location?.city || "Location not specified"}
                          </p>
                          {task.description && (
                            <p
                              className={`text-xs ${style.accent} mt-1 opacity-75`}
                            >
                              {task.description}
                            </p>
                          )}
                        </div>
                      );
                    })}

                  {/* Show cluster alerts */}
                  {clusterAlerts?.slice(0, 1).map((alert) => {
                    const getSeverityStyle = (severity: string) => {
                      switch (severity?.toLowerCase()) {
                        case "critical":
                          return {
                            bg: "bg-red-50",
                            border: "border-red-200",
                            text: "text-red-900",
                            accent: "text-red-700",
                            button: "bg-red-600 hover:bg-red-700 text-white",
                            icon: <XCircle className="w-4 h-4 text-red-500" />,
                          };
                        case "high":
                          return {
                            bg: "bg-orange-50",
                            border: "border-orange-200",
                            text: "text-orange-900",
                            accent: "text-orange-700",
                            button:
                              "border-orange-300 text-orange-700 hover:bg-orange-50",
                            icon: (
                              <AlertTriangle className="w-4 h-4 text-orange-500" />
                            ),
                          };
                        default:
                          return {
                            bg: "bg-yellow-50",
                            border: "border-yellow-200",
                            text: "text-yellow-900",
                            accent: "text-yellow-700",
                            button:
                              "border-yellow-300 text-yellow-700 hover:bg-yellow-50",
                            icon: (
                              <Activity className="w-4 h-4 text-yellow-500" />
                            ),
                          };
                      }
                    };

                    const style = getSeverityStyle(alert.severity);

                    return (
                      <div
                        key={alert.id}
                        className={`p-3 ${style.bg} rounded-lg border ${style.border}`}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          {style.icon}
                          <span className={`font-medium ${style.text} text-sm`}>
                            {alert.severity?.charAt(0).toUpperCase() +
                              alert.severity?.slice(1).toLowerCase() || "Alert"}
                          </span>
                        </div>
                        <p className={`text-sm ${style.accent}`}>
                          {alert.message}
                        </p>
                        {alert.description && (
                          <p
                            className={`text-xs ${style.accent} mt-1 opacity-75`}
                          >
                            {alert.description}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {/* Fallback when no high-priority tasks or alerts */}
                  {!activeTasks?.data?.some(
                    (task) =>
                      task.priority === "HIGH" ||
                      task.priority === "CRITICAL" ||
                      task.priority === "URGENT"
                  ) &&
                    (!clusterAlerts || clusterAlerts.length === 0) && (
                      <div className="text-center py-8">
                        <div className="text-gray-400 mb-2">
                          <CheckCircle className="w-12 h-12 mx-auto" />
                        </div>
                        <p className="text-gray-600 font-medium">
                          No urgent actions required
                        </p>
                        <p className="text-gray-500 text-sm">
                          All tasks are under control
                        </p>
                      </div>
                    )}
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Performance Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-purple-500" />
              Health Intervention Performance
            </CardTitle>
            <CardDescription>
              Track the effectiveness of health programs and resource allocation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">92%</div>
                <div className="text-sm text-green-700 font-medium">
                  Success Rate
                </div>
                <div className="text-xs text-green-600">
                  Health Interventions
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">2.3 days</div>
                <div className="text-sm text-blue-700 font-medium">
                  Avg Response Time
                </div>
                <div className="text-xs text-blue-600">Emergency Cases</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">15,847</div>
                <div className="text-sm text-purple-700 font-medium">
                  People Reached
                </div>
                <div className="text-xs text-purple-600">This Month</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">₹12.5L</div>
                <div className="text-sm text-orange-700 font-medium">
                  Budget Utilized
                </div>
                <div className="text-xs text-orange-600">Current Quarter</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
