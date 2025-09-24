"use client";

import DashboardLayout from "@/components/DashboardLayout";
import SymptomReportForm from "@/components/SymptomReportForm";
import { useState } from "react";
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
  FileText,
  Eye,
  Download,
  Calendar,
  MapPin,
  Droplets,
  CheckCircle,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  X,
  Activity,
} from "lucide-react";

const mockReports = [
  {
    id: "CR001",
    title: "Borewell Water Quality Report",
    location: "Sector 15, Gurgaon, Haryana",
    date: "2025-09-22",
    status: "verified",
    waterSource: "Borewell",
    overallRating: "safe",
    ph: 7.2,
    tds: 280,
    observations: "Clear water, no odor, normal taste",
    followUpRequired: false,
    verifiedBy: "Dr. Priya Sharma",
    reportType: "routine",
  },
  {
    id: "CR002",
    title: "Community Well Assessment",
    location: "Village Kheda, Gujarat",
    date: "2025-09-20",
    status: "under-review",
    waterSource: "Community Well",
    overallRating: "warning",
    ph: 6.8,
    tds: 450,
    observations: "Slightly cloudy, mild metallic taste",
    followUpRequired: true,
    verifiedBy: null,
    reportType: "concern",
  },
  {
    id: "CR003",
    title: "Municipal Water Supply Check",
    location: "MG Road, Bangalore, Karnataka",
    date: "2025-09-18",
    status: "resolved",
    waterSource: "Municipal Tap",
    overallRating: "safe",
    ph: 7.4,
    tds: 320,
    observations: "Good quality, chlorine odor present",
    followUpRequired: false,
    verifiedBy: "Environmental Officer",
    reportType: "routine",
  },
  {
    id: "CR004",
    title: "Handpump Water Contamination",
    location: "Rural Uttar Pradesh",
    date: "2025-09-15",
    status: "action-taken",
    waterSource: "Handpump",
    overallRating: "critical",
    ph: 8.9,
    tds: 680,
    observations: "Brown discoloration, foul smell",
    followUpRequired: true,
    verifiedBy: "Health Official",
    reportType: "emergency",
  },
  {
    id: "CR005",
    title: "Lake Water Quality Assessment",
    location: "Ulsoor Lake, Bangalore",
    date: "2025-09-12",
    status: "verified",
    waterSource: "Surface Water",
    overallRating: "warning",
    ph: 8.2,
    tds: 520,
    observations: "Algae presence, not suitable for drinking",
    followUpRequired: false,
    verifiedBy: "Environmental Team",
    reportType: "research",
  },
];

const reportStats = {
  totalReports: 23,
  verifiedReports: 18,
  pendingReports: 3,
  followUpRequired: 2,
  safeRatings: 14,
  warningRatings: 6,
  criticalRatings: 3,
};

export default function MyReportsPage() {
  const [isHealthReportOpen, setIsHealthReportOpen] = useState(false);

  return (
    <DashboardLayout userType="communityUser">
      <div className="relative w-full min-h-[calc(100vh-120px)]">
        {/* Main Content - Water Quality Reports (Full Width) */}
        <div className="w-full space-y-6 pr-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                My Water Quality Reports
              </h1>
              <p className="text-gray-600 mt-1">
                Track your submitted reports and their verification status
              </p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Reports
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => setIsHealthReportOpen(true)}
              >
                <Activity className="w-4 h-4 mr-2" />
                New Health Report
              </Button>
              <Button className="bg-green-600 hover:bg-green-700">
                <FileText className="w-4 h-4 mr-2" />
                New Water Report
              </Button>
            </div>
          </div>

          {/* Report Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 lg:gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Reports
                </CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {reportStats.totalReports}
                </div>
                <p className="text-xs text-muted-foreground">All submissions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Verified</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {reportStats.verifiedReports}
                </div>
                <p className="text-xs text-muted-foreground">
                  Confirmed by officials
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
                <Clock className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">
                  {reportStats.pendingReports}
                </div>
                <p className="text-xs text-muted-foreground">Under review</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Follow-up</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {reportStats.followUpRequired}
                </div>
                <p className="text-xs text-muted-foreground">Need attention</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Safe</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {reportStats.safeRatings}
                </div>
                <p className="text-xs text-muted-foreground">Safe sources</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Warning</CardTitle>
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">
                  {reportStats.warningRatings}
                </div>
                <p className="text-xs text-muted-foreground">Need monitoring</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Critical</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {reportStats.criticalRatings}
                </div>
                <p className="text-xs text-muted-foreground">
                  Immediate action
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Reports Table */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Your Submitted Reports</CardTitle>
                  <CardDescription>
                    Complete history of your water quality reports and their
                    status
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
                <TabsList className="grid w-full grid-cols-5 mb-6">
                  <TabsTrigger value="all">All Reports</TabsTrigger>
                  <TabsTrigger value="verified">Verified</TabsTrigger>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                  <TabsTrigger value="follow-up">Follow-up</TabsTrigger>
                  <TabsTrigger value="emergency">Emergency</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-0">
                  <div className="overflow-x-auto">
                    <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[100px]">Report ID</TableHead>
                        <TableHead className="min-w-[200px]">Title & Location</TableHead>
                        <TableHead className="min-w-[120px]">Water Source</TableHead>
                        <TableHead className="min-w-[120px]">Date Submitted</TableHead>
                        <TableHead className="min-w-[100px]">Status</TableHead>
                        <TableHead className="min-w-[110px]">Water Quality</TableHead>
                        <TableHead className="min-w-[110px]">Test Results</TableHead>
                        <TableHead className="min-w-[140px]">Verified By</TableHead>
                        <TableHead className="min-w-[140px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockReports.map((report) => (
                        <TableRow key={report.id}>
                          <TableCell className="font-medium">
                            {report.id}
                          </TableCell>
                          <TableCell>
                            <div className="min-w-[180px] max-w-[220px]">
                              <div className="font-medium text-sm truncate">
                                {report.title}
                              </div>
                              <div className="flex items-center text-xs text-gray-500 mt-1">
                                <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
                                <span className="truncate">{report.location}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Droplets className="w-4 h-4 text-blue-500" />
                              <span className="text-sm">
                                {report.waterSource}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{report.date}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                report.status === "verified"
                                  ? "default"
                                  : report.status === "under-review"
                                  ? "secondary"
                                  : report.status === "action-taken"
                                  ? "outline"
                                  : "destructive"
                              }
                              className={
                                report.status === "verified"
                                  ? "bg-green-100 text-green-800"
                                  : report.status === "under-review"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : report.status === "action-taken"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-gray-100 text-gray-800"
                              }
                            >
                              {report.status
                                .replace("-", " ")
                                .replace(/\b\w/g, (l) => l.toUpperCase())}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                report.overallRating === "safe"
                                  ? "default"
                                  : report.overallRating === "warning"
                                  ? "secondary"
                                  : "destructive"
                              }
                              className={
                                report.overallRating === "safe"
                                  ? "bg-green-100 text-green-800"
                                  : report.overallRating === "warning"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }
                            >
                              {report.overallRating.charAt(0).toUpperCase() +
                                report.overallRating.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm space-y-1">
                              <div>
                                pH:{" "}
                                <span className="font-medium">{report.ph}</span>
                              </div>
                              <div>
                                TDS:{" "}
                                <span className="font-medium">
                                  {report.tds} ppm
                                </span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm min-w-[130px]">
                            {report.verifiedBy ? (
                              <div>
                                <div className="font-medium truncate">
                                  {report.verifiedBy}
                                </div>
                                <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                              </div>
                            ) : (
                              <div className="text-gray-500 flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                <span>Pending</span>
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button variant="outline" size="sm" className="text-xs px-2">
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </Button>
                              <Button variant="outline" size="sm" className="text-xs px-2">
                                <Download className="w-3 h-3 mr-1" />
                                Download
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Impact Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Community Impact</CardTitle>
                <CardDescription>
                  How your reports have helped the community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Water sources monitored</span>
                    <span className="font-bold text-blue-600">23</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Issues identified</span>
                    <span className="font-bold text-orange-600">9</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Issues resolved</span>
                    <span className="font-bold text-green-600">7</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">People potentially helped</span>
                    <span className="font-bold text-purple-600">2,340</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recognition & Badges</CardTitle>
                <CardDescription>
                  Achievements for your community service
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">First Reporter</div>
                      <div className="text-xs text-gray-500">
                        Submitted your first water quality report
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Droplets className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Water Guardian</div>
                      <div className="text-xs text-gray-500">
                        10+ verified water quality reports
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 opacity-50">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">
                        Emergency Responder
                      </div>
                      <div className="text-xs text-gray-500">
                        Successfully report a critical water issue
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sliding Health Report Panel */}
        <div 
          className={`fixed top-0 right-0 h-full w-full max-w-[520px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 border-l border-gray-200 ${
            isHealthReportOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-blue-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Health Symptom Report</h2>
                <p className="text-sm text-gray-600">AI-powered disease prediction</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsHealthReportOpen(false)}
              className="hover:bg-gray-200 rounded-full p-2"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Panel Content */}
          <div className="h-[calc(100vh-100px)] overflow-y-auto p-6 bg-gray-50">
            <SymptomReportForm onSubmitSuccess={() => setIsHealthReportOpen(false)} />
          </div>
        </div>

        {/* Backdrop */}
        {isHealthReportOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsHealthReportOpen(false)}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
