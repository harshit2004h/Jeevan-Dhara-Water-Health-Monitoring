"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Droplets, Camera, MapPin, Upload, Send, AlertTriangle, CheckCircle } from 'lucide-react';

const waterSources = [
  { id: 1, name: 'Municipal Tap Water', type: 'municipal' },
  { id: 2, name: 'Borewell/Tubewell', type: 'borewell' },
  { id: 3, name: 'Community Well', type: 'well' },
  { id: 4, name: 'River/Stream', type: 'surface' },
  { id: 5, name: 'Lake/Pond', type: 'surface' },
  { id: 6, name: 'Handpump', type: 'handpump' },
  { id: 7, name: 'Packaged/Bottled Water', type: 'packaged' },
  { id: 8, name: 'Other', type: 'other' },
];

const testParameters = [
  { id: 'color', label: 'Color', type: 'select', options: ['Clear', 'Slightly Yellow', 'Brown', 'Greenish', 'Other'] },
  { id: 'odor', label: 'Odor', type: 'select', options: ['None', 'Chlorine', 'Musty', 'Fishy', 'Chemical', 'Rotten'] },
  { id: 'taste', label: 'Taste', type: 'select', options: ['Normal', 'Salty', 'Metallic', 'Bitter', 'Sweet', 'Chemical'] },
  { id: 'turbidity', label: 'Clarity', type: 'select', options: ['Crystal Clear', 'Slightly Cloudy', 'Cloudy', 'Very Turbid'] },
  { id: 'ph', label: 'pH Level (if known)', type: 'number', placeholder: '6.5 - 8.5' },
  { id: 'tds', label: 'TDS (ppm) (if known)', type: 'number', placeholder: 'e.g., 300' },
];

export default function ReportWaterQualityPage() {
  return (
    <DashboardLayout userType="communityUser">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Report Water Quality</h1>
            <p className="text-gray-600 mt-1">Help monitor community water safety by reporting water quality issues</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              <Droplets className="w-4 h-4 mr-1" />
              Community Contribution
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Droplets className="w-5 h-5 text-blue-600" />
                  <span>Water Quality Report Form</span>
                </CardTitle>
                <CardDescription>
                  Please provide detailed information about the water source and its quality
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="location" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="location">Location</TabsTrigger>
                    <TabsTrigger value="source">Water Source</TabsTrigger>
                    <TabsTrigger value="quality">Quality Tests</TabsTrigger>
                    <TabsTrigger value="submit">Submit Report</TabsTrigger>
                  </TabsList>

                  <TabsContent value="location" className="space-y-4 mt-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Location Address</label>
                        <Textarea 
                          placeholder="Enter the detailed address of the water source..."
                          className="min-h-20"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">State</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select State" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="maharashtra">Maharashtra</SelectItem>
                              <SelectItem value="delhi">Delhi</SelectItem>
                              <SelectItem value="karnataka">Karnataka</SelectItem>
                              <SelectItem value="gujarat">Gujarat</SelectItem>
                              <SelectItem value="rajasthan">Rajasthan</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">District</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select District" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mumbai">Mumbai</SelectItem>
                              <SelectItem value="pune">Pune</SelectItem>
                              <SelectItem value="nagpur">Nagpur</SelectItem>
                              <SelectItem value="nashik">Nashik</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Latitude (Optional)</label>
                          <Input placeholder="e.g., 19.0760" />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Longitude (Optional)</label>
                          <Input placeholder="e.g., 72.8777" />
                        </div>
                      </div>

                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        <MapPin className="w-4 h-4 mr-2" />
                        Get Current Location
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="source" className="space-y-4 mt-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Water Source Type</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select water source type" />
                          </SelectTrigger>
                          <SelectContent>
                            {waterSources.map((source) => (
                              <SelectItem key={source.id} value={source.id.toString()}>
                                {source.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">Source Description</label>
                        <Textarea 
                          placeholder="Describe the water source (e.g., depth, age, maintenance status)..."
                          className="min-h-20"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Primary Use</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select primary use" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="drinking">Drinking Water</SelectItem>
                              <SelectItem value="cooking">Cooking</SelectItem>
                              <SelectItem value="bathing">Bathing</SelectItem>
                              <SelectItem value="irrigation">Irrigation</SelectItem>
                              <SelectItem value="livestock">Livestock</SelectItem>
                              <SelectItem value="industrial">Industrial</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">People Served</label>
                          <Input placeholder="Approximate number of people" type="number" />
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="quality" className="space-y-4 mt-6">
                    <div className="space-y-4">
                      {testParameters.map((param) => (
                        <div key={param.id}>
                          <label className="text-sm font-medium mb-2 block">{param.label}</label>
                          {param.type === 'select' ? (
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder={`Select ${param.label.toLowerCase()}`} />
                              </SelectTrigger>
                              <SelectContent>
                                {param.options?.map((option) => (
                                  <SelectItem key={option} value={option.toLowerCase().replace(' ', '-')}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : (
                            <Input 
                              type={param.type}
                              placeholder={param.placeholder}
                            />
                          )}
                        </div>
                      ))}

                      <div>
                        <label className="text-sm font-medium mb-2 block">Additional Observations</label>
                        <Textarea 
                          placeholder="Any other observations about water quality (visible contamination, algae, oil film, etc.)..."
                          className="min-h-20"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">Upload Photos (Optional)</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-500 mb-2">
                            Upload photos of the water source and water samples
                          </p>
                          <Button variant="outline" size="sm">
                            <Upload className="w-4 h-4 mr-2" />
                            Choose Files
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="submit" className="space-y-4 mt-6">
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-semibold text-blue-900 mb-2">Report Summary</h3>
                        <p className="text-sm text-blue-700">
                          Please review your report details before submitting. Your contribution helps protect community health.
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm">Location information provided</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm">Water source details completed</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm">Quality assessment submitted</span>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">Contact Information (Optional)</label>
                        <Input placeholder="Phone number for follow-up" />
                        <p className="text-xs text-gray-500 mt-1">
                          In case health officials need to contact you for additional information
                        </p>
                      </div>

                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        <Send className="w-4 h-4 mr-2" />
                        Submit Water Quality Report
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Reporting Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Be Accurate</p>
                    <p className="text-xs text-gray-500">Provide precise location and honest observations</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Safety First</p>
                    <p className="text-xs text-gray-500">Don't drink suspicious water while testing</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Camera className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Document Issues</p>
                    <p className="text-xs text-gray-500">Photos help officials understand problems better</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Emergency Reporting</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    For immediate health hazards or contamination emergencies:
                  </p>
                  <Button variant="destructive" className="w-full">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Report Emergency
                  </Button>
                  <p className="text-xs text-gray-500">
                    Emergency reports are immediately forwarded to local health authorities
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">0</div>
                    <div className="text-sm text-gray-500">Reports Submitted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">0</div>
                    <div className="text-sm text-gray-500">People Helped</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}