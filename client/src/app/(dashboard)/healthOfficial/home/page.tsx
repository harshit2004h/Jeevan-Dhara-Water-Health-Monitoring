"use client";
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
} from 'lucide-react';

export default function HealthOfficialDashboard() {
  return (
    <DashboardLayout userType="healthOfficial" userName="Dr. Priya Sharma" userEmail="dr.priya@health.gov.in">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Official Dashboard</h1>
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
              <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">247</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12 new today
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recovery Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">87.3%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +2.1% this week
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Interventions</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">34</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  8 active programs
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Risk Areas</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">12</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  3 critical zones
                </span>
              </p>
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
              <CardDescription>Track and allocate medical resources efficiently</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Medical Staff */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-blue-900">Medical Staff</h4>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">24/7 Available</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-blue-700">Doctors:</span>
                      <span className="font-medium">12 Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">Nurses:</span>
                      <span className="font-medium">28 Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">Specialists:</span>
                      <span className="font-medium">8 Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">Paramedics:</span>
                      <span className="font-medium">15 Available</span>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                    <Users className="w-4 h-4 mr-2" />
                    Manage Staff Allocation
                  </Button>
                </div>

                {/* Medical Supplies */}
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-green-900">Medical Supplies</h4>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">Well Stocked</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-green-700">ORS Packets</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full">
                          <div className="w-14 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-xs">87%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-green-700">Antibiotics</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full">
                          <div className="w-10 h-2 bg-yellow-500 rounded-full"></div>
                        </div>
                        <span className="text-xs">65%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-green-700">IV Fluids</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full">
                          <div className="w-12 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-xs">75%</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-3 border-green-300 text-green-700 hover:bg-green-50">
                    <Stethoscope className="w-4 h-4 mr-2" />
                    Request Supplies
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Disease Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-red-500" />
                Disease Tracking & Trends
              </CardTitle>
              <CardDescription>Monitor disease patterns and outbreaks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-red-900">Cholera Cases</p>
                      <p className="text-sm text-red-600">Waterborne disease outbreak</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-red-600">23</p>
                      <p className="text-xs text-red-500">+5 today</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-orange-900">Diarrhea Cases</p>
                      <p className="text-sm text-orange-600">Acute gastroenteritis</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-orange-600">156</p>
                      <p className="text-xs text-orange-500">+12 today</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-yellow-900">Typhoid Cases</p>
                      <p className="text-sm text-yellow-600">Bacterial infection</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-yellow-600">8</p>
                      <p className="text-xs text-yellow-500">+1 today</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-blue-900">Hepatitis A</p>
                      <p className="text-sm text-blue-600">Viral liver infection</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-600">3</p>
                      <p className="text-xs text-blue-500">No change</p>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Disease Analytics
                </Button>
              </div>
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
              <CardDescription>Track ongoing public health programs and their effectiveness</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="font-medium text-green-900">Water Purification Campaign</p>
                      <p className="text-sm text-green-600">Sector 12, Delhi - 500 households covered</p>
                      <p className="text-xs text-green-500">Started 5 days ago</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="bg-green-100 text-green-700">Active</Badge>
                    <p className="text-xs text-green-500 mt-1">85% Complete</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-blue-900">Health Screening Camp</p>
                      <p className="text-sm text-blue-600">Zone 4, Mumbai - Free health checkups</p>
                      <p className="text-xs text-blue-500">Started 2 days ago</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">In Progress</Badge>
                    <p className="text-xs text-blue-500 mt-1">60% Complete</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    <div>
                      <p className="font-medium text-orange-900">Emergency Response</p>
                      <p className="text-sm text-orange-600">Pune District - Cholera outbreak containment</p>
                      <p className="text-xs text-orange-500">Started today</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700">Emergency</Badge>
                    <p className="text-xs text-orange-500 mt-1">25% Complete</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex space-x-2">
                <Button className="flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  New Intervention
                </Button>
                <Button variant="outline" className="flex-1">
                  <FileText className="w-4 h-4 mr-2" />
                  View All Programs
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Priority Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                Priority Actions
              </CardTitle>
              <CardDescription>Urgent tasks requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center space-x-2 mb-2">
                  <XCircle className="w-4 h-4 text-red-500" />
                  <span className="font-medium text-red-900 text-sm">Critical</span>
                </div>
                <p className="text-sm text-red-700">Deploy medical team to Sector 12 for cholera outbreak</p>
                <Button size="sm" className="w-full mt-2 bg-red-600 hover:bg-red-700">
                  <Heart className="w-3 h-3 mr-1" />
                  Deploy Now
                </Button>
              </div>

              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="font-medium text-orange-900 text-sm">High</span>
                </div>
                <p className="text-sm text-orange-700">Review water quality reports from Zone 4</p>
                <Button size="sm" variant="outline" className="w-full mt-2 border-orange-300 text-orange-700 hover:bg-orange-50">
                  <Droplets className="w-3 h-3 mr-1" />
                  Review Reports
                </Button>
              </div>

              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Activity className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium text-yellow-900 text-sm">Medium</span>
                </div>
                <p className="text-sm text-yellow-700">Update intervention progress reports</p>
                <Button size="sm" variant="outline" className="w-full mt-2 border-yellow-300 text-yellow-700 hover:bg-yellow-50">
                  <FileText className="w-3 h-3 mr-1" />
                  Update Reports
                </Button>
              </div>

              <Button variant="outline" className="w-full">
                View All Tasks
              </Button>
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
            <CardDescription>Track the effectiveness of health programs and resource allocation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">92%</div>
                <div className="text-sm text-green-700 font-medium">Success Rate</div>
                <div className="text-xs text-green-600">Health Interventions</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">2.3 days</div>
                <div className="text-sm text-blue-700 font-medium">Avg Response Time</div>
                <div className="text-xs text-blue-600">Emergency Cases</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">15,847</div>
                <div className="text-sm text-purple-700 font-medium">People Reached</div>
                <div className="text-xs text-purple-600">This Month</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">₹12.5L</div>
                <div className="text-sm text-orange-700 font-medium">Budget Utilized</div>
                <div className="text-xs text-orange-600">Current Quarter</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
