"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useGetAuthUserQuery, useGetTaskByVolunteerIdQuery, useCompleteTaskByVolunteerIdMutation, useEnrollInTaskMutation } from '@/state/api';
import Loading from '@/components/Loading';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  UserCheck,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Users,
  Activity,
  Search,
  Filter,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Star,
  Award,
  Target,
  FileText,
  Droplets,
  Heart,
  Shield
} from 'lucide-react';

export default function VolunteerAssignmentsPage() {
  // All hooks must be called at the top level
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const { data: tasks = [], isLoading: tasksLoading, refetch } = useGetTaskByVolunteerIdQuery(
    authUser?.userInfo?.cognitoId || '',
    { skip: !authUser?.userInfo?.cognitoId }
  );
  const [completeTask] = useCompleteTaskByVolunteerIdMutation();
  const [enrollInTask] = useEnrollInTaskMutation();
  
  // useState hooks must be called before any conditional returns
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Convert API tasks to match the expected format
  const mockAssignments = tasks.map((task: any) => ({
    id: task.id.toString(),
    title: task.name || 'Volunteer Task',
    description: task.description || 'No description provided',
    type: task.type?.toLowerCase().replace('_', '-') || 'general',
    status: task.volunteerId ? (task.status === 'COMPLETED' ? 'completed' : 'accepted') : 'pending',
    priority: task.priority?.toLowerCase() || 'medium',
    location: task.location?.address || 'Location not specified',
    coordinates: '0, 0', // Would need to extract from geography field
    assignedDate: task.createdAt ? new Date(task.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    dueDate: task.dateCompleted ? new Date(task.dateCompleted).toISOString().split('T')[0] : new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0],
    estimatedHours: 6, // Default value
    coordinator: task.healthOfficial?.name || 'Health Official',
    contactNumber: task.healthOfficial?.phone || '+91-XXXXXXXXXX',
    requirements: ['Basic equipment', 'Identification', 'Mobile device'],
    taskDetails: {
      volunteersRequired: task.volunteerRequired || 1,
      reportFormat: 'Digital submission via mobile app',
      specialInstructions: 'Follow safety protocols and guidelines'
    }
  }));

  const [assignments, setAssignments] = useState(mockAssignments);

  // Update assignments when API data changes
  useEffect(() => {
    setAssignments(mockAssignments);
  }, [tasks]);

  // Calculate stats from actual data
  const assignmentStats = {
    totalAssignments: mockAssignments.length,
    pendingAssignments: mockAssignments.filter(task => task.status === 'pending').length,
    completedAssignments: mockAssignments.filter(task => task.status === 'completed').length,
    averageRating: 4.7, // Would need feedback data to calculate
    hoursCompleted: mockAssignments.filter(task => task.status === 'completed').reduce((sum, task) => sum + task.estimatedHours, 0)
  };

  // Conditional return after all hooks
  if (authLoading || tasksLoading) {
    return <Loading />;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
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
      case 'water-testing': return Droplets;
      case 'health-survey': return Heart;
      case 'community-education': return Users;
      case 'training-support': return Shield;
      case 'field-support': return Target;
      default: return FileText;
    }
  };

  const filteredAssignments = assignments.filter(assignment => {
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus;
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleAcceptAssignment = async (assignmentId: string) => {
    try {
      const taskId = parseInt(assignmentId);
      await enrollInTask({
        taskId: taskId,
        cognitoId: authUser?.userInfo?.cognitoId || ''
      }).unwrap();
      refetch(); // Refresh the tasks list
      setAssignments(prev => prev.map(assignment => 
        assignment.id === assignmentId 
          ? { ...assignment, status: 'accepted' }
          : assignment
      ));
      if (selectedAssignment && selectedAssignment.id === assignmentId) {
        setSelectedAssignment({ ...selectedAssignment, status: 'accepted' });
      }
    } catch (error) {
      console.error('Failed to accept assignment:', error);
    }
  };

  const handleRejectAssignment = (assignmentId: string) => {
    // Handle assignment rejection
    console.log('Rejecting assignment:', assignmentId);
  };

  const handleMarkComplete = async (assignmentId: string) => {
    try {
      const taskId = parseInt(assignmentId);
      await completeTask({
        taskId: taskId,
        cognitoId: authUser?.userInfo?.cognitoId || ''
      }).unwrap();
      refetch(); // Refresh the tasks list
      setAssignments(prev => prev.map(assignment => 
        assignment.id === assignmentId 
          ? { ...assignment, status: 'completed' }
          : assignment
      ));
      if (selectedAssignment && selectedAssignment.id === assignmentId) {
        setSelectedAssignment({ ...selectedAssignment, status: 'completed' });
      }
    } catch (error) {
      console.error('Failed to complete assignment:', error);
    }
  };

  return (
    <DashboardLayout userType="volunteer">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Assignments</h1>
            <p className="mt-2 text-gray-600">
              Manage your field assignments and track your volunteer contributions
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-2">
            {/* <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Assignment History
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <Award className="w-4 h-4 mr-2" />
              My Achievements
            </Button> */}
          </div>
        </div>

        {/* Assignment Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{assignmentStats.totalAssignments}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{assignmentStats.pendingAssignments}</div>
              <p className="text-xs text-muted-foreground">Awaiting response</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{assignmentStats.completedAssignments}</div>
              <p className="text-xs text-muted-foreground">Successfully finished</p>
            </CardContent>
          </Card>



          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
              <Star className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{assignmentStats.averageRating}/5</div>
              <p className="text-xs text-muted-foreground">Performance rating</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Completed</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{assignmentStats.hoursCompleted}</div>
              <p className="text-xs text-muted-foreground">Volunteer hours</p>
            </CardContent>
          </Card>
        </div>

        {/* Assignments Management */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Assignment Management</CardTitle>
                <CardDescription>Review, accept, and manage your field assignments</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input 
                    placeholder="Search assignments..." 
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="accepted">Accepted</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="rejected">Rejected</option>
                </select>
                {/* <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button> */}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Assignment</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAssignments.map((assignment) => {
                    const TypeIcon = getTypeIcon(assignment.type);
                    return (
                      <TableRow key={assignment.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <TypeIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <div className="font-medium">{assignment.title}</div>
                              <div className="text-sm text-gray-500">{assignment.id}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {assignment.type.replace('-', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span className="text-sm">{assignment.location}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm">{assignment.dueDate}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm">{assignment.estimatedHours}h</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(assignment.priority)}>
                            {assignment.priority.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(assignment.status)}>
                            {assignment.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => setSelectedAssignment(assignment)}
                                >
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-lg">
                                <DialogHeader>
                                  <DialogTitle>{selectedAssignment?.title}</DialogTitle>
                                  <DialogDescription>
                                    Assignment ID: {selectedAssignment?.id}
                                  </DialogDescription>
                                </DialogHeader>
                                {selectedAssignment && (
                                  <div className="space-y-4">
                                    <div>
                                      <h4 className="font-medium mb-2">Description</h4>
                                      <p className="text-gray-600">{selectedAssignment.description}</p>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <h4 className="font-medium mb-2">Assignment Details</h4>
                                        <div className="space-y-2 text-sm">
                                          <div className="flex justify-between">
                                            <span>Duration:</span>
                                            <span>{selectedAssignment.estimatedHours} hours</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span>Due Date:</span>
                                            <span>{selectedAssignment.dueDate}</span>
                                          </div>

                                        </div>
                                      </div>
                                      
                                      <div>
                                        <h4 className="font-medium mb-2">Coordinator</h4>
                                        <div className="space-y-2 text-sm">
                                          <div className="flex justify-between">
                                            <span>Name:</span>
                                            <span>{selectedAssignment.coordinator}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span>Contact:</span>
                                            <span>{selectedAssignment.contactNumber}</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="font-medium mb-2">Required Items</h4>
                                      <div className="flex flex-wrap gap-2">
                                        {selectedAssignment.requirements.map((req: string, index: number) => (
                                          <Badge key={index} variant="outline">
                                            {req}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>

                                    {selectedAssignment.status === 'pending' && (
                                      <div className="flex space-x-2 pt-4">
                                        <Button 
                                          onClick={() => handleAcceptAssignment(selectedAssignment.id)}
                                          className="bg-green-600 hover:bg-green-700"
                                        >
                                          <ThumbsUp className="w-4 h-4 mr-2" />
                                          Accept Assignment
                                        </Button>
                                        <Button 
                                          variant="outline"
                                          onClick={() => handleRejectAssignment(selectedAssignment.id)}
                                        >
                                          <ThumbsDown className="w-4 h-4 mr-2" />
                                          Decline
                                        </Button>
                                      </div>
                                    )}

                                    {selectedAssignment.status === 'accepted' && (
                                      <div className="pt-4">
                                        <Button 
                                          onClick={() => handleMarkComplete(selectedAssignment.id)}
                                          className="bg-blue-600 hover:bg-blue-700"
                                        >
                                          <CheckCircle className="w-4 h-4 mr-2" />
                                          Mark as Complete
                                        </Button>
                                      </div>
                                    )}

                                    {selectedAssignment.feedback && (
                                      <div className="bg-green-50 p-4 rounded-lg">
                                        <h4 className="font-medium mb-2 text-green-800">Completion Feedback</h4>
                                        <div className="flex items-center space-x-2 mb-2">
                                          <Star className="h-4 w-4 text-yellow-500" />
                                          <span className="text-sm font-medium">{selectedAssignment.feedback.rating}/5</span>
                                        </div>
                                        <p className="text-sm text-green-700">{selectedAssignment.feedback.comments}</p>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </DialogContent>
                            </Dialog>
                            
                            {assignment.status === 'pending' && (
                              <Button 
                                size="sm" 
                                onClick={() => handleAcceptAssignment(assignment.id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                Accept
                              </Button>
                            )}
                            
                            {assignment.status === 'accepted' && (
                              <Button 
                                size="sm" 
                                onClick={() => handleMarkComplete(assignment.id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Complete
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}