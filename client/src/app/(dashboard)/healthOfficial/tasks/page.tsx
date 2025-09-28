"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Plus, Search, Filter, Eye, Edit, Calendar, MapPin, Users, CheckCircle, Clock, AlertCircle, X, Loader2 } from 'lucide-react'
import { useGetAuthUserQuery, useCreateTaskMutation, useGetTasksByHealthOfficialIdQuery } from '@/state/api'
import { TaskType, TaskPriority, TaskStatus, Task } from '@/types/prismaTypes'
import { toast } from 'sonner'
import { formatDistanceToNow } from 'date-fns'
import { TaskCreationForm } from '@/lib/schemas'

const TASK_TYPES: Record<TaskType, string> = {
  HEALTH_ASSESSMENT: 'Health Assessment',
  WATER_QUALITY_CHECK: 'Water Quality Check',
  DISEASE_OUTBREAK_INVESTIGATION: 'Disease Outbreak Investigation',
  COMMUNITY_EDUCATION: 'Community Education',
  EMERGENCY_RESPONSE: 'Emergency Response',
  DATA_COLLECTION: 'Data Collection',
  EQUIPMENT_MAINTENANCE: 'Equipment Maintenance',
  OTHER: 'Other'
}

const TASK_PRIORITIES: Record<TaskPriority, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent',
  CRITICAL: 'Critical'
}

const TASK_STATUSES: Record<TaskStatus, string> = {
  ASSIGNED: 'Assigned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
}

function TasksPage() {
  const { data: authUser, isLoading: isAuthLoading } = useGetAuthUserQuery()
  const [createTask, { isLoading: isCreatingTask }] = useCreateTaskMutation()
  
  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [typeFilter, setTypeFilter] = useState<string>('')
  const [priorityFilter, setPriorityFilter] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  
  // Form state for task creation
  const [taskForm, setTaskForm] = useState<TaskCreationForm>({
    name: '',
    description: '',
    type: 'HEALTH_ASSESSMENT',
    priority: 'MEDIUM',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    volunteerRequired: 1
  })
  
  // Fetch tasks data
  const { data: tasksResponse, isLoading: isLoadingTasks, refetch } = useGetTasksByHealthOfficialIdQuery(
    {
      cognitoId: authUser?.cognitoInfo?.userId || '',
      status: statusFilter || undefined,
      type: typeFilter || undefined,
      priority: priorityFilter || undefined,
    },
    {
      skip: !authUser?.cognitoInfo?.userId,
      refetchOnMountOrArgChange: true,
    }
  )
  
  // Filter tasks by search query
  const filteredTasks = React.useMemo(() => {
    if (!tasksResponse?.data) return []
    return tasksResponse.data.filter(task => 
      task.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [tasksResponse?.data, searchQuery])
  
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!authUser?.cognitoInfo?.userId) {
      toast.error('User authentication required')
      return
    }
    
    if (!taskForm.name || !taskForm.type || !taskForm.address || !taskForm.city || !taskForm.state || !taskForm.postalCode) {
      toast.error('Please fill in all required fields')
      return
    }
    
    try {
      await createTask({
        name: taskForm.name,
        description: taskForm.description,
        type: taskForm.type,
        priority: taskForm.priority,
        address: taskForm.address,
        city: taskForm.city,
        state: taskForm.state,
        postalCode: taskForm.postalCode,
        volunteerRequired: taskForm.volunteerRequired,
        cognitoId: authUser.cognitoInfo.userId
      }).unwrap()
      
      // Reset form and close modal
      setTaskForm({
        name: '',
        description: '',
        type: 'HEALTH_ASSESSMENT',
        priority: 'MEDIUM',
        address: '',
        city: '',
        state: '',
        postalCode: '',
        volunteerRequired: 1
      })
      setIsCreateModalOpen(false)
      refetch()
    } catch (error) {
      console.error('Error creating task:', error)
    }
  }
  
  const clearAllFilters = () => {
    setStatusFilter('')
    setTypeFilter('')
    setPriorityFilter('')
    setSearchQuery('')
  }
  
  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case 'LOW': return 'bg-green-100 text-green-800'
      case 'MEDIUM': return 'bg-blue-100 text-blue-800'
      case 'HIGH': return 'bg-yellow-100 text-yellow-800'
      case 'URGENT': return 'bg-orange-100 text-orange-800'
      case 'CRITICAL': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }
  
  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'ASSIGNED': return 'bg-blue-100 text-blue-800'
      case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800'
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }
  
  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'ASSIGNED': return <Clock className="w-4 h-4" />
      case 'IN_PROGRESS': return <AlertCircle className="w-4 h-4" />
      case 'COMPLETED': return <CheckCircle className="w-4 h-4" />
      case 'CANCELLED': return <X className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }
  
  if (isAuthLoading) {
    return (
      <DashboardLayout userType="healthOfficial">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="ml-2">Loading...</span>
        </div>
      </DashboardLayout>
    )
  }
  
  return (
    <DashboardLayout userType="healthOfficial">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Task Management</h1>
            <p className="text-muted-foreground">Create and manage tasks for your health district</p>
          </div>
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Create Task
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
                <DialogDescription>
                  Create a new task to assign to volunteers in your area
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Task Name *</Label>
                    <Input
                      id="name"
                      value={taskForm.name}
                      onChange={(e) => setTaskForm({...taskForm, name: e.target.value})}
                      placeholder="Enter task name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Task Type *</Label>
                    <Select value={taskForm.type} onValueChange={(value) => setTaskForm({...taskForm, type: value as TaskType})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select task type" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(TASK_TYPES).map(([key, value]) => (
                          <SelectItem key={key} value={key}>{value}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={taskForm.priority} onValueChange={(value) => setTaskForm({...taskForm, priority: value as TaskPriority})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(TASK_PRIORITIES).map(([key, value]) => (
                          <SelectItem key={key} value={key}>{value}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="volunteerRequired">Volunteers Required</Label>
                    <Input
                      id="volunteerRequired"
                      type="number"
                      min="1"
                      value={taskForm.volunteerRequired}
                      onChange={(e) => setTaskForm({...taskForm, volunteerRequired: parseInt(e.target.value) || 1})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({...taskForm, description: e.target.value})}
                    placeholder="Enter task description"
                    rows={3}
                  />
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Location Details</h3>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      value={taskForm.address}
                      onChange={(e) => setTaskForm({...taskForm, address: e.target.value})}
                      placeholder="Enter complete address"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={taskForm.city}
                        onChange={(e) => setTaskForm({...taskForm, city: e.target.value})}
                        placeholder="Enter city"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        value={taskForm.state}
                        onChange={(e) => setTaskForm({...taskForm, state: e.target.value})}
                        placeholder="Enter state"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Postal Code *</Label>
                      <Input
                        id="postalCode"
                        value={taskForm.postalCode}
                        onChange={(e) => setTaskForm({...taskForm, postalCode: e.target.value})}
                        placeholder="Enter postal code"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="bg-blue-600 hover:bg-blue-700"
                    disabled={isCreatingTask}
                  >
                    {isCreatingTask ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      'Create Task'
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        
        {/* Summary Cards */}
        {tasksResponse?.summary && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div>
                    <p className="text-2xl font-bold">{tasksResponse.summary.total}</p>
                    <p className="text-xs text-muted-foreground">Total Tasks</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{tasksResponse.summary.active}</p>
                    <p className="text-xs text-muted-foreground">Active Tasks</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div>
                    <p className="text-2xl font-bold text-green-600">{tasksResponse.summary.completed}</p>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div>
                    <p className="text-2xl font-bold text-orange-600">{tasksResponse.summary.needingVolunteers}</p>
                    <p className="text-xs text-muted-foreground">Need Volunteers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        {/* Filters and Search */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter || 'all'} onValueChange={(value) => setStatusFilter(value === 'all' ? '' : value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {Object.entries(TASK_STATUSES).map(([key, value]) => (
                      <SelectItem key={key} value={key}>{value}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={typeFilter || 'all'} onValueChange={(value) => setTypeFilter(value === 'all' ? '' : value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {Object.entries(TASK_TYPES).map(([key, value]) => (
                      <SelectItem key={key} value={key}>{value}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={priorityFilter || 'all'} onValueChange={(value) => setPriorityFilter(value === 'all' ? '' : value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    {Object.entries(TASK_PRIORITIES).map(([key, value]) => (
                      <SelectItem key={key} value={key}>{value}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {(statusFilter || typeFilter || priorityFilter || searchQuery) && (
                  <Button variant="outline" onClick={clearAllFilters}>
                    <X className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Tasks List */}
        <div className="space-y-4">
          {isLoadingTasks ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin mr-2" />
              <p>Loading tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">
                  {tasksResponse?.data?.length === 0 
                    ? "No tasks found. Create your first task!" 
                    : "No tasks match your current filters."
                  }
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredTasks.map((task) => (
              <Card key={task.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{task.name || 'Untitled Task'}</h3>
                        <Badge className={getPriorityColor(task.priority as TaskPriority)}>
                          {TASK_PRIORITIES[task.priority as TaskPriority]}
                        </Badge>
                        <Badge className={getStatusColor(task.status as TaskStatus)} variant="outline">
                          {getStatusIcon(task.status as TaskStatus)}
                          <span className="ml-1">{TASK_STATUSES[task.status as TaskStatus]}</span>
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-3 line-clamp-2">
                        {task.description || 'No description provided'}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>Type: {TASK_TYPES[task.type as TaskType]}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span>Volunteers: {task.volunteerRequired} required</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span>{task.location?.city}, {task.location?.state}</span>
                        </div>
                      </div>
                      
                      <div className="mt-3 text-xs text-muted-foreground">
                        Created {formatDistanceToNow(new Date(task.createdAt))} ago
                        {task.dateCompleted && (
                          <span> • Completed {formatDistanceToNow(new Date(task.dateCompleted))} ago</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedTask(task)
                          setIsDetailsModalOpen(true)
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
        
        {/* Task Details Modal */}
        <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Task Details</DialogTitle>
              <DialogDescription>
                View complete information about this task
              </DialogDescription>
            </DialogHeader>
            
            {selectedTask && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-xl font-semibold">{selectedTask.name || 'Untitled Task'}</h2>
                    <Badge className={getPriorityColor(selectedTask.priority as TaskPriority)}>
                      {TASK_PRIORITIES[selectedTask.priority as TaskPriority]}
                    </Badge>
                    <Badge className={getStatusColor(selectedTask.status as TaskStatus)} variant="outline">
                      {getStatusIcon(selectedTask.status as TaskStatus)}
                      <span className="ml-1">{TASK_STATUSES[selectedTask.status as TaskStatus]}</span>
                    </Badge>
                  </div>
                  
                  {selectedTask.description && (
                    <div className="mb-4">
                      <h3 className="font-medium mb-2">Description</h3>
                      <p className="text-muted-foreground">{selectedTask.description}</p>
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium mb-3">Task Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <span>{TASK_TYPES[selectedTask.type as TaskType]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Priority:</span>
                        <span>{TASK_PRIORITIES[selectedTask.priority as TaskPriority]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status:</span>
                        <span>{TASK_STATUSES[selectedTask.status as TaskStatus]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Volunteers Required:</span>
                        <span>{selectedTask.volunteerRequired}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Created:</span>
                        <span>{formatDistanceToNow(new Date(selectedTask.createdAt))} ago</span>
                      </div>
                      {selectedTask.dateCompleted && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Completed:</span>
                          <span>{formatDistanceToNow(new Date(selectedTask.dateCompleted))} ago</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-3">Location</h3>
                    <div className="text-sm space-y-1">
                      {selectedTask.location && (
                        <>
                          <p>{selectedTask.location.address}</p>
                          <p>{selectedTask.location.city}, {selectedTask.location.state}</p>
                          <p>{selectedTask.location.postalCode}</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                {selectedTask.volunteer && (
                  <div>
                    <h3 className="font-medium mb-3">Assigned Volunteer</h3>
                    <div className="text-sm">
                      <p><strong>{selectedTask.volunteer.name}</strong></p>
                      <p className="text-muted-foreground">{selectedTask.volunteer.email}</p>
                      <p className="text-muted-foreground">{selectedTask.volunteer.phone}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDetailsModalOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}

export default TasksPage
