"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  Eye
} from 'lucide-react';

const mockAlerts = [
  {
    id: 'ALT001',
    title: 'High E.coli Contamination Detected',
    description: 'Critical bacterial contamination found in municipal water supply affecting 15,000 residents',
    severity: 'critical',
    status: 'active',
    location: 'Central Water Treatment Plant, Delhi',
    coordinates: '28.6139, 77.2090',
    affectedPopulation: 15000,
    reportedBy: 'Automated Water Quality Monitoring System',
    reportedAt: '2025-09-22T08:30:00Z',
    estimatedResolution: '2025-09-22T20:00:00Z',
    category: 'water-contamination',
    healthRisk: 'immediate',
    actionsTaken: [
      'Issued boil water advisory',
      'Increased chlorination process',
      'Deployed emergency water trucks',
      'Notified health department'
    ],
    assignedTeam: 'Emergency Response Team Alpha',
    sourceType: 'Municipal Water Supply'
  },
  {
    id: 'ALT002',
    title: 'Cholera Outbreak Cluster',
    description: 'Multiple cholera cases reported in specific geographic area with potential water source link',
    severity: 'high',
    status: 'investigating',
    location: 'Slum Area, Sector 12, Mumbai',
    coordinates: '19.0760, 72.8777',
    affectedPopulation: 2500,
    reportedBy: 'Dr. Sarah Kumar, Municipal Hospital',
    reportedAt: '2025-09-21T14:20:00Z',
    estimatedResolution: '2025-09-24T12:00:00Z',
    category: 'disease-outbreak',
    healthRisk: 'high',
    actionsTaken: [
      'Epidemiological investigation initiated',
      'Water source sampling in progress',
      'Medical camps established',
      'Community education programs started'
    ],
    assignedTeam: 'Disease Surveillance Unit',
    sourceType: 'Community Well'
  },
  {
    id: 'ALT003',
    title: 'Arsenic Levels Above Safe Limits',
    description: 'Groundwater arsenic concentration exceeding WHO standards in rural wells',
    severity: 'medium',
    status: 'monitoring',
    location: 'Villages near Industrial Zone, West Bengal',
    coordinates: '22.5726, 88.3639',
    affectedPopulation: 8500,
    reportedBy: 'Environmental Monitoring Team',
    reportedAt: '2025-09-20T11:45:00Z',
    estimatedResolution: '2025-09-25T16:00:00Z',
    category: 'chemical-contamination',
    healthRisk: 'long-term',
    actionsTaken: [
      'Alternative water sources identified',
      'Community awareness campaigns',
      'Arsenic removal filters distributed',
      'Regular health check-ups scheduled'
    ],
    assignedTeam: 'Environmental Health Unit',
    sourceType: 'Groundwater'
  },
  {
    id: 'ALT004',
    title: 'Water Supply System Failure',
    description: 'Major pipeline break affecting water distribution to residential areas',
    severity: 'medium',
    status: 'active',
    location: 'Residential Complex, Gurgaon',
    coordinates: '28.4595, 77.0266',
    affectedPopulation: 5000,
    reportedBy: 'Water Department Maintenance',
    reportedAt: '2025-09-22T06:15:00Z',
    estimatedResolution: '2025-09-22T18:00:00Z',
    category: 'infrastructure-failure',
    healthRisk: 'moderate',
    actionsTaken: [
      'Emergency repair team dispatched',
      'Temporary water tankers arranged',
      'Affected residents notified',
      'Water quality testing post-repair scheduled'
    ],
    assignedTeam: 'Infrastructure Maintenance Team',
    sourceType: 'Municipal Pipeline'
  },
  {
    id: 'ALT005',
    title: 'Fluoride Contamination Warning',
    description: 'Elevated fluoride levels detected in community water sources',
    severity: 'low',
    status: 'resolved',
    location: 'Rural District, Rajasthan',
    coordinates: '27.0238, 74.2179',
    affectedPopulation: 1200,
    reportedBy: 'District Health Officer',
    reportedAt: '2025-09-18T09:30:00Z',
    estimatedResolution: '2025-09-21T15:00:00Z',
    category: 'chemical-contamination',
    healthRisk: 'low',
    actionsTaken: [
      'Defluoridation system installed',
      'Water quality verified',
      'Community training completed',
      'Regular monitoring established'
    ],
    assignedTeam: 'Rural Health Unit',
    sourceType: 'Borewell'
  }
];

const alertStats = {
  totalAlerts: 1247,
  activeAlerts: 38,
  resolvedToday: 12,
  criticalAlerts: 5,
  highPriorityAlerts: 18,
  averageResolutionTime: '18.4 hours',
  affectedPopulation: 52300
};

export default function HealthOfficialAlertsPage() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800';
      case 'investigating': return 'bg-yellow-100 text-yellow-800';
      case 'monitoring': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'water-contamination': return '💧';
      case 'disease-outbreak': return '🦠';
      case 'chemical-contamination': return '⚗️';
      case 'infrastructure-failure': return '🔧';
      default: return '⚠️';
    }
  };

  return (
    <DashboardLayout userType="healthOfficial">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Alert Management</h1>
            <p className="text-gray-600 mt-1">Monitor and respond to water-related health alerts and emergencies</p>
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
              <p className="text-xs text-muted-foreground">Requiring attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{alertStats.resolvedToday}</div>
              <p className="text-xs text-muted-foreground">Successfully closed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{alertStats.criticalAlerts}</div>
              <p className="text-xs text-muted-foreground">Immediate action needed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{alertStats.highPriorityAlerts}</div>
              <p className="text-xs text-muted-foreground">Urgent attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Resolution</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{alertStats.averageResolutionTime}</div>
              <p className="text-xs text-muted-foreground">Response time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Affected Population</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{alertStats.affectedPopulation.toLocaleString()}</div>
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
                <CardDescription>Monitor and manage water-related health emergencies and incidents</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search alerts..." className="pl-10 w-64" />
                </div>
                <Select defaultValue="all-severities">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-severities">All Severities</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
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
            <Tabs defaultValue="active" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="active">Active Alerts</TabsTrigger>
                <TabsTrigger value="investigating">Under Investigation</TabsTrigger>
                <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-6">
                <div className="space-y-4">
                  {mockAlerts
                    .filter(alert => alert.status === 'active')
                    .map((alert) => (
                    <Card key={alert.id} className={`border-l-4 ${
                      alert.severity === 'critical' ? 'border-l-red-500 bg-red-50' :
                      alert.severity === 'high' ? 'border-l-orange-500 bg-orange-50' :
                      alert.severity === 'medium' ? 'border-l-yellow-500 bg-yellow-50' :
                      'border-l-blue-500 bg-blue-50'
                    }`}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="text-2xl">{getCategoryIcon(alert.category)}</span>
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                                <p className="text-sm text-gray-600">{alert.description}</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>{alert.location}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span>{alert.affectedPopulation.toLocaleString()} people</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span>{new Date(alert.reportedAt).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Clock className="w-4 h-4 text-gray-400" />
                                <span>Est. {new Date(alert.estimatedResolution).toLocaleDateString()}</span>
                              </div>
                            </div>

                            <div className="mt-4">
                              <h4 className="font-semibold text-sm mb-2">Actions Taken:</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {alert.actionsTaken.map((action, index) => (
                                  <div key={index} className="flex items-start space-x-2">
                                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-700">{action}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="ml-6 flex flex-col space-y-2">
                            <Badge className={getSeverityColor(alert.severity)}>
                              {alert.severity.toUpperCase()}
                            </Badge>
                            <Badge className={getStatusColor(alert.status)}>
                              {alert.status.toUpperCase()}
                            </Badge>
                            <div className="flex flex-col space-y-2 mt-4">
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                Update Status
                              </Button>
                              <Button size="sm" variant="outline">
                                Assign Team
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="investigating" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Alert ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Affected Population</TableHead>
                      <TableHead>Assigned Team</TableHead>
                      <TableHead>Started</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockAlerts
                      .filter(alert => alert.status === 'investigating')
                      .map((alert) => (
                      <TableRow key={alert.id}>
                        <TableCell className="font-medium">{alert.id}</TableCell>
                        <TableCell className="max-w-64">
                          <div>
                            <div className="font-medium">{alert.title}</div>
                            <div className="text-sm text-gray-500 truncate">{alert.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>{alert.location}</TableCell>
                        <TableCell>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>{alert.affectedPopulation.toLocaleString()}</TableCell>
                        <TableCell className="text-sm">{alert.assignedTeam}</TableCell>
                        <TableCell>{new Date(alert.reportedAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">View</Button>
                            <Button variant="outline" size="sm">Update</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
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
                    {mockAlerts
                      .filter(alert => alert.status === 'monitoring')
                      .map((alert) => (
                      <TableRow key={alert.id}>
                        <TableCell className="font-medium">{alert.id}</TableCell>
                        <TableCell className="max-w-64">
                          <div>
                            <div className="font-medium">{alert.title}</div>
                            <div className="text-sm text-gray-500 truncate">{alert.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>{alert.location}</TableCell>
                        <TableCell>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>{alert.affectedPopulation.toLocaleString()}</TableCell>
                        <TableCell>{new Date(alert.reportedAt).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(alert.estimatedResolution).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">Review</Button>
                            <Button variant="outline" size="sm">Update</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="resolved" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Alert ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Resolution Time</TableHead>
                      <TableHead>Resolved By</TableHead>
                      <TableHead>Resolved Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockAlerts
                      .filter(alert => alert.status === 'resolved')
                      .map((alert) => (
                      <TableRow key={alert.id}>
                        <TableCell className="font-medium">{alert.id}</TableCell>
                        <TableCell className="max-w-64">
                          <div>
                            <div className="font-medium">{alert.title}</div>
                            <div className="text-sm text-gray-500 truncate">{alert.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>{alert.location}</TableCell>
                        <TableCell>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {Math.round((new Date(alert.estimatedResolution).getTime() - new Date(alert.reportedAt).getTime()) / (1000 * 60 * 60))} hours
                        </TableCell>
                        <TableCell className="text-sm">{alert.assignedTeam}</TableCell>
                        <TableCell>{new Date(alert.estimatedResolution).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">View Report</Button>
                            <Button variant="outline" size="sm">Download</Button>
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