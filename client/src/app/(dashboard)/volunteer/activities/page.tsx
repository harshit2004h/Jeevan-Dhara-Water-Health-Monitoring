"use client";

import DashboardLayout from '@/components/DashboardLayout';
import Map from '@/components/Map';
import { useGetAuthUserQuery, useGetTaskByVolunteerIdQuery, useGetPeopleSurveyedByVolunteerIdQuery, useCompleteTaskByVolunteerIdMutation, useEnrollInTaskMutation } from '@/state/api';
import Loading from '@/components/Loading';
import { useAppDispatch, useAppSelector } from '@/state/redux';
import { setFilters } from '@/state';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Activity, 
  Users, 
  MapPin, 
  Calendar,
  CheckCircle,
  Search,
  TrendingUp,
  UserCheck,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Star
} from 'lucide-react';
import { NAVBAR_HEIGHT } from '@/lib/constants';
import FiltersBar from '@/components/FiltersBar';

export default function VolunteerActivitiesPage() {
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all-types');
  const [selectedTab, setSelectedTab] = useState('active');
  const [selectedTask, setSelectedTask] = useState<any>(null);
  
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const { data: tasks = [], isLoading: tasksLoading, refetch } = useGetTaskByVolunteerIdQuery(
    authUser?.userInfo?.cognitoId || '',
    { skip: !authUser?.userInfo?.cognitoId }
  );
  const { data: surveyData, isLoading: surveyLoading } = useGetPeopleSurveyedByVolunteerIdQuery(
    authUser?.userInfo?.cognitoId || '',
    { skip: !authUser?.userInfo?.cognitoId }
  );
  const [completeTask] = useCompleteTaskByVolunteerIdMutation();
  const [enrollInTask] = useEnrollInTaskMutation();
  
  // Initialize filters for the map component
  useEffect(() => {
    dispatch(setFilters({}));
  }, [dispatch]);

  // Task action handlers
  const handleAcceptTask = async (taskId: string) => {
    try {
      await enrollInTask({ 
        taskId: parseInt(taskId), 
        cognitoId: authUser?.userInfo?.cognitoId || '' 
      }).unwrap();
      refetch(); // Refresh the tasks list
      if (selectedTask) {
        setSelectedTask({ ...selectedTask, status: 'ACTIVE' });
      }
    } catch (error) {
      console.error('Failed to accept task:', error);
    }
  };

  const handleMarkComplete = async (taskId: string) => {
    try {
      await completeTask({ 
        taskId: parseInt(taskId), 
        cognitoId: authUser?.userInfo?.cognitoId || '' 
      }).unwrap();
      refetch(); // Refresh the tasks list
      if (selectedTask) {
        setSelectedTask({ ...selectedTask, status: 'COMPLETED' });
      }
    } catch (error) {
      console.error('Failed to complete task:', error);
    }
  };

  if (authLoading || tasksLoading) {
    return <Loading />;
  }

  // Filter and process tasks based on search and type filters
  const filteredTasks = tasks.filter((task: any) => {
    const matchesSearch = !searchTerm || 
      task.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.location?.address?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all-types' || 
      task.type?.toLowerCase().replace('_', '-') === selectedType;
    
    return matchesSearch && matchesType;
  });

  // Calculate activity statistics from real API data
  const activityStats = {
    totalTasks: tasks.length,
    activeTasks: tasks.filter((task: any) => task.status === 'ACTIVE').length,
    completedTasks: tasks.filter((task: any) => task.status === 'COMPLETED').length,
    peopleReached: surveyData?.totalReports || 0
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'planning': return 'bg-yellow-100 text-yellow-800';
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

  return (
    <DashboardLayout userType="volunteer">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Tasks & Activities</h1>
            <p className="text-gray-600 mt-1">View and manage your assigned volunteer tasks and track your community impact</p>
          </div>
        </div>

        {/* Task Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activityStats.totalTasks}</div>
              <p className="text-xs text-muted-foreground">Assigned to you</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{activityStats.activeTasks}</div>
              <p className="text-xs text-muted-foreground">Currently ongoing</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activityStats.completedTasks}</div>
              <p className="text-xs text-muted-foreground">Tasks finished</p>
            </CardContent>
          </Card>

          {/* <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Volunteers</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{activityStats.volunteersEngaged.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Engaged volunteers</p>
            </CardContent>
          </Card> */}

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

          {/* <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Impact Score</CardTitle>
              <Heart className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{activityStats.impactScore}%</div>
              <p className="text-xs text-muted-foreground">Community satisfaction</p>
            </CardContent>
          </Card> */}

          {/* <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
              <BookOpen className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-indigo-600">{activityStats.averageRating}/5</div>
              <p className="text-xs text-muted-foreground">Activity feedback</p>
            </CardContent>
          </Card> */}
        </div>

        {/* Map */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      Facility Locations
                    </CardTitle>
                    <CardDescription>
                      Interactive map showing nearby health and water facilities
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="h-136 w-full relative">
                      <div
                        className="w-full mx-auto px-5 flex flex-col"
                        style={{
                          height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
                        }}
                      >
                        <FiltersBar />
                        <div className="flex justify-between flex-1 overflow-hidden gap-3 mb-5">
                          <Map />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

        {/* Activities Management */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>My Volunteer Tasks</CardTitle>
                <CardDescription>Track and manage your assigned volunteer tasks and activities</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input 
                    placeholder="Search tasks..." 
                    className="pl-10 w-64" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">All Types</SelectItem>
                    <SelectItem value="water-quality-check">Water Quality Check</SelectItem>
                    <SelectItem value="health-assessment">Health Assessment</SelectItem>
                    <SelectItem value="community-engagement">Community Engagement</SelectItem>
                    <SelectItem value="data-collection">Data Collection</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="active">Active Activities</TabsTrigger>
                <TabsTrigger value="planning">Planning</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
                <TabsTrigger value="impact">Impact Report</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-6">
                <div className="space-y-4">
                  {filteredTasks
                    .filter((task: any) => task.status === 'ACTIVE')
                    .map((task: any) => (
                    <Card key={task.id} className="border-l-4 border-l-blue-500">
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <Activity className="w-6 h-6 text-blue-600" />
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">{task.name}</h3>
                                <p className="text-sm text-gray-600">{task.description || 'No description provided'}</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>{task.location?.address || 'Location not specified'}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span>Priority: {task.priority || 'Medium'}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="ml-6 flex flex-col space-y-2">
                            <Badge className={getPriorityColor(task.priority?.toLowerCase() || 'medium')}>
                              {task.priority || 'MEDIUM'}
                            </Badge>
                            <Badge className={getStatusColor(task.status.toLowerCase())}>
                              {task.status}
                            </Badge>
                            <div className="flex flex-col space-y-2 mt-4">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button 
                                    size="sm" 
                                    className="bg-blue-600 hover:bg-blue-700"
                                    onClick={() => setSelectedTask({
                                      ...task,
                                      title: task.name,
                                      description: task.description || 'No description provided',
                                      priority: task.priority?.toLowerCase() || 'medium',
                                      location: task.location?.address || 'Location not specified',
                                      assignedDate: task.createdAt ? new Date(task.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                                      dueDate: task.dateCompleted ? new Date(task.dateCompleted).toISOString().split('T')[0] : 'Not specified',
                                      estimatedHours: 6,
                                      coordinator: task.healthOfficial?.name || 'Health Official',
                                      contactNumber: task.healthOfficial?.phone || '+91-XXXXXXXXXX',
                                      requirements: ['Basic equipment', 'Identification', 'Mobile device'],
                                      taskType: task.type || 'General Task'
                                    })}
                                  >
                                    <Eye className="h-4 w-4 mr-1" />
                                    View Task
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-lg">
                                  <DialogHeader>
                                    <DialogTitle>{selectedTask?.title}</DialogTitle>
                                    <DialogDescription>
                                      Task ID: {selectedTask?.id}
                                    </DialogDescription>
                                  </DialogHeader>
                                  {selectedTask && (
                                    <div className="space-y-4">
                                      <div>
                                        <h4 className="font-medium mb-2">Description</h4>
                                        <p className="text-gray-600">{selectedTask.description}</p>
                                      </div>
                                      
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <h4 className="font-medium mb-2">Task Details</h4>
                                          <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                              <span>Type:</span>
                                              <span>{selectedTask.taskType}</span>
                                            </div>
                                            <div className="flex justify-between">
                                              <span>Priority:</span>
                                              <span className="capitalize">{selectedTask.priority}</span>
                                            </div>
                                            <div className="flex justify-between">
                                              <span>Status:</span>
                                              <span>{selectedTask.status}</span>
                                            </div>
                                          </div>
                                        </div>
                                        
                                        <div>
                                          <h4 className="font-medium mb-2">Coordinator</h4>
                                          <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                              <span>Name:</span>
                                              <span>{selectedTask.coordinator}</span>
                                            </div>
                                            <div className="flex justify-between">
                                              <span>Contact:</span>
                                              <span>{selectedTask.contactNumber}</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>

                                      <div>
                                        <h4 className="font-medium mb-2">Location</h4>
                                        <p className="text-sm text-gray-600">{selectedTask.location}</p>
                                      </div>

                                      <div>
                                        <h4 className="font-medium mb-2">Required Items</h4>
                                        <div className="flex flex-wrap gap-2">
                                          {selectedTask.requirements?.map((req: string, index: number) => (
                                            <Badge key={index} variant="outline">
                                              {req}
                                            </Badge>
                                          ))}
                                        </div>
                                      </div>

                                      {selectedTask.status === 'PENDING' && !selectedTask.volunteerId && (
                                        <div className="flex space-x-2 pt-4">
                                          <Button 
                                            onClick={() => handleAcceptTask(selectedTask.id)}
                                            className="bg-green-600 hover:bg-green-700"
                                          >
                                            <ThumbsUp className="w-4 h-4 mr-2" />
                                            Accept Task
                                          </Button>
                                        </div>
                                      )}

                                      {selectedTask.status === 'ACTIVE' && (
                                        <div className="pt-4">
                                          <Button 
                                            onClick={() => handleMarkComplete(selectedTask.id)}
                                            className="bg-blue-600 hover:bg-blue-700"
                                          >
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Mark as Complete
                                          </Button>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {filteredTasks.filter((task: any) => task.status === 'ACTIVE').length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Activity className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p>No active tasks found</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="planning" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Task Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Created Date</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks
                      .filter((task: any) => task.status === 'PENDING')
                      .map((task: any) => (
                      <TableRow key={task.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{task.name}</div>
                            <div className="text-sm text-gray-500 truncate max-w-64">{task.description || 'No description'}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{task.type?.replace('_', ' ') || 'General'}</span>
                        </TableCell>
                        <TableCell>{task.location?.address || 'Not specified'}</TableCell>
                        <TableCell>{new Date(task.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(task.priority?.toLowerCase() || 'medium')}>
                            {task.priority || 'MEDIUM'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor('planning')}>
                            PENDING
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedTask({
                                  ...task,
                                  title: task.name,
                                  description: task.description || 'No description provided',
                                  priority: task.priority?.toLowerCase() || 'medium',
                                  location: task.location?.address || 'Location not specified',
                                  assignedDate: task.createdAt ? new Date(task.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                                  dueDate: task.dateCompleted ? new Date(task.dateCompleted).toISOString().split('T')[0] : 'Not specified',
                                  estimatedHours: 6,
                                  coordinator: task.healthOfficial?.name || 'Health Official',
                                  contactNumber: task.healthOfficial?.phone || '+91-XXXXXXXXXX',
                                  requirements: ['Basic equipment', 'Identification', 'Mobile device'],
                                  taskType: task.type || 'General Task'
                                })}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                            </DialogTrigger>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredTasks.filter((task: any) => task.status === 'PENDING').length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          No pending tasks found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="completed" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Task Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Completed Date</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks
                      .filter((task: any) => task.status === 'COMPLETED')
                      .map((task: any) => (
                      <TableRow key={task.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{task.name}</div>
                            <div className="text-sm text-gray-500">{task.location?.address || 'Not specified'}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{task.type?.replace('_', ' ') || 'General'}</span>
                        </TableCell>
                        <TableCell>{task.location?.address || 'Not specified'}</TableCell>
                        <TableCell>{task.dateCompleted ? new Date(task.dateCompleted).toLocaleDateString() : 'N/A'}</TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(task.priority?.toLowerCase() || 'medium')}>
                            {task.priority || 'MEDIUM'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800">
                            COMPLETED
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedTask({
                                  ...task,
                                  title: task.name,
                                  description: task.description || 'No description provided',
                                  priority: task.priority?.toLowerCase() || 'medium',
                                  location: task.location?.address || 'Location not specified',
                                  assignedDate: task.createdAt ? new Date(task.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                                  dueDate: task.dateCompleted ? new Date(task.dateCompleted).toISOString().split('T')[0] : 'Not specified',
                                  estimatedHours: 6,
                                  coordinator: task.healthOfficial?.name || 'Health Official',
                                  contactNumber: task.healthOfficial?.phone || '+91-XXXXXXXXXX',
                                  requirements: ['Basic equipment', 'Identification', 'Mobile device'],
                                  taskType: task.type || 'General Task'
                                })}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                            </DialogTrigger>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredTasks.filter((task: any) => task.status === 'COMPLETED').length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          No completed tasks found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="impact" className="mt-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Task Summary Report</CardTitle>
                      <CardDescription>Overview of your volunteer task performance</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center p-3 border rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">{activityStats.totalTasks}</div>
                          <div className="text-sm text-gray-600">Total Tasks</div>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <div className="text-2xl font-bold text-green-600">{activityStats.completedTasks}</div>
                          <div className="text-sm text-gray-600">Completed</div>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <div className="text-2xl font-bold text-orange-600">{activityStats.activeTasks}</div>
                          <div className="text-sm text-gray-600">Active</div>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <div className="text-2xl font-bold text-purple-600">{activityStats.peopleReached}</div>
                          <div className="text-sm text-gray-600">People Surveyed</div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Recent Task Activity:</h4>
                        <div className="space-y-2">
                          {filteredTasks.slice(0, 5).map((task: any) => (
                            <div key={task.id} className="flex items-start space-x-2 p-2 bg-gray-50 rounded">
                              <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <div className="flex-1">
                                <span className="text-sm font-medium">{task.name}</span>
                                <div className="text-xs text-gray-500">
                                  {task.location?.address || 'Location not specified'} - {task.status}
                                </div>
                              </div>
                            </div>
                          ))}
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