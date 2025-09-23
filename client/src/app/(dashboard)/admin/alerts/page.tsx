"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { AlertTriangle, Bell, CheckCircle, Clock, Users, MapPin, Search, Filter, Send, Volume2 } from 'lucide-react';

const mockAlerts = [
  { 
    id: 'ALT001', 
    title: 'Critical Water Contamination Detected',
    description: 'High levels of bacterial contamination found in Sector 15 borewell, Gurgaon',
    location: 'Sector 15, Gurgaon, Haryana',
    severity: 'critical',
    type: 'water-quality',
    affectedUsers: 2340,
    timestamp: '2025-09-22 14:30',
    status: 'active',
    sentTo: ['Health Officials', 'Local Authorities', 'Community Users'],
    reportedBy: 'Automated System'
  },
  { 
    id: 'ALT002', 
    title: 'Disease Outbreak Alert - Stomach Illness',
    description: 'Multiple cases of gastroenteritis reported in Mumbai region',
    location: 'Andheri, Mumbai, Maharashtra',
    severity: 'high',
    type: 'health-outbreak',
    affectedUsers: 890,
    timestamp: '2025-09-22 11:15',
    status: 'investigating',
    sentTo: ['Health Officials', 'Volunteers'],
    reportedBy: 'Dr. Priya Sharma'
  },
  { 
    id: 'ALT003', 
    title: 'Water Supply Disruption',
    description: 'Municipal water supply interrupted due to pipeline maintenance',
    location: 'MG Road, Bangalore, Karnataka',
    severity: 'medium',
    type: 'supply-disruption',
    affectedUsers: 1250,
    timestamp: '2025-09-22 09:00',
    status: 'resolved',
    sentTo: ['Community Users', 'Local Authorities'],
    reportedBy: 'Municipal Corporation'
  },
  { 
    id: 'ALT004', 
    title: 'Cholera Risk Alert',
    description: 'Suspected cholera cases reported in rural areas - immediate attention required',
    location: 'Rural Bihar',
    severity: 'critical',
    type: 'health-outbreak',
    affectedUsers: 5670,
    timestamp: '2025-09-21 16:45',
    status: 'active',
    sentTo: ['Health Officials', 'Emergency Response Team'],
    reportedBy: 'District Health Officer'
  },
  { 
    id: 'ALT005', 
    title: 'Water Quality Warning',
    description: 'Elevated TDS levels detected in community well',
    location: 'Rajkot, Gujarat',
    severity: 'low',
    type: 'water-quality',
    affectedUsers: 340,
    timestamp: '2025-09-21 14:20',
    status: 'monitoring',
    sentTo: ['Local Volunteers', 'Community Users'],
    reportedBy: 'Volunteer Team'
  },
];

const alertStats = {
  totalAlerts: 2847,
  activeAlerts: 28,
  criticalAlerts: 8,
  resolvedToday: 15,
  usersNotified: 45670,
  responseTime: '12 min',
};

export default function AlertsPage() {
  return (
    <DashboardLayout userType="admin">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Alerts & Notifications</h1>
            <p className="text-gray-600 mt-1">Manage system alerts and emergency notifications</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Volume2 className="w-4 h-4 mr-2" />
              Broadcast Alert
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Emergency Alert
            </Button>
          </div>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertStats.totalAlerts.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{alertStats.activeAlerts}</div>
              <p className="text-xs text-muted-foreground">Needs attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-700" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700">{alertStats.criticalAlerts}</div>
              <p className="text-xs text-muted-foreground">High priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{alertStats.resolvedToday}</div>
              <p className="text-xs text-muted-foreground">Today's resolution</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Users Notified</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{alertStats.usersNotified.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
              <Clock className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{alertStats.responseTime}</div>
              <p className="text-xs text-muted-foreground">Average response</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Alert Management Dashboard</CardTitle>
                <CardDescription>Monitor and manage all system alerts and notifications</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search alerts..." className="pl-10 w-64" />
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
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="all">All Alerts</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="water">Water Quality</TabsTrigger>
                <TabsTrigger value="health">Health</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Alert ID</TableHead>
                      <TableHead>Title & Description</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Affected Users</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Sent To</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockAlerts.map((alert) => (
                      <TableRow key={alert.id}>
                        <TableCell className="font-medium">{alert.id}</TableCell>
                        <TableCell>
                          <div className="max-w-64">
                            <div className="font-medium text-sm">{alert.title}</div>
                            <div className="text-xs text-gray-500 mt-1">{alert.description}</div>
                            <div className="text-xs text-gray-400 mt-1">By: {alert.reportedBy}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">{alert.location}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={alert.severity === 'critical' ? 'destructive' : 
                                   alert.severity === 'high' ? 'secondary' : 
                                   alert.severity === 'medium' ? 'outline' : 'default'}
                            className={
                              alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                              alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                              alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }
                          >
                            {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">
                            {alert.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">{alert.affectedUsers.toLocaleString()}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={alert.status === 'resolved' ? 'default' : 
                                   alert.status === 'active' ? 'destructive' : 'secondary'}
                            className={
                              alert.status === 'resolved' ? 'bg-green-100 text-green-800' :
                              alert.status === 'active' ? 'bg-red-100 text-red-800' :
                              alert.status === 'investigating' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }
                          >
                            {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-32">
                            {alert.sentTo.slice(0, 2).map((recipient, index) => (
                              <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full mr-1 mb-1 inline-block">
                                {recipient}
                              </span>
                            ))}
                            {alert.sentTo.length > 2 && (
                              <span className="text-xs text-gray-500">+{alert.sentTo.length - 2} more</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">{alert.timestamp}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Send className="w-3 h-3 mr-1" />
                              Resend
                            </Button>
                            <Button variant="outline" size="sm">View</Button>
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