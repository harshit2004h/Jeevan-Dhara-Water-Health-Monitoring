"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Play,
  Download,
  Clock,
  Search,
  AlertTriangle,
  Droplets,
  Heart,
  Shield,
  FileText,
  Video,
  BookOpen,
  TestTube,
  Activity,
  Smartphone,
  Siren
} from 'lucide-react';

const trainingVideos = [
  {
    id: 1,
    title: "Water Quality Testing Fundamentals",
    description: "Learn the basics of water quality testing, including pH measurement and contamination detection.",
    duration: "15 minutes",
    icon: Droplets,
    category: "Water Testing",
    videoUrl: "#",
    materials: ["Field Guide PDF", "Testing Checklist"]
  },
  {
    id: 2,
    title: "Community Health Data Collection",
    description: "Learn techniques for collecting accurate health data from community members.",
    duration: "12 minutes", 
    icon: Heart,
    category: "Health Data",
    videoUrl: "#",
    materials: ["Data Forms", "Ethics Guide"]
  },
  {
    id: 3,
    title: "Emergency Response Protocols",
    description: "Essential emergency response procedures for water contamination incidents.",
    duration: "18 minutes",
    icon: Shield,
    category: "Emergency Response",
    videoUrl: "#",
    materials: ["Emergency Handbook", "Response Checklists"]
  },
  {
    id: 4,
    title: "Digital Tools for Field Work",
    description: "Learn to use mobile apps and digital tools for efficient data collection.",
    duration: "10 minutes",
    icon: FileText,
    category: "Digital Tools",
    videoUrl: "#",
    materials: ["App Tutorial", "Quick Reference"]
  }
];

const trainingTips = [
  {
    title: "Water Sample Collection",
    content: "Always collect water samples from the middle of the water body, at least 30cm below the surface to avoid surface contamination.",
    icon: "💧",
    category: "Water Testing"
  },
  {
    title: "Community Engagement",
    content: "Build trust with community members by explaining the purpose of data collection and how it benefits their health.",
    icon: "🤝",
    category: "Communication"
  },
  {
    title: "Data Accuracy",
    content: "Double-check all measurements and entries before submitting. Accurate data is crucial for community health decisions.",
    icon: "📊",
    category: "Data Quality"
  },
  {
    title: "Safety First",
    content: "Always wear protective equipment when handling water samples and follow safety protocols in the field.",
    icon: "🛡️",
    category: "Safety"
  },
  {
    title: "Cultural Sensitivity",
    content: "Respect local customs and traditions when working in different communities. Adapt your approach accordingly.",
    icon: "🌍",
    category: "Community Relations"
  },
  {
    title: "Equipment Maintenance",
    content: "Keep testing equipment clean and calibrated. Regular maintenance ensures reliable results.",
    icon: "🔧",
    category: "Equipment"
  }
];

const certifications = [
  {
    name: "Certified Water Quality Volunteer",
    description: "Complete all water testing modules and pass the certification exam",
    progress: 60,
    status: "in_progress",
    requirements: ["Complete 4 water testing modules", "Pass practical assessment", "Submit 10 field reports"]
  },
  {
    name: "Community Health Data Specialist",
    description: "Master health data collection and analysis techniques",
    progress: 30,
    status: "in_progress",
    requirements: ["Complete health data modules", "Demonstrate interview skills", "Pass ethics assessment"]
  },
  {
    name: "Emergency Response Volunteer",
    description: "Qualified to handle health and water emergencies",
    progress: 0,
    status: "locked",
    requirements: ["Complete emergency modules", "First aid certification", "Pass simulation test"]
  }
];

export default function VolunteerTrainingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredVideos = trainingVideos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || video.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout userType="volunteer">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Training Resources</h1>
            <p className="mt-2 text-gray-600">
              Watch training videos and learn essential skills for field work
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Materials
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <BookOpen className="w-4 h-4 mr-2" />
              All Resources
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Training Videos</CardTitle>
                <CardDescription>Watch instructional videos to improve your field skills</CardDescription>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input 
                    placeholder="Search videos..." 
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="Water Testing">Water Testing</option>
                  <option value="Health Data">Health Data</option>
                  <option value="Emergency Response">Emergency Response</option>
                  <option value="Digital Tools">Digital Tools</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVideos.map((video) => {
                const IconComponent = video.icon;
                return (
                  <Card key={video.id} className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <IconComponent className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{video.title}</CardTitle>
                            <Badge variant="outline" className="mt-1">
                              {video.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{video.description}</p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{video.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Video className="h-4 w-4" />
                          <span>Video Tutorial</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Materials:</p>
                        <div className="flex flex-wrap gap-1">
                          {video.materials.map((material, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {material}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button className="flex-1">
                          <Play className="w-4 h-4 mr-2" />
                          Watch Video
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Training Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
              Essential Field Tips
            </CardTitle>
            <CardDescription>Quick reference tips for effective field work</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trainingTips.map((tip, index) => (
                <Card key={index} className="bg-gray-50 border-none">
                  <CardContent className="pt-4">
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{tip.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">{tip.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{tip.content}</p>
                        <Badge variant="outline" className="text-xs">
                          {tip.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resource Downloads */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Download className="w-5 h-5 mr-2 text-green-600" />
              Downloadable Resources
            </CardTitle>
            <CardDescription>Download guides and references for offline use</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors">
                <CardContent className="pt-6 text-center">
                  <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <h4 className="font-medium mb-1">Field Manual</h4>
                  <p className="text-sm text-gray-600 mb-3">Complete guide for field operations</p>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors">
                <CardContent className="pt-6 text-center">
                  <Shield className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <h4 className="font-medium mb-1">Safety Guidelines</h4>
                  <p className="text-sm text-gray-600 mb-3">Essential safety protocols</p>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors">
                <CardContent className="pt-6 text-center">
                  <Droplets className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <h4 className="font-medium mb-1">Testing Checklist</h4>
                  <p className="text-sm text-gray-600 mb-3">Step-by-step testing procedures</p>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors">
                <CardContent className="pt-6 text-center">
                  <Heart className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <h4 className="font-medium mb-1">Health Forms</h4>
                  <p className="text-sm text-gray-600 mb-3">Data collection templates</p>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}