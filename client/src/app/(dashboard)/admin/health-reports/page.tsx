"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Heart, TrendingUp, AlertTriangle, Users, Search, Download, Filter, MapPin } from 'lucide-react';

const mockHealthReports = [
  { 
    id: 'HR001', 
    location: 'Primary Health Center, Gurgaon', 
    date: '2025-09-22', 
    reportType: 'Waterborne Disease Outbreak',
    casesReported: 23,
    severity: 'high',
    symptoms: ['Diarrhea', 'Vomiting', 'Fever'],
    affectedAge: '5-65 years',
    reportedBy: 'Dr. Priya Sharma',
    status: 'under-investigation'
  },
  { 
    id: 'HR002', 
    location: 'Community Health Center, Mumbai', 
    date: '2025-09-22', 
    reportType: 'Stomach Illness Cluster',
    casesReported: 8,
    severity: 'medium',
    symptoms: ['Abdominal Pain', 'Nausea'],
    affectedAge: '20-45 years',
    reportedBy: 'Dr. Rajesh Mehta',
    status: 'resolved'
  },
  { 
    id: 'HR003', 
    location: 'Rural Health Post, Bihar', 
    date: '2025-09-21', 
    reportType: 'Cholera Suspected Cases',
    casesReported: 45,
    severity: 'critical',
    symptoms: ['Severe Diarrhea', 'Dehydration', 'Vomiting'],
    affectedAge: 'All ages',
    reportedBy: 'Dr. Sunita Kumar',
    status: 'active-response'
  },
  { 
    id: 'HR004', 
    location: 'District Hospital, Pune', 
    date: '2025-09-21', 
    reportType: 'Gastrointestinal Issues',
    casesReported: 12,
    severity: 'low',
    symptoms: ['Mild Diarrhea', 'Stomach Upset'],
    affectedAge: '25-50 years',
    reportedBy: 'Dr. Meera Joshi',
    status: 'monitoring'
  },
  { 
    id: 'HR005', 
    location: 'Urban Health Center, Bangalore', 
    date: '2025-09-20', 
    reportType: 'Typhoid Cases',
    casesReported: 6,
    severity: 'medium',
    symptoms: ['High Fever', 'Headache', 'Weakness'],
    affectedAge: '15-40 years',
    reportedBy: 'Dr. Amit Singh',
    status: 'contained'
  },
];

const healthStats = {
  totalReports: 1247,
  activeOutbreaks: 18,
  totalCases: 3456,
  resolvedCases: 2891,
  underInvestigation: 34,
  criticalAlerts: 8,
};

export default function HealthReportsPage() {
  return (
    <DashboardLayout userType="admin">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Reports Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor water-related health incidents and disease patterns</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Reports
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Alert Health Officials
            </Button>
          </div>
        </div>

        {/* Health Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{healthStats.totalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+5% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Outbreaks</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{healthStats.activeOutbreaks}</div>
              <p className="text-xs text-muted-foreground">Requires immediate attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{healthStats.totalCases.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All reported cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved Cases</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{healthStats.resolvedCases.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">83.6% resolution rate</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Under Investigation</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{healthStats.underInvestigation}</div>
              <p className="text-xs text-muted-foreground">Pending analysis</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{healthStats.criticalAlerts}</div>
              <p className="text-xs text-muted-foreground">High priority</p>
            </CardContent>
          </Card>
        </div>

        {/* Health Reports Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Recent Health Incident Reports</CardTitle>
                <CardDescription>Water-related health incidents and disease outbreaks</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search reports..." className="pl-10 w-64" />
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
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All Reports</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="investigation">Investigation</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report ID</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Report Type</TableHead>
                      <TableHead>Cases</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Symptoms</TableHead>
                      <TableHead>Age Group</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Reported By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockHealthReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <div>
                              <div className="font-medium text-sm">{report.location}</div>
                              <div className="text-xs text-gray-500">{report.date}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-sm">{report.reportType}</div>
                        </TableCell>
                        <TableCell>
                          <span className="font-bold text-lg">{report.casesReported}</span>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={report.severity === 'critical' ? 'destructive' : 
                                   report.severity === 'high' ? 'secondary' : 
                                   report.severity === 'medium' ? 'outline' : 'default'}
                            className={
                              report.severity === 'critical' ? 'bg-red-100 text-red-800' :
                              report.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                              report.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }
                          >
                            {report.severity.charAt(0).toUpperCase() + report.severity.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-32">
                            {report.symptoms.slice(0, 2).map((symptom, index) => (
                              <span key={index} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full mr-1 mb-1 inline-block">
                                {symptom}
                              </span>
                            ))}
                            {report.symptoms.length > 2 && (
                              <span className="text-xs text-gray-500">+{report.symptoms.length - 2} more</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{report.affectedAge}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={report.status === 'resolved' ? 'default' : 
                                   report.status === 'active-response' ? 'destructive' : 'secondary'}
                            className={
                              report.status === 'resolved' ? 'bg-green-100 text-green-800' :
                              report.status === 'active-response' ? 'bg-red-100 text-red-800' :
                              report.status === 'contained' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }
                          >
                            {report.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{report.reportedBy}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">View</Button>
                            <Button variant="outline" size="sm" className="text-blue-600">
                              Investigate
                            </Button>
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