"use client";
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Droplets,
  AlertTriangle,
  Heart,
  MapPin,
  Camera,
  FileText,
  Phone,
  Shield,
  Activity,
  Clock,
  CheckCircle,
  Users,
  Bell,
  Plus,
  TrendingUp,
} from 'lucide-react';

export default function CommunityUserDashboard() {
  return (
    <DashboardLayout userType="communityUser" userName="Rajesh Kumar" userEmail="rajesh.kumar@email.com">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Community Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Report water issues, stay informed about your community's health
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-2">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Report Issue
            </Button>
            <Button variant="outline">
              <Bell className="w-4 h-4 mr-2" />
              Alerts
            </Button>
          </div>
        </div>

        {/* Quick Report Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-900">
                <Camera className="w-5 h-5 mr-2" />
                Quick Water Quality Report
              </CardTitle>
              <CardDescription className="text-blue-700">
                Help your community by reporting water quality issues in your area
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-20 flex-col space-y-2 bg-red-100 hover:bg-red-200 text-red-700 border-red-300">
                  <AlertTriangle className="w-6 h-6" />
                  <span className="text-sm font-medium">Contaminated Water</span>
                </Button>
                <Button className="h-20 flex-col space-y-2 bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-300">
                  <Droplets className="w-6 h-6" />
                  <span className="text-sm font-medium">Bad Taste/Smell</span>
                </Button>
                <Button className="h-20 flex-col space-y-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 border-yellow-300">
                  <Activity className="w-6 h-6" />
                  <span className="text-sm font-medium">No Water Supply</span>
                </Button>
              </div>
              <div className="mt-4 flex space-x-2">
                <Button variant="outline" className="flex-1">
                  <Camera className="w-4 h-4 mr-2" />
                  Upload Photo
                </Button>
                <Button variant="outline" className="flex-1">
                  <MapPin className="w-4 h-4 mr-2" />
                  Add Location
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Community Health Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2 text-green-500" />
                Your Area Status
              </CardTitle>
              <CardDescription>Health status in your neighborhood</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Water Quality</span>
                <Badge variant="secondary" className="bg-green-100 text-green-700">Good</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Health Risk</span>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">Low</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Active Reports</span>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">3 Today</Badge>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-gray-500 mb-2">Last Updated: 2 hours ago</p>
                <Button variant="outline" size="sm" className="w-full">
                  <MapPin className="w-4 h-4 mr-2" />
                  View Area Map
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Alerts and My Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Community Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                Community Alerts
              </CardTitle>
              <CardDescription>Important health and safety notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-red-900">Water Contamination Alert</p>
                      <p className="text-sm text-red-600">Sector 12 - Boil water before drinking</p>
                      <p className="text-xs text-red-500 mt-1">2 hours ago</p>
                    </div>
                    <Badge variant="destructive" className="text-xs">Critical</Badge>
                  </div>
                </div>
                
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-blue-900">Health Camp Notice</p>
                      <p className="text-sm text-blue-600">Free health checkup - Community Center</p>
                      <p className="text-xs text-blue-500 mt-1">1 day ago</p>
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">Info</Badge>
                  </div>
                </div>
                
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-green-900">Water Quality Improved</p>
                      <p className="text-sm text-green-600">Sector 8 - Safe for consumption</p>
                      <p className="text-xs text-green-500 mt-1">2 days ago</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">Good</Badge>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                View All Alerts
              </Button>
            </CardContent>
          </Card>

          {/* My Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-500" />
                My Reports
              </CardTitle>
              <CardDescription>Track your submitted water quality reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="font-medium">Water Contamination</p>
                      <p className="text-sm text-gray-600">Reported 3 days ago</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">Resolved</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="font-medium">Bad Taste in Water</p>
                      <p className="text-sm text-gray-600">Reported 1 day ago</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">In Review</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Activity className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-medium">Low Water Pressure</p>
                      <p className="text-sm text-gray-600">Reported today</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">New</Badge>
                </div>
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                <FileText className="w-4 h-4 mr-2" />
                View Report History
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Health Resources and Emergency Contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Health Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2 text-red-500" />
                Health Resources
              </CardTitle>
              <CardDescription>Important health information and tips</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Droplets className="w-4 h-4 mr-2" />
                Water Safety Tips
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Disease Prevention
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Activity className="w-4 h-4 mr-2" />
                First Aid Guide
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Community Support
              </Button>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-green-500" />
                Emergency Contacts
              </CardTitle>
              <CardDescription>Quick access to emergency services</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full bg-red-600 hover:bg-red-700">
                <Phone className="w-4 h-4 mr-2" />
                Emergency: 108
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Heart className="w-4 h-4 mr-2" />
                Health Helpline: 104
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Droplets className="w-4 h-4 mr-2" />
                Water Authority: 1916
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Local Health Officer
              </Button>
            </CardContent>
          </Card>

          {/* Nearby Facilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                Nearby Facilities
              </CardTitle>
              <CardDescription>Health facilities and services near you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Primary Health Center</span>
                <span className="text-xs text-gray-500">0.5 km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Water Testing Lab</span>
                <span className="text-xs text-gray-500">1.2 km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">District Hospital</span>
                <span className="text-xs text-gray-500">3.8 km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Pharmacy</span>
                <span className="text-xs text-gray-500">0.3 km</span>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-3">
                <MapPin className="w-4 h-4 mr-2" />
                View on Map
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Community Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
              Community Impact
            </CardTitle>
            <CardDescription>See how your reports are making a difference</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-gray-600">Reports Submitted</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">8</div>
                <div className="text-sm text-gray-600">Issues Resolved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">245</div>
                <div className="text-sm text-gray-600">People Helped</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">95%</div>
                <div className="text-sm text-gray-600">Community Health Score</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
