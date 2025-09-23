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
  Activity, 
  Users, 
  MapPin, 
  Calendar,
  Clock,
  CheckCircle,
  Search,
  Filter,
  Download,
  Plus,
  TrendingUp,
  Heart,
  Droplets,
  BookOpen,
  UserCheck
} from 'lucide-react';

const mockActivities = [
  {
    id: 'ACT001',
    title: 'Water Quality Testing Drive',
    description: 'Community water testing initiative covering 50 households in rural areas',
    type: 'water-testing',
    status: 'completed',
    priority: 'high',
    location: 'Dharavi Slum, Mumbai',
    coordinates: '19.0430, 72.8570',
    assignedVolunteers: 8,
    participantsReached: 320,
    startDate: '2025-09-15',
    endDate: '2025-09-22',
    completionRate: 100,
    impact: {
      waterSamplesTested: 85,
      householdsEducated: 64,
      issuesIdentified: 12,
      followUpRequired: 8
    },
    coordinator: 'Dr. Priya Sharma',
    budget: 15000,
    actualCost: 13200,
    feedback: {
      avgRating: 4.8,
      totalResponses: 42,
      satisfactionRate: 95
    },
    outcomes: [
      'Identified 12 contaminated water sources',
      'Educated 64 households on water safety',
      'Distributed 85 water testing kits',
      'Established 3 community water monitoring points'
    ]
  },
  {
    id: 'ACT002',
    title: 'Health Awareness Campaign',
    description: 'Educational program focusing on waterborne diseases prevention and hygiene practices',
    type: 'health-education',
    status: 'active',
    priority: 'medium',
    location: 'Schools in Sector 15, Gurgaon',
    coordinates: '28.4419, 77.0649',
    assignedVolunteers: 12,
    participantsReached: 450,
    startDate: '2025-09-20',
    endDate: '2025-09-25',
    completionRate: 70,
    impact: {
      studentsEducated: 450,
      teachersTrained: 24,
      schoolsVisited: 6,
      materialsDistributed: 500
    },
    coordinator: 'Mr. Rajesh Kumar',
    budget: 25000,
    actualCost: 17500,
    feedback: {
      avgRating: 4.6,
      totalResponses: 28,
      satisfactionRate: 92
    },
    outcomes: [
      'Educated 450 students on water safety',
      'Trained 24 teachers as health ambassadors',
      'Distributed educational materials',
      'Established school hygiene committees'
    ]
  },
  {
    id: 'ACT003',
    title: 'Community Well Maintenance',
    description: 'Maintenance and repair of community water sources with local participation',
    type: 'infrastructure',
    status: 'planning',
    priority: 'high',
    location: 'Village Cluster, Rajasthan',
    coordinates: '27.0238, 74.2179',
    assignedVolunteers: 15,
    participantsReached: 0,
    startDate: '2025-09-25',
    endDate: '2025-10-02',
    completionRate: 0,
    impact: {
      wellsRepaired: 0,
      beneficiaryFamilies: 150,
      volunteerHours: 0,
      communityContribution: 50000
    },
    coordinator: 'Mrs. Sunita Devi',
    budget: 80000,
    actualCost: 0,
    feedback: {
      avgRating: 0,
      totalResponses: 0,
      satisfactionRate: 0
    },
    outcomes: []
  },
  {
    id: 'ACT004',
    title: 'Digital Literacy for Water Monitoring',
    description: 'Training community members to use digital tools for water quality reporting',
    type: 'technology-training',
    status: 'active',
    priority: 'medium',
    location: 'Community Centers, Bangalore',
    coordinates: '12.9716, 77.5946',
    assignedVolunteers: 6,
    participantsReached: 120,
    startDate: '2025-09-18',
    endDate: '2025-09-30',
    completionRate: 60,
    impact: {
      peopleTrained: 120,
      appsInstalled: 85,
      reportsSubmitted: 34,
      digitalCertificates: 72
    },
    coordinator: 'Tech Team Lead',
    budget: 30000,
    actualCost: 18000,
    feedback: {
      avgRating: 4.4,
      totalResponses: 35,
      satisfactionRate: 88
    },
    outcomes: [
      'Trained 120 community members',
      'Installed mobile apps on 85 devices',
      'Generated 34 digital water reports',
      'Created local digital ambassadors'
    ]
  },
  {
    id: 'ACT005',
    title: 'Emergency Response Training',
    description: 'Capacity building for rapid response to water contamination emergencies',
    type: 'emergency-training',
    status: 'completed',
    priority: 'critical',
    location: 'District Headquarters, Kerala',
    coordinates: '10.8505, 76.2711',
    assignedVolunteers: 20,
    participantsReached: 80,
    startDate: '2025-09-10',
    endDate: '2025-09-17',
    completionRate: 100,
    impact: {
      volunteersTrained: 80,
      certificationsIssued: 75,
      emergencyKitsDistributed: 40,
      responsePlansCreated: 8
    },
    coordinator: 'Emergency Response Chief',
    budget: 45000,
    actualCost: 42800,
    feedback: {
      avgRating: 4.9,
      totalResponses: 62,
      satisfactionRate: 98
    },
    outcomes: [
      'Certified 75 emergency responders',
      'Distributed 40 emergency response kits',
      'Created 8 district response plans',
      'Established rapid response network'
    ]
  }
];

const activityStats = {
  totalActivities: 247,
  activeActivities: 18,
  completedThisMonth: 35,
  volunteersEngaged: 1247,
  peopleReached: 15420,
  impactScore: 94.2,
  averageRating: 4.7
};

export default function VolunteerActivitiesPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'planning': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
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
      case 'water-testing': return '🧪';
      case 'health-education': return '📚';
      case 'infrastructure': return '🔧';
      case 'technology-training': return '💻';
      case 'emergency-training': return '🚨';
      default: return '📋';
    }
  };

  return (
    <DashboardLayout userType="volunteer">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Volunteer Activities</h1>
            <p className="text-gray-600 mt-1">Manage and track community engagement activities and volunteer initiatives</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              New Activity
            </Button>
          </div>
        </div>

        {/* Activity Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Activities</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activityStats.totalActivities}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Now</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{activityStats.activeActivities}</div>
              <p className="text-xs text-muted-foreground">Ongoing activities</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activityStats.completedThisMonth}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Volunteers</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{activityStats.volunteersEngaged.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Engaged volunteers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">People Reached</CardTitle>
              <UserCheck className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{activityStats.peopleReached.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Community impact</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Impact Score</CardTitle>
              <Heart className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{activityStats.impactScore}%</div>
              <p className="text-xs text-muted-foreground">Community satisfaction</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
              <BookOpen className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-indigo-600">{activityStats.averageRating}/5</div>
              <p className="text-xs text-muted-foreground">Activity feedback</p>
            </CardContent>
          </Card>
        </div>

        {/* Activities Management */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Community Activities</CardTitle>
                <CardDescription>Track and manage volunteer-led community engagement initiatives</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search activities..." className="pl-10 w-64" />
                </div>
                <Select defaultValue="all-types">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">All Types</SelectItem>
                    <SelectItem value="water-testing">Water Testing</SelectItem>
                    <SelectItem value="health-education">Health Education</SelectItem>
                    <SelectItem value="infrastructure">Infrastructure</SelectItem>
                    <SelectItem value="technology-training">Technology Training</SelectItem>
                    <SelectItem value="emergency-training">Emergency Training</SelectItem>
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
                <TabsTrigger value="active">Active Activities</TabsTrigger>
                <TabsTrigger value="planning">Planning</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
                <TabsTrigger value="impact">Impact Report</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-6">
                <div className="space-y-4">
                  {mockActivities
                    .filter(activity => activity.status === 'active')
                    .map((activity) => (
                    <Card key={activity.id} className="border-l-4 border-l-blue-500 bg-blue-50">
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="text-2xl">{getTypeIcon(activity.type)}</span>
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">{activity.title}</h3>
                                <p className="text-sm text-gray-600">{activity.description}</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>{activity.location}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span>{activity.assignedVolunteers} volunteers</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span>{activity.startDate} - {activity.endDate}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Activity className="w-4 h-4 text-gray-400" />
                                <span>{activity.completionRate}% complete</span>
                              </div>
                            </div>

                            <div className="mt-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Progress</span>
                                <span className="text-sm text-gray-600">{activity.completionRate}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full" 
                                  style={{ width: `${activity.completionRate}%` }}
                                ></div>
                              </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="text-center p-2 bg-white rounded border">
                                <div className="text-lg font-bold text-blue-600">{activity.participantsReached}</div>
                                <div className="text-xs text-gray-600">People Reached</div>
                              </div>
                              <div className="text-center p-2 bg-white rounded border">
                                <div className="text-lg font-bold text-green-600">₹{(activity.actualCost || 0).toLocaleString()}</div>
                                <div className="text-xs text-gray-600">Cost So Far</div>
                              </div>
                              <div className="text-center p-2 bg-white rounded border">
                                <div className="text-lg font-bold text-purple-600">{activity.feedback.avgRating}/5</div>
                                <div className="text-xs text-gray-600">Avg Rating</div>
                              </div>
                              <div className="text-center p-2 bg-white rounded border">
                                <div className="text-lg font-bold text-orange-600">{activity.feedback.satisfactionRate}%</div>
                                <div className="text-xs text-gray-600">Satisfaction</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="ml-6 flex flex-col space-y-2">
                            <Badge className={getPriorityColor(activity.priority)}>
                              {activity.priority.toUpperCase()}
                            </Badge>
                            <Badge className={getStatusColor(activity.status)}>
                              {activity.status.toUpperCase()}
                            </Badge>
                            <div className="flex flex-col space-y-2 mt-4">
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                Update Progress
                              </Button>
                              <Button size="sm" variant="outline">
                                Add Volunteers
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="planning" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Activity</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Start Date</TableHead>
                      <TableHead>Volunteers Needed</TableHead>
                      <TableHead>Budget</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockActivities
                      .filter(activity => activity.status === 'planning')
                      .map((activity) => (
                      <TableRow key={activity.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{activity.title}</div>
                            <div className="text-sm text-gray-500 truncate max-w-64">{activity.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span>{getTypeIcon(activity.type)}</span>
                            <span className="text-sm">{activity.type.replace('-', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>{activity.location}</TableCell>
                        <TableCell>{activity.startDate}</TableCell>
                        <TableCell>{activity.assignedVolunteers}</TableCell>
                        <TableCell>₹{activity.budget.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(activity.priority)}>
                            {activity.priority.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">Launch</Button>
                            <Button variant="outline" size="sm">Edit</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="completed" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Activity</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Volunteers</TableHead>
                      <TableHead>People Reached</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Impact</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockActivities
                      .filter(activity => activity.status === 'completed')
                      .map((activity) => (
                      <TableRow key={activity.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{activity.title}</div>
                            <div className="text-sm text-gray-500">{activity.location}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span>{getTypeIcon(activity.type)}</span>
                            <span className="text-sm">{activity.type.replace('-', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {Math.ceil((new Date(activity.endDate).getTime() - new Date(activity.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
                        </TableCell>
                        <TableCell>{activity.assignedVolunteers}</TableCell>
                        <TableCell>{activity.participantsReached}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800">
                            {activity.feedback.avgRating}/5 ⭐
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-blue-100 text-blue-800">
                            {activity.feedback.satisfactionRate}%
                          </Badge>
                        </TableCell>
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

              <TabsContent value="impact" className="mt-6">
                <div className="space-y-6">
                  {mockActivities
                    .filter(activity => activity.status === 'completed')
                    .map((activity) => (
                    <Card key={activity.id}>
                      <CardHeader>
                        <CardTitle className="text-lg">{activity.title} - Impact Report</CardTitle>
                        <CardDescription>{activity.location} • {activity.startDate} to {activity.endDate}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-3 border rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">{activity.participantsReached}</div>
                            <div className="text-sm text-gray-600">People Reached</div>
                          </div>
                          <div className="text-center p-3 border rounded-lg">
                            <div className="text-2xl font-bold text-green-600">{activity.assignedVolunteers}</div>
                            <div className="text-sm text-gray-600">Volunteers</div>
                          </div>
                          <div className="text-center p-3 border rounded-lg">
                            <div className="text-2xl font-bold text-purple-600">{activity.feedback.avgRating}/5</div>
                            <div className="text-sm text-gray-600">Rating</div>
                          </div>
                          <div className="text-center p-3 border rounded-lg">
                            <div className="text-2xl font-bold text-orange-600">₹{activity.actualCost.toLocaleString()}</div>
                            <div className="text-sm text-gray-600">Total Cost</div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3">Key Outcomes:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {activity.outcomes.map((outcome, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{outcome}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}