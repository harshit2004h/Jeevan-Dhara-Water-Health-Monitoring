"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Database, 
  MapPin, 
  Calendar,
  Clock,
  CheckCircle,
  Search,
  Filter,
  Download,
  Plus,
  Upload,
  TrendingUp,
  Users,
  Smartphone,
  Camera,
  FileText,
  BarChart3
} from 'lucide-react';

const mockDataCollection = [
  {
    id: 'DC001',
    type: 'water-quality',
    title: 'Municipal Water Quality Assessment',
    location: 'Ward 15, Mumbai Municipal Corporation',
    coordinates: '19.0760, 72.8777',
    collectedBy: 'Volunteer Team Alpha',
    collectedAt: '2025-09-22T10:30:00Z',
    status: 'validated',
    priority: 'high',
    dataPoints: {
      samples: 25,
      households: 18,
      photos: 45,
      surveys: 22,
      gpsPoints: 25
    },
    qualityMetrics: {
      accuracy: 94,
      completeness: 89,
      consistency: 96,
      timeliness: 92
    },
    findings: {
      safeWaterSources: 15,
      contaminatedSources: 3,
      infrastructureIssues: 7,
      healthConcerns: 4
    },
    deviceInfo: {
      appVersion: '2.1.3',
      deviceModel: 'Samsung Galaxy A52',
      connectivity: 'online',
      batteryLevel: 78
    },
    validatedBy: 'Regional Supervisor',
    validatedAt: '2025-09-22T14:20:00Z'
  },
  {
    id: 'DC002',
    type: 'health-survey',
    title: 'Community Health Assessment',
    location: 'Rural Health Center, Rajasthan',
    coordinates: '27.0238, 74.2179',
    collectedBy: 'Health Volunteer Team',
    collectedAt: '2025-09-21T16:45:00Z',
    status: 'pending-review',
    priority: 'medium',
    dataPoints: {
      surveys: 67,
      individuals: 235,
      photos: 32,
      medicalRecords: 45,
      gpsPoints: 12
    },
    qualityMetrics: {
      accuracy: 87,
      completeness: 91,
      consistency: 88,
      timeliness: 95
    },
    findings: {
      healthyIndividuals: 198,
      symptomaticCases: 37,
      waterRelatedIllness: 12,
      needingFollowUp: 23
    },
    deviceInfo: {
      appVersion: '2.1.2',
      deviceModel: 'Xiaomi Redmi Note 11',
      connectivity: 'offline-sync',
      batteryLevel: 45
    },
    validatedBy: null,
    validatedAt: null
  },
  {
    id: 'DC003',
    type: 'infrastructure',
    title: 'Water Infrastructure Mapping',
    location: 'District Water Supply Network, Kerala',
    coordinates: '10.8505, 76.2711',
    collectedBy: 'Infrastructure Survey Team',
    collectedAt: '2025-09-20T09:15:00Z',
    status: 'processing',
    priority: 'low',
    dataPoints: {
      infrastructurePoints: 156,
      photos: 89,
      measurements: 234,
      conditions: 156,
      gpsPoints: 156
    },
    qualityMetrics: {
      accuracy: 92,
      completeness: 85,
      consistency: 90,
      timeliness: 88
    },
    findings: {
      functionalInfrastructure: 124,
      needsRepair: 32,
      criticalCondition: 8,
      newRequirements: 15
    },
    deviceInfo: {
      appVersion: '2.1.3',
      deviceModel: 'iPhone 13',
      connectivity: 'online',
      batteryLevel: 92
    },
    validatedBy: null,
    validatedAt: null
  },
  {
    id: 'DC004',
    type: 'environmental',
    title: 'Environmental Impact Assessment',
    location: 'Industrial Zone Buffer, West Bengal',
    coordinates: '22.5726, 88.3639',
    collectedBy: 'Environmental Monitoring Team',
    collectedAt: '2025-09-19T12:00:00Z',
    status: 'validated',
    priority: 'critical',
    dataPoints: {
      airQualitySamples: 45,
      waterSamples: 32,
      soilSamples: 28,
      photos: 156,
      readings: 234
    },
    qualityMetrics: {
      accuracy: 96,
      completeness: 94,
      consistency: 93,
      timeliness: 97
    },
    findings: {
      withinLimits: 78,
      exceedingLimits: 27,
      criticalLevels: 8,
      immediateAction: 5
    },
    deviceInfo: {
      appVersion: '2.1.3',
      deviceModel: 'OnePlus 9 Pro',
      connectivity: 'online',
      batteryLevel: 67
    },
    validatedBy: 'Environmental Officer',
    validatedAt: '2025-09-19T18:30:00Z'
  },
  {
    id: 'DC005',
    type: 'community-feedback',
    title: 'Community Satisfaction Survey',
    location: 'Multiple Wards, Bangalore',
    coordinates: '12.9716, 77.5946',
    collectedBy: 'Community Outreach Team',
    collectedAt: '2025-09-18T14:30:00Z',
    status: 'rejected',
    priority: 'medium',
    dataPoints: {
      surveys: 89,
      responses: 445,
      photos: 23,
      voiceRecordings: 67,
      gpsPoints: 89
    },
    qualityMetrics: {
      accuracy: 72,
      completeness: 65,
      consistency: 68,
      timeliness: 89
    },
    findings: {
      satisfied: 234,
      dissatisfied: 156,
      suggestions: 89,
      complaints: 67
    },
    deviceInfo: {
      appVersion: '2.0.9',
      deviceModel: 'Realme 8 Pro',
      connectivity: 'offline-sync',
      batteryLevel: 23
    },
    validatedBy: 'Quality Assurance Officer',
    validatedAt: '2025-09-18T20:45:00Z'
  }
];

const collectionStats = {
  totalCollections: 1847,
  activeCollections: 34,
  validatedToday: 18,
  pendingReview: 27,
  dataQualityScore: 87.3,
  volunteerParticipation: 456,
  avgResponseTime: '4.2 hours'
};

export default function DataCollectionPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validated': return 'bg-green-100 text-green-800';
      case 'pending-review': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'water-quality': return '💧';
      case 'health-survey': return '🏥';
      case 'infrastructure': return '🏗️';
      case 'environmental': return '🌱';
      case 'community-feedback': return '🗣️';
      default: return '📊';
    }
  };

  return (
    <DashboardLayout userType="volunteer">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Data Collection</h1>
            <p className="text-gray-600 mt-1">Manage field data collection activities and quality assurance</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline">
              <Upload className="w-4 h-4 mr-2" />
              Bulk Upload
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              New Collection
            </Button>
          </div>
        </div>

        {/* Collection Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Collections</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{collectionStats.totalCollections.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Collections</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{collectionStats.activeCollections}</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Validated Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{collectionStats.validatedToday}</div>
              <p className="text-xs text-muted-foreground">Quality approved</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{collectionStats.pendingReview}</div>
              <p className="text-xs text-muted-foreground">Awaiting validation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quality Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{collectionStats.dataQualityScore}%</div>
              <p className="text-xs text-muted-foreground">Data accuracy</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Volunteers</CardTitle>
              <Users className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{collectionStats.volunteerParticipation}</div>
              <p className="text-xs text-muted-foreground">Contributing data</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Response</CardTitle>
              <Smartphone className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-indigo-600">{collectionStats.avgResponseTime}</div>
              <p className="text-xs text-muted-foreground">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Data Collection Management */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Field Data Collections</CardTitle>
                <CardDescription>Monitor and validate volunteer-collected data from field activities</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search collections..." className="pl-10 w-64" />
                </div>
                <Select defaultValue="all-types">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">All Types</SelectItem>
                    <SelectItem value="water-quality">Water Quality</SelectItem>
                    <SelectItem value="health-survey">Health Survey</SelectItem>
                    <SelectItem value="infrastructure">Infrastructure</SelectItem>
                    <SelectItem value="environmental">Environmental</SelectItem>
                    <SelectItem value="community-feedback">Community Feedback</SelectItem>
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
            <Tabs defaultValue="pending" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="pending">Pending Review</TabsTrigger>
                <TabsTrigger value="validated">Validated</TabsTrigger>
                <TabsTrigger value="processing">Processing</TabsTrigger>
                <TabsTrigger value="quality">Quality Metrics</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>
              
              <TabsContent value="pending" className="mt-6">
                <div className="space-y-4">
                  {mockDataCollection
                    .filter(collection => collection.status === 'pending-review')
                    .map((collection) => (
                    <Card key={collection.id} className="border-l-4 border-l-yellow-500 bg-yellow-50">
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="text-2xl">{getTypeIcon(collection.type)}</span>
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">{collection.title}</h3>
                                <p className="text-sm text-gray-600">Collected by {collection.collectedBy}</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>{collection.location}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span>{new Date(collection.collectedAt).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Smartphone className="w-4 h-4 text-gray-400" />
                                <span>{collection.deviceInfo.deviceModel}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Database className="w-4 h-4 text-gray-400" />
                                <span>{Object.values(collection.dataPoints).reduce((a, b) => a + b, 0)} data points</span>
                              </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                              {Object.entries(collection.dataPoints).map(([key, value]) => (
                                <div key={key} className="text-center p-2 bg-white rounded border">
                                  <div className="text-lg font-bold text-blue-600">{value}</div>
                                  <div className="text-xs text-gray-600">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
                                </div>
                              ))}
                            </div>

                            <div className="mt-4">
                              <h4 className="font-semibold text-sm mb-2">Quality Metrics:</h4>
                              <div className="grid grid-cols-4 gap-4">
                                {Object.entries(collection.qualityMetrics).map(([metric, score]) => (
                                  <div key={metric} className="text-center">
                                    <div className={`text-sm font-medium ${
                                      score >= 90 ? 'text-green-600' :
                                      score >= 80 ? 'text-yellow-600' : 'text-red-600'
                                    }`}>
                                      {score}%
                                    </div>
                                    <div className="text-xs text-gray-600">{metric.charAt(0).toUpperCase() + metric.slice(1)}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="ml-6 flex flex-col space-y-2">
                            <Badge className={getPriorityColor(collection.priority)}>
                              {collection.priority.toUpperCase()}
                            </Badge>
                            <Badge className={getStatusColor(collection.status)}>
                              {collection.status.replace('-', ' ').toUpperCase()}
                            </Badge>
                            <div className="flex flex-col space-y-2 mt-4">
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Validate
                              </Button>
                              <Button size="sm" variant="outline">
                                <FileText className="w-4 h-4 mr-2" />
                                Review
                              </Button>
                              <Button size="sm" variant="outline" className="text-red-600 border-red-300">
                                Reject
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="validated" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Collection ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Collected By</TableHead>
                      <TableHead>Data Points</TableHead>
                      <TableHead>Quality Score</TableHead>
                      <TableHead>Validated By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockDataCollection
                      .filter(collection => collection.status === 'validated')
                      .map((collection) => (
                      <TableRow key={collection.id}>
                        <TableCell className="font-medium">{collection.id}</TableCell>
                        <TableCell className="max-w-64">
                          <div>
                            <div className="font-medium">{collection.title}</div>
                            <div className="text-sm text-gray-500">
                              {new Date(collection.collectedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span>{getTypeIcon(collection.type)}</span>
                            <span className="text-sm">{collection.type.replace('-', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>{collection.location}</TableCell>
                        <TableCell className="text-sm">{collection.collectedBy}</TableCell>
                        <TableCell>
                          {Object.values(collection.dataPoints).reduce((a, b) => a + b, 0)}
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800">
                            {Math.round(Object.values(collection.qualityMetrics).reduce((a, b) => a + b, 0) / Object.values(collection.qualityMetrics).length)}%
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{collection.validatedBy}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">View</Button>
                            <Button variant="outline" size="sm">Download</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="processing" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Collection ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>ETA</TableHead>
                      <TableHead>Processing Stage</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockDataCollection
                      .filter(collection => collection.status === 'processing')
                      .map((collection) => (
                      <TableRow key={collection.id}>
                        <TableCell className="font-medium">{collection.id}</TableCell>
                        <TableCell className="max-w-64">
                          <div>
                            <div className="font-medium">{collection.title}</div>
                            <div className="text-sm text-gray-500">{collection.collectedBy}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span>{getTypeIcon(collection.type)}</span>
                            <span className="text-sm">{collection.type.replace('-', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="w-full bg-gray-200 rounded-full h-2 max-w-20">
                              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                            <span className="text-sm">65%</span>
                          </div>
                        </TableCell>
                        <TableCell>2-3 hours</TableCell>
                        <TableCell>
                          <Badge className="bg-blue-100 text-blue-800">
                            Data Validation
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">Monitor</Button>
                            <Button variant="outline" size="sm">Priority</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="quality" className="mt-6">
                <div className="space-y-6">
                  {mockDataCollection.map((collection) => (
                    <Card key={collection.id}>
                      <CardHeader>
                        <CardTitle className="text-lg">{collection.title} - Quality Report</CardTitle>
                        <CardDescription>
                          {collection.location} • Collected by {collection.collectedBy}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          {Object.entries(collection.qualityMetrics).map(([metric, score]) => (
                            <div key={metric} className="text-center p-3 border rounded-lg">
                              <div className={`text-2xl font-bold ${
                                score >= 90 ? 'text-green-600' :
                                score >= 80 ? 'text-yellow-600' : 'text-red-600'
                              }`}>
                                {score}%
                              </div>
                              <div className="text-sm text-gray-600">
                                {metric.charAt(0).toUpperCase() + metric.slice(1)}
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div 
                                  className={`h-2 rounded-full ${
                                    score >= 90 ? 'bg-green-600' :
                                    score >= 80 ? 'bg-yellow-600' : 'bg-red-600'
                                  }`}
                                  style={{ width: `${score}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-3">Data Summary:</h4>
                            <div className="space-y-2">
                              {Object.entries(collection.dataPoints).map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span className="text-sm text-gray-600">
                                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                                  </span>
                                  <span className="text-sm font-medium">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-3">Device Information:</h4>
                            <div className="space-y-2">
                              {Object.entries(collection.deviceInfo).map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span className="text-sm text-gray-600">
                                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                                  </span>
                                  <span className="text-sm font-medium">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Collection Types Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Water Quality</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                            </div>
                            <span className="text-sm font-medium">35%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Health Survey</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div className="bg-green-600 h-2 rounded-full" style={{ width: '28%' }}></div>
                            </div>
                            <span className="text-sm font-medium">28%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Infrastructure</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '22%' }}></div>
                            </div>
                            <span className="text-sm font-medium">22%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Environmental</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                            </div>
                            <span className="text-sm font-medium">10%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Community Feedback</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div className="bg-orange-600 h-2 rounded-full" style={{ width: '5%' }}></div>
                            </div>
                            <span className="text-sm font-medium">5%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Data Quality Trends</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">87.3%</div>
                          <div className="text-sm text-gray-600">Overall Quality Score</div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 border rounded">
                            <div className="text-lg font-bold text-blue-600">94%</div>
                            <div className="text-xs text-gray-600">Accuracy</div>
                          </div>
                          <div className="text-center p-3 border rounded">
                            <div className="text-lg font-bold text-green-600">89%</div>
                            <div className="text-xs text-gray-600">Completeness</div>
                          </div>
                          <div className="text-center p-3 border rounded">
                            <div className="text-lg font-bold text-purple-600">91%</div>
                            <div className="text-xs text-gray-600">Consistency</div>
                          </div>
                          <div className="text-center p-3 border rounded">
                            <div className="text-lg font-bold text-orange-600">92%</div>
                            <div className="text-xs text-gray-600">Timeliness</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Collection Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                          <span className="text-sm font-medium">Validated</span>
                          <Badge className="bg-green-100 text-green-800">67%</Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-yellow-50 rounded">
                          <span className="text-sm font-medium">Pending Review</span>
                          <Badge className="bg-yellow-100 text-yellow-800">18%</Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                          <span className="text-sm font-medium">Processing</span>
                          <Badge className="bg-blue-100 text-blue-800">12%</Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-red-50 rounded">
                          <span className="text-sm font-medium">Rejected</span>
                          <Badge className="bg-red-100 text-red-800">3%</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}