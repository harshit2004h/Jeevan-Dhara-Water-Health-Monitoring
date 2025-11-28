"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { useGetAuthUserQuery, useGetTaskByVolunteerIdQuery, useGetPeopleSurveyedByVolunteerIdQuery, useGetHealthReportsOfUserByIdQuery, useGetWaterReportsByUserQuery } from '@/state/api';
import Loading from '@/components/Loading';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Activity,
  Users,
  MapPin,
  Camera,
  FileText,
  CheckCircle,
  Clock,
  Droplets,
  Heart,
  Shield,
  AlertTriangle,
  Calendar,
  Star,
  Award,
  Target,
  Plus,
  MessageSquare,
  Phone,
  BookOpen,
  TrendingUp,
} from 'lucide-react';

export default function VolunteerDashboard() {
  const router = useRouter();
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const { data: tasks = [], isLoading: tasksLoading } = useGetTaskByVolunteerIdQuery(
    authUser?.userInfo?.cognitoId || '',
    { skip: !authUser?.userInfo?.cognitoId }
  );
  const { data: surveyData, isLoading: surveyLoading } = useGetPeopleSurveyedByVolunteerIdQuery(
    authUser?.userInfo?.cognitoId || '',
    { skip: !authUser?.userInfo?.cognitoId }
  );
  const { data: healthReportsResponse, isLoading: healthLoading } = useGetHealthReportsOfUserByIdQuery(
    {
      userId: authUser?.userInfo?.cognitoId || '',
      userType: 'VOLUNTEER'
    },
    { skip: !authUser?.userInfo?.cognitoId }
  );
  const { data: waterReports = [], isLoading: waterLoading } = useGetWaterReportsByUserQuery(
    authUser?.userInfo?.cognitoId || '',
    { skip: !authUser?.userInfo?.cognitoId }
  );

  if (authLoading || tasksLoading) {
    return <Loading />;
  }

  // Extract health reports data from API response
  const healthReports = healthReportsResponse?.data || [];
  
  // Calculate real statistics from API data
  const stats = {
    activeAssignments: tasks.filter(task => task.status === 'ACTIVE').length,
    tasksCompleted: tasks.filter(task => task.status === 'COMPLETED').length,
    peopleHelped: surveyData?.totalReports || 0,
    volunteerScore: 4.8 // Would need feedback data to calculate
  };

  // Get today's activities
  const today = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(task => {
    const taskDate = task.createdAt ? new Date(task.createdAt).toISOString().split('T')[0] : null;
    return taskDate === today || task.status === 'ACTIVE';
  });

  return (
    <DashboardLayout userType="volunteer">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Volunteer Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Manage field activities, collect data, and serve your community
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => router.push('/volunteer/assignments')}
            >
              <Plus className="w-4 h-4 mr-2" />
              New Activity
            </Button>
          </div>
        </div>

        {/* Volunteer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Assignments</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.activeAssignments}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {tasks.length} total tasks
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.tasksCompleted}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Completed successfully
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">People Helped</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats.peopleHelped}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-purple-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  People surveyed
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Volunteer Score</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{stats.volunteerScore}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-yellow-600 flex items-center">
                  <Star className="w-3 h-3 mr-1" />
                  Volunteer rating
                </span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Today's Activities and Data Collection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Field Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-500" />
                Today&apos;s Field Activities
              </CardTitle>
              <CardDescription>Your assigned tasks and activities for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayTasks.length > 0 ? (
                  todayTasks.slice(0, 3).map((task: any, index: number) => {
                    const isCompleted = task.status === 'COMPLETED';
                    const isPending = task.status === 'ACTIVE';
                    const bgColor = isCompleted ? 'bg-green-50 border-green-200' : isPending ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200';
                    const iconColor = isCompleted ? 'text-green-500' : isPending ? 'text-blue-500' : 'text-orange-500';
                    const textColor = isCompleted ? 'text-green-900' : isPending ? 'text-blue-900' : 'text-orange-900';
                    const subTextColor = isCompleted ? 'text-green-600' : isPending ? 'text-blue-600' : 'text-orange-600';
                    const badgeColor = isCompleted ? 'bg-green-100 text-green-700' : isPending ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700';
                    
                    return (
                      <div key={task.id} className={`flex items-center justify-between p-3 rounded-lg border ${bgColor}`}>
                        <div className="flex items-center space-x-3">
                          {isCompleted ? (
                            <CheckCircle className={`w-5 h-5 ${iconColor}`} />
                          ) : isPending ? (
                            <Clock className={`w-5 h-5 ${iconColor}`} />
                          ) : (
                            <Users className={`w-5 h-5 ${iconColor}`} />
                          )}
                          <div>
                            <p className={`font-medium ${textColor}`}>{task.name || 'Volunteer Task'}</p>
                            <p className={`text-sm ${subTextColor}`}>{task.location?.address || 'Location not specified'}</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className={badgeColor}>
                          {isCompleted ? 'Completed' : isPending ? 'Active' : 'Pending'}
                        </Badge>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p>No tasks scheduled for today</p>
                  </div>
                )}
              </div>
              
              <Button 
                className="w-full mt-4"
                onClick={() => router.push('/volunteer/assignments')}
              >
                <MapPin className="w-4 h-4 mr-2" />
                View All Assignments
              </Button>
            </CardContent>
          </Card>

          {/* Data Collection Tools */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-green-500" />
                Data Collection Tools
              </CardTitle>
              <CardDescription>Quick access to field data collection forms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2 bg-blue-50 hover:bg-blue-100 border-blue-200"
                  onClick={() => router.push('/volunteer/water-testing')}
                >
                  <Droplets className="w-6 h-6 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">Water Testing Form</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2 bg-green-50 hover:bg-green-100 border-green-200"
                  onClick={() => router.push('/volunteer/data-collection')}
                >
                  <Heart className="w-6 h-6 text-green-600" />
                  <span className="text-sm font-medium text-green-700">Health Survey</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2 bg-purple-50 hover:bg-purple-100 border-purple-200"
                  onClick={() => router.push('/volunteer/activities')}
                >
                  <Users className="w-6 h-6 text-purple-600" />
                  <span className="text-sm font-medium text-purple-700">Community Data</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="h-20 flex-col space-y-2 bg-yellow-50 hover:bg-yellow-100 border-yellow-200"
                  onClick={() => router.push('/volunteer/training')}
                >
                  <BookOpen className="w-6 h-6 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-700">Training Resources</span>
                </Button>
              </div>
              
              <div className="mt-4">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => router.push('/volunteer/activities')}
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  GPS Location Tracker
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Community Outreach and Training */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Community Outreach */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2 text-purple-500" />
                Community Outreach
              </CardTitle>
              <CardDescription>Connect with community members</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                <h4 className="font-semibold text-purple-900 mb-2">Upcoming Events</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-purple-700">Health Camp</span>
                    <span className="text-purple-600">Tomorrow</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Water Awareness</span>
                    <span className="text-purple-600">3 Days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Training Workshop</span>
                    <span className="text-purple-600">1 Week</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Community Visit
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Community Feedback
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Coordinator
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Training Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-orange-500" />
                Training Resources
              </CardTitle>
              <CardDescription>Enhance your skills and knowledge</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <h4 className="font-semibold text-orange-900 mb-2">Progress</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-orange-700">Water Testing</span>
                    <span className="text-orange-600">100%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="w-full h-2 bg-orange-500 rounded-full"></div>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Safety Protocols
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Droplets className="w-4 h-4 mr-2" />
                Water Quality Standards
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Heart className="w-4 h-4 mr-2" />
                Health Assessment
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Community Engagement
              </Button>
            </CardContent>
          </Card>

          {/* Performance & Recognition */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-500" />
                Performance & Recognition
              </CardTitle>
              <CardDescription>Your achievements and milestones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <h4 className="font-semibold text-yellow-900 mb-2">Recent Achievements</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-yellow-700">100 Tasks Completed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-yellow-700">Community Hero Badge</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-yellow-700">Perfect Attendance</span>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-lg font-bold text-yellow-600">Level 5</div>
                <div className="text-sm text-yellow-700">Expert Volunteer</div>
                <div className="w-full h-2 bg-gray-200 rounded-full mt-2">
                  <div className="w-4/5 h-2 bg-yellow-500 rounded-full"></div>
                </div>
                <div className="text-xs text-yellow-600 mt-1">80% to next level</div>
              </div>
              
              <Button variant="outline" className="w-full">
                <Award className="w-4 h-4 mr-2" />
                View All Badges
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Submissions and Support */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Data Submissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                Recent Data Submissions
              </CardTitle>
              <CardDescription>Track your submitted reports and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {/* Water Reports */}
                {waterReports.slice(0, 2).map((report: any, index: number) => (
                  <div key={`water-${report.id}`} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-3">
                      <Droplets className="w-4 h-4 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900 text-sm">Water Quality Report</p>
                        <p className="text-xs text-green-600">
                          {report.cluster?.name || 'Location'} - {new Date(report.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                      {report.status === 'ACTIVE' ? 'Approved' : 'Processing'}
                    </Badge>
                  </div>
                ))}
                
                {/* Health Reports */}
                {healthReports.slice(0, 2).map((report: any, index: number) => (
                  <div key={`health-${report.id}`} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-3">
                      <Heart className="w-4 h-4 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900 text-sm">Health Survey Data</p>
                        <p className="text-xs text-blue-600">
                          Patient: {report.patientName} - {new Date(report.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                      {report.status === 'ACTIVE' ? 'Verified' : 'Processing'}
                    </Badge>
                  </div>
                ))}
                
                {/* Show message if no data */}
                {(!waterReports || waterReports.length === 0) && (!healthReports || healthReports.length === 0) && (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p>No recent submissions</p>
                  </div>
                )}
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                <FileText className="w-4 h-4 mr-2" />
                View Submission History
              </Button>
            </CardContent>
          </Card>

          {/* Support & Communication */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-blue-500" />
                Support & Communication
              </CardTitle>
              <CardDescription>Get help and stay connected with the team</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">Quick Contacts</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700">Field Coordinator</span>
                    <Button size="sm" variant="outline" className="h-6 text-xs border-blue-300 text-blue-700">
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700">Technical Support</span>
                    <Button size="sm" variant="outline" className="h-6 text-xs border-blue-300 text-blue-700">
                      <MessageSquare className="w-3 h-3 mr-1" />
                      Chat
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700">Emergency Hotline</span>
                    <Button size="sm" variant="outline" className="h-6 text-xs border-blue-300 text-blue-700">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      SOS
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Field Manual
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  Safety Guidelines
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Report Issue
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
