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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  Calendar,
  Search,
  Filter,
  Download,
  Bell,
  TrendingUp,
  AlertCircle,
  Eye,
  Loader2,
} from "lucide-react";
import { 
  useGetAuthUserQuery, 
  useGetAllAlertsQuery, 
  useUpdateAlertStatusMutation 
} from "@/state/api";
import { useState } from "react";

export default function HealthOfficialAlertsPage() {
  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all-severities");
  const [timeRange, setTimeRange] = useState("all");

  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  
  // Get clusterId from authUser if available
  const clusterId = authUser?.userInfo?.clusterId;
  
  const { 
    data: alertsResponse, 
    isLoading: alertsLoading, 
    error: alertsError 
  } = useGetAllAlertsQuery({
    status: activeTab !== "all" ? activeTab as "active" | "investigating" | "monitoring" | "resolved" : "all",
    severity: severityFilter !== "all-severities" ? severityFilter as "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" : "all",
    timeRange: timeRange as "today" | "week" | "month" | "all",
    clusterId: clusterId,
  });

  const [updateAlertStatus] = useUpdateAlertStatusMutation();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "CRITICAL":
        return "bg-red-100 text-red-800 border-red-200";
      case "HIGH":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "LOW":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-red-100 text-red-800";
      case "investigating":
        return "bg-yellow-100 text-yellow-800";
      case "monitoring":
        return "bg-blue-100 text-blue-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryIcon = (disease: string) => {
    switch (disease) {
      case "CHOLERA":
      case "HEPATITIS_E":
        return "🦠";
      case "TYPHOID":
      case "HEPATITIS_A":
        return "💧";
      case "OTHER":
        return "⚠️";
      default:
        return "⚠️";
    }
  };

  const handleUpdateAlertStatus = async (alertId: number, newStatus: "active" | "investigating" | "monitoring" | "resolved") => {
    try {
      await updateAlertStatus({
        alertId,
        status: newStatus,
        assignedTeam: "Health Official Team",
        notes: `Status updated to ${newStatus} by health official`,
      }).unwrap();
    } catch (error) {
      console.error("Failed to update alert status:", error);
    }
  };

  // Filter alerts by search term
  const filteredAlerts = alertsResponse?.data?.filter(alert =>
    alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alert.cluster.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (authLoading || alertsLoading) {
    return (
      <DashboardLayout userType="healthOfficial">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="ml-2">Loading alerts...</span>
        </div>
      </DashboardLayout>
    );
  }

  if (alertsError) {
    return (
      <DashboardLayout userType="healthOfficial">
        <div className="text-center text-red-600 py-8">
          <AlertTriangle className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Error Loading Alerts</h2>
          <p>Unable to load alerts. Please try again later.</p>
        </div>
      </DashboardLayout>
    );
  }

  const statistics = alertsResponse?.statistics || {
    totalAlerts: 0,
    activeAlerts: 0,
    resolvedToday: 0,
    criticalAlerts: 0,
    highAlerts: 0,
    avgResolutionTime: 0,
  };

  return (
    <DashboardLayout
      userType="healthOfficial"
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Health Alert Management
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor and respond to water-related health alerts and emergencies
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Create Alert
            </Button>
          </div>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Alerts
              </CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {statistics.totalAlerts.toLocaleString()}
              </div>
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
                {statistics.activeAlerts}
              </div>
              <p className="text-xs text-muted-foreground">
                Requiring attention
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Resolved Today
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {statistics.resolvedToday}
              </div>
              <p className="text-xs text-muted-foreground">
                Successfully closed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {statistics.criticalAlerts}
              </div>
              <p className="text-xs text-muted-foreground">
                Immediate action needed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                High Priority
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {statistics.highAlerts}
              </div>
              <p className="text-xs text-muted-foreground">Urgent attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Avg Resolution
              </CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {statistics.avgResolutionTime}h
              </div>
              <p className="text-xs text-muted-foreground">Response time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Affected Population
              </CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {filteredAlerts.reduce((sum, alert) => sum + (alert.estimatedAffectedPopulation || 0), 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">People impacted</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Management */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Active Health Alerts</CardTitle>
                <CardDescription>
                  Monitor and manage water-related health emergencies and
                  incidents
                </CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search alerts..."
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-severities">All Severities</SelectItem>
                    <SelectItem value="CRITICAL">Critical</SelectItem>
                    <SelectItem value="HIGH">High</SelectItem>
                    <SelectItem value="MEDIUM">Medium</SelectItem>
                    <SelectItem value="LOW">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">Active Alerts</TabsTrigger>
                <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
              </TabsList>

              <TabsContent value="active" className="mt-6">
                <div className="space-y-4">
                  {filteredAlerts
                    .filter((alert) => alert.status === "active")
                    .map((alert) => (
                      <Card
                        key={alert.id}
                        className={`border-l-4 ${
                          alert.severity === "CRITICAL"
                            ? "border-l-red-500 bg-red-50"
                            : alert.severity === "HIGH"
                            ? "border-l-orange-500 bg-orange-50"
                            : alert.severity === "MEDIUM"
                            ? "border-l-yellow-500 bg-yellow-50"
                            : "border-l-blue-500 bg-blue-50"
                        }`}
                      >
                        <CardContent className="pt-6">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <span className="text-2xl">
                                  {getCategoryIcon(alert.disease)}
                                </span>
                                <div>
                                  <h3 className="text-lg font-semibold text-gray-900">
                                    {alert.message}
                                  </h3>
                                  <p className="text-sm text-gray-600">
                                    {alert.description}
                                  </p>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                                <div className="flex items-center space-x-2">
                                  <MapPin className="w-4 h-4 text-gray-400" />
                                  <span>{alert.cluster.name}, {alert.cluster.city}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Users className="w-4 h-4 text-gray-400" />
                                  <span>
                                    {(alert.estimatedAffectedPopulation || 0).toLocaleString()}{" "}
                                    people
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Calendar className="w-4 h-4 text-gray-400" />
                                  <span>
                                    {new Date(alert.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Clock className="w-4 h-4 text-gray-400" />
                                  <span>
                                    Active since {new Date(alert.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>

                              <div className="mt-4">
                                <h4 className="font-semibold text-sm mb-2">
                                  Actions Taken:
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  {alert.actionsTaken?.map((action: string, index: number) => (
                                    <div
                                      key={index}
                                      className="flex items-start space-x-2"
                                    >
                                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                      <span className="text-sm text-gray-700">
                                        {action}
                                      </span>
                                    </div>
                                  )) || []}
                                </div>
                              </div>
                            </div>

                            <div className="ml-6 flex flex-col space-y-2">
                              <Badge
                                className={getSeverityColor(alert.severity)}
                              >
                                {alert.severity}
                              </Badge>
                              <Badge className={getStatusColor(alert.status)}>
                                {alert.status.toUpperCase()}
                              </Badge>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleUpdateAlertStatus(alert.id, "investigating")}
                              >
                                Update Status
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  {filteredAlerts.filter((alert) => alert.status === "active").length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-medium mb-2">No Active Alerts</h3>
                      <p>There are currently no active alerts in your area.</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="monitoring" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Alert ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Affected Population</TableHead>
                      <TableHead>Monitoring Since</TableHead>
                      <TableHead>Next Review</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAlerts
                      .filter((alert) => alert.status === "monitoring")
                      .map((alert) => (
                        <TableRow key={alert.id}>
                          <TableCell className="font-medium">
                            ALT{String(alert.id).padStart(3, '0')}
                          </TableCell>
                          <TableCell className="max-w-64">
                            <div>
                              <div className="font-medium">{alert.message}</div>
                              <div className="text-sm text-gray-500 truncate">
                                {alert.description}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{alert.cluster.name}, {alert.cluster.city}</TableCell>
                          <TableCell>
                            <Badge className={getSeverityColor(alert.severity)}>
                              {alert.severity}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {(alert.estimatedAffectedPopulation || 0).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            {new Date(alert.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            {new Date(new Date(alert.createdAt).getTime() + 7*24*60*60*1000).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                Review
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleUpdateAlertStatus(alert.id, "resolved")}
                              >
                                Resolve
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    {filteredAlerts.filter((alert) => alert.status === "monitoring").length === 0 && (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                          <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                          <p>No alerts being monitored</p>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
