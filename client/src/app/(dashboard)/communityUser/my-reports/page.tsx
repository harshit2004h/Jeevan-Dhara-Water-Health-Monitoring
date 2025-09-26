"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import SymptomReportForm from '@/components/SymptomReportForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Activity, 
  Heart, 
  Shield, 
  TrendingUp, 
  CheckCircle, 
  FileText, 
  Clock, 
  Phone, 
  AlertTriangle,
  Users,
  MapPin,
  Calendar,
  Eye,
  Download,
  Filter
} from 'lucide-react';

const healthStats = [
  { 
    label: 'Community Reports', 
    value: '1,247', 
    trend: '+12%', 
    icon: FileText, 
    color: 'text-blue-600',
    bgColor: 'bg-blue-50' 
  },
  { 
    label: 'Active Cases', 
    value: '89', 
    trend: '-5%', 
    icon: Activity, 
    color: 'text-orange-600',
    bgColor: 'bg-orange-50' 
  },
  { 
    label: 'Resolved Cases', 
    value: '1,158', 
    trend: '+18%', 
    icon: CheckCircle, 
    color: 'text-green-600',
    bgColor: 'bg-green-50' 
  },
  { 
    label: 'Response Time', 
    value: '2.3h', 
    trend: '-15%', 
    icon: Clock, 
    color: 'text-purple-600',
    bgColor: 'bg-purple-50' 
  },
];

const healthTips = [
  {
    title: 'Stay Hydrated',
    description: 'Drink clean, safe water regularly. Avoid water from unknown sources.',
    icon: '💧',
    priority: 'high'
  },
  {
    title: 'Report Early',
    description: 'Early symptom reporting helps prevent disease spread in the community.',
    icon: '⚡',
    priority: 'high'
  },
  {
    title: 'Follow Guidelines',
    description: 'Follow health official recommendations and treatment plans.',
    icon: '📋',
    priority: 'medium'
  },
  {
    title: 'Community Care',
    description: 'Share health information responsibly to help your neighbors.',
    icon: '🤝',
    priority: 'medium'
  },
];

const emergencyContacts = [
  { service: 'National Emergency', number: '108', available: '24/7' },
  { service: 'Health Helpline', number: '104', available: '24/7' },
  { service: 'Local Health Office', number: '1800-xxx-xxxx', available: '9 AM - 6 PM' },
];

export default function HealthReportPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleReportSuccess = () => {
    console.log("Health report submitted successfully!");
    setIsDialogOpen(false); // Close the dialog after successful submission
    // You can add toast notification here
  };

  return (
    <DashboardLayout userType="communityUser">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Symptom Report</h1>
            <p className="text-gray-600 mt-1">
              Report your health symptoms to help monitor community health and get AI-powered health assessments
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Heart className="w-4 h-4 mr-1" />
              Community Health Portal
            </Badge>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              <Shield className="w-4 h-4 mr-1" />
              AI Powered
            </Badge>
          </div>
        </div>

        {/* Health Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {healthStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-700">{stat.label}</CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <IconComponent className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <p className="text-xs text-muted-foreground flex items-center">
                    <TrendingUp className="inline w-3 h-3 mr-1 text-green-600" />
                    {stat.trend} from last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Form - Takes 3 columns */}
          <div className="lg:col-span-3">
            <SymptomReportForm onSubmitSuccess={handleReportSuccess} />
          </div>
          
          {/* Sidebar - Takes 1 column */}
          <div className="space-y-6">
            {/* Health Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-blue-600" />
                  Health Tips
                </CardTitle>
                <CardDescription>Important health guidelines for your community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {healthTips.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="text-2xl">{tip.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">{tip.title}</p>
                        {tip.priority === 'high' && (
                          <Badge variant="destructive" className="text-xs">High</Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{tip.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Phone className="w-5 h-5 mr-2 text-red-600" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>Quick access to health emergency services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{contact.service}</p>
                        <p className="text-xs text-gray-500">{contact.available}</p>
                      </div>
                      <Button 
                        variant={index === 0 ? "destructive" : "outline"} 
                        size="sm"
                        className="text-xs"
                      >
                        <Phone className="w-3 h-3 mr-1" />
                        {contact.number}
                      </Button>
                    </div>
                  </div>
                ))}
                <div className="pt-2 border-t">
                  <p className="text-xs text-gray-500 text-center">
                    For severe symptoms, call immediately
                  </p>
                </div>
              </CardContent>
            </Card>
            {/* Prevention Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  Prevention Guidelines
                </CardTitle>
                <CardDescription>Follow these steps to stay healthy</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Drink Safe Water</p>
                    <p className="text-xs text-gray-600">Use boiled or purified water for drinking and cooking</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Maintain Hygiene</p>
                    <p className="text-xs text-gray-600">Wash hands frequently with soap and clean water</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Report Early</p>
                    <p className="text-xs text-gray-600">Don't delay reporting symptoms to health authorities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Stay Informed</p>
                    <p className="text-xs text-gray-600">Follow local health advisories and guidelines</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Historical Reports Table */}
        <Card className="shadow-lg border-0 mt-8">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Clock className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800">
                    Your Previous Reports
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Track your water quality reports and their status
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/50">
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">Report ID</TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">Date Submitted</TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">Location</TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">Issue Type</TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">Severity</TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700 px-6 py-4">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="hover:bg-gray-50/50 transition-colors">
                    <TableCell className="px-6 py-4 font-medium text-blue-600">#WQ-2024-001</TableCell>
                    <TableCell className="px-6 py-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        Jan 15, 2024
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">Sector 15, Noida</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-700">Contamination</TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-red-700 font-medium">High</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Resolved
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-gray-50/50 transition-colors">
                    <TableCell className="px-6 py-4 font-medium text-blue-600">#WQ-2024-002</TableCell>
                    <TableCell className="px-6 py-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        Jan 18, 2024
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">Sector 22, Noida</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-700">Taste Issues</TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-yellow-700 font-medium">Medium</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <Clock className="w-3 h-3 mr-1" />
                        In Progress
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-gray-50/50 transition-colors">
                    <TableCell className="px-6 py-4 font-medium text-blue-600">#WQ-2024-003</TableCell>
                    <TableCell className="px-6 py-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        Jan 22, 2024
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">Sector 18, Noida</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-700">Low Pressure</TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-700 font-medium">Low</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        Pending
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-gray-50/50 transition-colors">
                    <TableCell className="px-6 py-4 font-medium text-blue-600">#WQ-2024-004</TableCell>
                    <TableCell className="px-6 py-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        Jan 25, 2024
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">Sector 12, Noida</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-700">Odor Issues</TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-red-700 font-medium">High</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <Clock className="w-3 h-3 mr-1" />
                        In Progress
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-gray-50/50 transition-colors">
                    <TableCell className="px-6 py-4 font-medium text-blue-600">#WQ-2024-005</TableCell>
                    <TableCell className="px-6 py-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        Jan 28, 2024
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">Sector 8, Noida</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-700">Color Change</TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-yellow-700 font-medium">Medium</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Resolved
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination or Load More */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
              <p className="text-sm text-gray-600">
                Showing 5 of 12 reports
              </p>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm" className="bg-blue-600 text-white border-blue-600 hover:bg-blue-700">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}