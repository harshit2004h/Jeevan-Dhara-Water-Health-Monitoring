"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Droplets, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Search, Download, Filter } from 'lucide-react';

const mockWaterReports = [
  { 
    id: 'WR001', 
    location: 'Borewell - Sector 15, Gurgaon', 
    date: '2025-09-22', 
    ph: 7.2, 
    tds: 280, 
    turbidity: 2.1, 
    chlorine: 0.8, 
    status: 'safe', 
    reportedBy: 'Dr. Priya Sharma',
    coordinates: '28.4595, 77.0266'
  },
  { 
    id: 'WR002', 
    location: 'Municipal Tank - MG Road, Bangalore', 
    date: '2025-09-22', 
    ph: 6.8, 
    tds: 450, 
    turbidity: 4.2, 
    chlorine: 0.3, 
    status: 'warning', 
    reportedBy: 'Volunteer Team B',
    coordinates: '12.9716, 77.5946'
  },
  { 
    id: 'WR003', 
    location: 'River Sample - Yamuna, Delhi', 
    date: '2025-09-21', 
    ph: 8.9, 
    tds: 850, 
    turbidity: 12.5, 
    chlorine: 0.1, 
    status: 'critical', 
    reportedBy: 'Environmental Officer',
    coordinates: '28.6139, 77.2090'
  },
  { 
    id: 'WR004', 
    location: 'Community Well - Rajkot, Gujarat', 
    date: '2025-09-21', 
    ph: 7.5, 
    tds: 220, 
    turbidity: 1.8, 
    chlorine: 1.2, 
    status: 'safe', 
    reportedBy: 'Anita Patel',
    coordinates: '22.3039, 70.8022'
  },
  { 
    id: 'WR005', 
    location: 'Handpump - Rural Uttar Pradesh', 
    date: '2025-09-20', 
    ph: 6.2, 
    tds: 680, 
    turbidity: 8.3, 
    chlorine: 0.2, 
    status: 'warning', 
    reportedBy: 'Field Worker',
    coordinates: '26.8467, 80.9462'
  },
];

const waterQualityStats = {
  totalReports: 12847,
  safeReports: 8942,
  warningReports: 2871,
  criticalReports: 1034,
  avgPH: 7.1,
  avgTDS: 385,
};

export default function WaterReportsPage() {
  return (
    <DashboardLayout userType="admin">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Water Quality Reports</h1>
            <p className="text-gray-600 mt-1">Monitor water quality data from across all registered sources</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Droplets className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Water Quality Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{waterQualityStats.totalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+8% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safe Sources</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{waterQualityStats.safeReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">69.6% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Warning Sources</CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{waterQualityStats.warningReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">22.4% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Sources</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{waterQualityStats.criticalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">8.0% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average pH</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{waterQualityStats.avgPH}</div>
              <p className="text-xs text-muted-foreground">Within safe range</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average TDS</CardTitle>
              <TrendingDown className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{waterQualityStats.avgTDS}</div>
              <p className="text-xs text-muted-foreground">ppm</p>
            </CardContent>
          </Card>
        </div>

        {/* Water Reports Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Recent Water Quality Reports</CardTitle>
                <CardDescription>Latest water quality test results from field testing</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search by location..." className="pl-10 w-64" />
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
                <TabsTrigger value="safe">Safe</TabsTrigger>
                <TabsTrigger value="warning">Warning</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report ID</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>pH Level</TableHead>
                      <TableHead>TDS (ppm)</TableHead>
                      <TableHead>Turbidity</TableHead>
                      <TableHead>Chlorine</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Reported By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockWaterReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.id}</TableCell>
                        <TableCell>
                          <div className="max-w-48">
                            <div className="font-medium text-sm">{report.location}</div>
                            <div className="text-xs text-gray-500">{report.coordinates}</div>
                          </div>
                        </TableCell>
                        <TableCell>{report.date}</TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            report.ph >= 6.5 && report.ph <= 8.5 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {report.ph}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            report.tds <= 500 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {report.tds}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            report.turbidity <= 5 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {report.turbidity}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            report.chlorine >= 0.5 && report.chlorine <= 1.5 ? 'text-green-600' : 'text-yellow-600'
                          }`}>
                            {report.chlorine}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={report.status === 'safe' ? 'default' : 
                                   report.status === 'warning' ? 'secondary' : 'destructive'}
                            className={
                              report.status === 'safe' ? 'bg-green-100 text-green-800' :
                              report.status === 'warning' ? 'bg-yellow-100 text-yellow-800' : 
                              'bg-red-100 text-red-800'
                            }
                          >
                            {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{report.reportedBy}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">View</Button>
                            <Button variant="outline" size="sm">Verify</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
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