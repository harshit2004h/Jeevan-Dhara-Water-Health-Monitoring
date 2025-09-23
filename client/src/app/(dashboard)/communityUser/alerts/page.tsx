"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, Bell, MapPin, Clock, Users, Droplets, Heart, CheckCircle, X } from 'lucide-react';

const mockAlerts = [
  {
    id: 'CA001',
    title: 'Water Contamination Alert - Sector 15',
    description: 'High bacterial contamination detected in borewell water. Avoid consumption until further notice.',
    location: 'Sector 15, Gurgaon, Haryana',
    severity: 'critical',
    type: 'water-contamination',
    issuedBy: 'Health Department',
    timestamp: '2025-09-22 14:30',
    estimatedAffected: 2340,
    status: 'active',
    actionTaken: 'Water supply suspended, alternative sources arranged',
    expectedResolution: '2025-09-25'
  },
  {
    id: 'CA002',
    title: 'Boil Water Advisory',
    description: 'Precautionary boil water notice issued due to pipeline maintenance work.',
    location: 'MG Road Area, Bangalore',
    severity: 'medium',
    type: 'boil-water-advisory',
    issuedBy: 'Municipal Corporation',
    timestamp: '2025-09-22 09:00',
    estimatedAffected: 1250,
    status: 'active',
    actionTaken: 'Boil water for 3 minutes before consumption',
    expectedResolution: '2025-09-23'
  },
  {
    id: 'CA003',
    title: 'Health Alert - Stomach Illness Reports',
    description: 'Increased reports of gastroenteritis in the area. Practice good hygiene and drink safe water.',
    location: 'Andheri, Mumbai, Maharashtra',
    severity: 'high',
    type: 'health-alert',
    issuedBy: 'Public Health Department',
    timestamp: '2025-09-21 16:45',
    estimatedAffected: 890,
    status: 'monitoring',
    actionTaken: 'Health camps set up, water testing intensified',
    expectedResolution: '2025-09-28'
  },
  {
    id: 'CA004',
    title: 'Water Supply Restoration',
    description: 'Normal water supply has been restored to all areas after maintenance completion.',
    location: 'Electronics City, Bangalore',
    severity: 'low',
    type: 'supply-restoration',
    issuedBy: 'Water Board',
    timestamp: '2025-09-21 11:30',
    estimatedAffected: 5670,
    status: 'resolved',
    actionTaken: 'Supply fully restored, quality tested and confirmed safe',
    expectedResolution: 'Completed'
  },
  {
    id: 'CA005',
    title: 'Preventive Chlorination Notice',
    description: 'Scheduled chlorination of water distribution system. Temporary chlorine odor expected.',
    location: 'Rajkot Municipal Area',
    severity: 'low',
    type: 'maintenance-notice',
    issuedBy: 'Water Treatment Plant',
    timestamp: '2025-09-20 08:00',
    estimatedAffected: 45000,
    status: 'completed',
    actionTaken: 'Chlorination completed, water safe for consumption',
    expectedResolution: 'Completed'
  }
];

const alertStats = {
  totalAlerts: 156,
  activeAlerts: 12,
  criticalAlerts: 3,
  healthAlerts: 8,
  waterAlerts: 9,
  resolvedToday: 4
};

export default function CommunityAlertsPage() {
  return (
    <DashboardLayout userType="communityUser">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Community Alerts</h1>
            <p className="text-gray-600 mt-1">Stay informed about water quality and health alerts in your area</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-red-50 text-red-700">
              <Bell className="w-4 h-4 mr-1" />
              {alertStats.activeAlerts} Active Alerts
            </Badge>
            <Button variant="outline">
              <Bell className="w-4 h-4 mr-2" />
              Notification Settings
            </Button>
          </div>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertStats.totalAlerts}</div>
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
              <p className="text-xs text-muted-foreground">Current alerts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-700" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700">{alertStats.criticalAlerts}</div>
              <p className="text-xs text-muted-foreground">High priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Alerts</CardTitle>
              <Heart className="h-4 w-4 text-pink-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-pink-600">{alertStats.healthAlerts}</div>
              <p className="text-xs text-muted-foreground">Health related</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Water Alerts</CardTitle>
              <Droplets className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{alertStats.waterAlerts}</div>
              <p className="text-xs text-muted-foreground">Water quality</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{alertStats.resolvedToday}</div>
              <p className="text-xs text-muted-foreground">Issues resolved</p>
            </CardContent>
          </Card>
        </div>

        {/* Critical Alerts Banner */}
        {alertStats.criticalAlerts > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-red-900">Critical Alert Active</h3>
                  <p className="text-red-700">
                    There are {alertStats.criticalAlerts} critical water quality or health alerts in your area. 
                    Please review them immediately and take necessary precautions.
                  </p>
                </div>
                <Button variant="destructive">
                  View Critical Alerts
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Alerts List */}
        <Card>
          <CardHeader>
            <CardTitle>Community Alert Center</CardTitle>
            <CardDescription>Stay updated with the latest water and health alerts affecting your area</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="active" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="active">Active Alerts</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="water">Water Quality</TabsTrigger>
                <TabsTrigger value="health">Health</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-6 space-y-4">
                {mockAlerts.filter(alert => alert.status === 'active' || alert.status === 'monitoring').map((alert) => (
                  <Card key={alert.id} className={`${
                    alert.severity === 'critical' ? 'border-red-200 bg-red-50' :
                    alert.severity === 'high' ? 'border-orange-200 bg-orange-50' :
                    alert.severity === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                    'border-blue-200 bg-blue-50'
                  }`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge 
                              variant={alert.severity === 'critical' ? 'destructive' : 
                                     alert.severity === 'high' ? 'secondary' : 
                                     alert.severity === 'medium' ? 'outline' : 'default'}
                              className={
                                alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                                alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                                alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                              }
                            >
                              {alert.severity.toUpperCase()}
                            </Badge>
                            <Badge variant="outline">
                              {alert.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </Badge>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{alert.title}</h3>
                          <p className="text-gray-700 mb-3">{alert.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-gray-400" />
                              <span>{alert.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-gray-400" />
                              <span>{alert.timestamp}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="w-4 h-4 text-gray-400" />
                              <span>{alert.estimatedAffected.toLocaleString()} people affected</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Bell className="w-4 h-4 text-gray-400" />
                              <span>Issued by: {alert.issuedBy}</span>
                            </div>
                          </div>
                          
                          <div className="mt-4 p-3 bg-white/60 rounded-lg">
                            <p className="text-sm"><strong>Action Taken:</strong> {alert.actionTaken}</p>
                            <p className="text-sm mt-1"><strong>Expected Resolution:</strong> {alert.expectedResolution}</p>
                          </div>
                        </div>
                        
                        <div className="ml-4 flex flex-col space-y-2">
                          <Button variant="outline" size="sm">
                            Share Alert
                          </Button>
                          <Button variant="outline" size="sm">
                            Get Updates
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="critical" className="mt-6">
                <div className="space-y-4">
                  {mockAlerts.filter(alert => alert.severity === 'critical').map((alert) => (
                    <Card key={alert.id} className="border-red-200 bg-red-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center space-x-4">
                          <AlertTriangle className="w-8 h-8 text-red-600" />
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-red-900">{alert.title}</h3>
                            <p className="text-red-700">{alert.description}</p>
                            <p className="text-red-600 text-sm mt-2">
                              Location: {alert.location} | Affected: {alert.estimatedAffected.toLocaleString()} people
                            </p>
                          </div>
                          <Badge variant="destructive">CRITICAL</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="resolved" className="mt-6">
                <div className="space-y-4">
                  {mockAlerts.filter(alert => alert.status === 'resolved' || alert.status === 'completed').map((alert) => (
                    <Card key={alert.id} className="border-green-200 bg-green-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center space-x-4">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-green-900">{alert.title}</h3>
                            <p className="text-green-700">{alert.description}</p>
                            <p className="text-green-600 text-sm mt-2">
                              Resolved: {alert.expectedResolution} | Location: {alert.location}
                            </p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">RESOLVED</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900">Emergency Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <h4 className="font-semibold text-orange-900">Health Emergency</h4>
                <p className="text-2xl font-bold text-orange-700">108</p>
                <p className="text-sm text-orange-600">Medical Emergency Services</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-orange-900">Water Board Emergency</h4>
                <p className="text-2xl font-bold text-orange-700">1916</p>
                <p className="text-sm text-orange-600">Water Supply Complaints</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-orange-900">Pollution Control</h4>
                <p className="text-2xl font-bold text-orange-700">1800-11-0031</p>
                <p className="text-sm text-orange-600">Environmental Emergencies</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}