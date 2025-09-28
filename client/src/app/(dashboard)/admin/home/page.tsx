"use client";
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Users,
  Droplets,
  AlertTriangle,
  Heart,
  TrendingUp,
  TrendingDown,
  Activity,
  MapPin,
  Calendar,
  Shield,
  BarChart3,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import {
  useGetAuthUserQuery,
  useGetUsersByFilterQuery,
  useGetAllWaterReportsQuery,
  useGetActiveAlertsQuery,
  useGetAllHealthReportsQuery,
  useGetAllLocationClustersQuery,
} from '@/state/api';
import Loading from '@/components/Loading';
import MapClusters from '@/components/MapClusters';
import FiltersBar from '@/components/FiltersBar';
import { useAppDispatch } from '@/state/redux';
import { setFilters } from '@/state';

export default function AdminDashboard() {
  const { data: authUser } = useGetAuthUserQuery();
  const dispatch = useAppDispatch();
  
  // Initialize filters for map
  React.useEffect(() => {
    dispatch(setFilters({})); // Set default filters for map
  }, [dispatch]);
  
  // Get all users count
  const { data: usersData, isLoading: isLoadingUsers } = useGetUsersByFilterQuery({ role: 'ALL' });
  
  // Get water quality reports
  const { data: waterReports, isLoading: isLoadingWaterReports } = useGetAllWaterReportsQuery();
  
  // Get active alerts
  const { data: activeAlerts, isLoading: isLoadingAlerts } = useGetActiveAlertsQuery();
  
  // Get health reports
  const { data: healthReportsData, isLoading: isLoadingHealthReports } = useGetAllHealthReportsQuery();
  
  // Get all clusters
  const { data: clusters, isLoading: isLoadingClusters, error: clustersError } = useGetAllLocationClustersQuery({});
  
  // Debug logging
  React.useEffect(() => {
    console.log('Clusters loading:', isLoadingClusters);
    console.log('Clusters error:', clustersError);
    console.log('Clusters data:', clusters);
  }, [isLoadingClusters, clustersError, clusters]);
  
  // Debug active alerts
  React.useEffect(() => {
    console.log('Active alerts loading:', isLoadingAlerts);
    console.log('Active alerts data:', activeAlerts);
  }, [isLoadingAlerts, activeAlerts]);
  
  // Log cluster data for debugging
  React.useEffect(() => {
    console.log('Clusters data:', clusters);
    console.log('Clusters loading:', isLoadingClusters);
    console.log('Clusters error:', clustersError);
  }, [clusters, isLoadingClusters, clustersError]);
  
  // Calculate statistics
  const totalUsers = usersData?.users?.length || 0;
  const totalWaterReports = waterReports?.length || 0;
  const totalActiveAlerts = activeAlerts?.length || 0;
  const totalHealthReports = healthReportsData?.data?.length || 0;
  const totalClusters = clusters?.length || 0;
  
  // Recent water reports (last 7 days)
  const recentWaterReports = React.useMemo(() => {
    if (!waterReports) return 0;
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return waterReports.filter(report => new Date(report.createdAt) > oneWeekAgo).length;
  }, [waterReports]);
  
  // Recent health reports (last 7 days)
  const recentHealthReports = React.useMemo(() => {
    if (!healthReportsData?.data) return 0;
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return healthReportsData.data.filter(report => new Date(report.createdAt) > oneWeekAgo).length;
  }, [healthReportsData]);
  
  // Critical alerts count
  const criticalAlerts = React.useMemo(() => {
    if (!activeAlerts) return 0;
    return activeAlerts.filter(alert => alert.severity === 'CRITICAL').length;
  }, [activeAlerts]);
  
  // Calculate user distribution
  const userDistribution = React.useMemo(() => {
    if (!usersData?.users) return {
      communityUsers: 0,
      volunteers: 0,
      healthOfficials: 0,
      admins: 0,
      total: 0
    };
    
    const distribution = usersData.users.reduce((acc, user) => {
      acc.total++;
      switch (user.userType) {
        case 'COMMUNITY_USER':
          acc.communityUsers++;
          break;
        case 'VOLUNTEER':
          acc.volunteers++;
          break;
        case 'HEALTH_OFFICIAL':
          acc.healthOfficials++;
          break;
        case 'ADMIN':
          acc.admins++;
          break;
      }
      return acc;
    }, {
      communityUsers: 0,
      volunteers: 0,
      healthOfficials: 0,
      admins: 0,
      total: 0
    });
    
    return distribution;
  }, [usersData]);
  
  if (isLoadingUsers || isLoadingWaterReports || isLoadingAlerts || isLoadingHealthReports) {
    return <Loading />;
  }
  
  return (
    <DashboardLayout 
      userType="admin" 
      userName={authUser?.userInfo?.name || "Admin User"} 
      userEmail={authUser?.userInfo?.email || "admin@jeevandhara.gov.in"}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Monitor and manage the water health monitoring system
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button>
              <Shield className="w-4 h-4 mr-2" />
              System Settings
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600 flex items-center">
                  <Users className="w-3 h-3 mr-1" />
                  Active users
                </span>
                across {totalClusters} clusters
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Water Quality Reports</CardTitle>
              <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalWaterReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +{recentWaterReports}
                </span>
                this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalActiveAlerts}</div>
              <p className="text-xs text-muted-foreground">
                <span className={`flex items-center ${
                  criticalAlerts > 0 ? 'text-red-600' : 'text-yellow-600'
                }`}>
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  {criticalAlerts} critical
                </span>
                {criticalAlerts > 0 ? 'immediate attention' : 'monitoring'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Reports</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalHealthReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +{recentHealthReports}
                </span>
                this week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Map-based Visualization for Resource Deployment */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Interactive Map */}
          <Card className="xl:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                    Affected Areas - Resource Deployment Map
                  </CardTitle>
                  <CardDescription>
                    Real-time visualization of affected areas for targeted medical teams and sanitation deployment
                  </CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Activity className="w-4 h-4 mr-2" />
                    Live View
                  </Button>
                  <Button variant="outline" size="sm">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <FiltersBar />
              <div className="flex justify-between flex-1 overflow-hidden gap-3 mb-5" style={{ height: '500px' }}>
                <MapClusters />
              </div>
              
              {/* Map Legend */}
              <div className="bg-white p-4 rounded-lg border shadow-sm">
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Cluster Risk Levels
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="flex items-center space-x-2 p-2 rounded-lg bg-red-50">
                    <div className="w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">High Risk</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded-lg bg-orange-50">
                    <div className="w-3 h-3 bg-orange-500 rounded-full shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">Medium Risk</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded-lg bg-yellow-50">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">Low Risk</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded-lg bg-green-50">
                    <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">Safe Areas</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resource Deployment Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="w-5 h-5 mr-2 text-green-500" />
                Resource Deployment
              </CardTitle>
              <CardDescription>Deploy medical teams and sanitation resources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Critical Areas Summary */}
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <h4 className="font-semibold text-red-900 mb-2">Critical Areas</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-red-700">Sector 12, Delhi</span>
                      <Badge variant="destructive" className="text-xs">Urgent</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-red-700">Zone 4, Mumbai</span>
                      <Badge variant="destructive" className="text-xs">Urgent</Badge>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-3 bg-red-600 hover:bg-red-700">
                    <Heart className="w-4 h-4 mr-2" />
                    Deploy Medical Teams
                  </Button>
                </div>

                {/* High Risk Areas */}
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-orange-900 mb-2">High Risk Areas</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-orange-700">Pune District</span>
                      <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">High</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-orange-700">Bangalore North</span>
                      <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">High</Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-3 border-orange-300 text-orange-700 hover:bg-orange-50">
                    <Droplets className="w-4 h-4 mr-2" />
                    Deploy Sanitation Teams
                  </Button>
                </div>

                {/* Available Resources */}
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-3">Available Resources</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Heart className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-700">Medical Teams</span>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">12 Available</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Droplets className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-green-700">Sanitation Units</span>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">8 Available</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-purple-600" />
                        <span className="text-sm text-green-700">Emergency Response</span>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">6 Available</Badge>
                    </div>
                  </div>
                </div>

                {/* Quick Deploy Actions */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start text-sm">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Emergency Response Protocol
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-sm">
                    <Activity className="w-4 h-4 mr-2" />
                    Real-time Coordination
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-sm">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Resource Analytics
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                Recent Critical Alerts
              </CardTitle>
              <CardDescription>High priority issues requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-red-900">Contaminated Water Source</p>
                      <p className="text-sm text-red-600">Sector 12, Delhi</p>
                    </div>
                  </div>
                  <Badge variant="destructive">Critical</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-orange-900">High TDS Levels</p>
                      <p className="text-sm text-orange-600">Pune, Maharashtra</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">High</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-yellow-900">pH Level Abnormal</p>
                      <p className="text-sm text-yellow-600">Bangalore, Karnataka</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">Medium</Badge>
                </div>
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                View All Alerts
              </Button>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-green-500" />
                System Status
              </CardTitle>
              <CardDescription>Real-time monitoring of system components</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-medium">API Services</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">Online</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-medium">Database</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">Healthy</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <XCircle className="w-5 h-5 text-red-500" />
                    <span className="font-medium">SMS Gateway</span>
                  </div>
                  <Badge variant="destructive">Down</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-medium">Email Service</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">Online</Badge>
                </div>
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                <BarChart3 className="w-4 h-4 mr-2" />
                View System Analytics
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions and Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Frequently used administrative tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Create Alert
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <BarChart3 className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MapPin className="w-4 h-4 mr-2" />
                View Map
              </Button>
            </CardContent>
          </Card>

          {/* User Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>User Distribution</CardTitle>
              <CardDescription>Active users by category</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Community Users</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-2 bg-blue-500 rounded-full" 
                      style={{ width: `${userDistribution.total > 0 ? (userDistribution.communityUsers / userDistribution.total) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{userDistribution.communityUsers.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Volunteers</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-2 bg-green-500 rounded-full" 
                      style={{ width: `${userDistribution.total > 0 ? (userDistribution.volunteers / userDistribution.total) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{userDistribution.volunteers.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Health Officials</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-2 bg-purple-500 rounded-full" 
                      style={{ width: `${userDistribution.total > 0 ? (userDistribution.healthOfficials / userDistribution.total) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{userDistribution.healthOfficials.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Admins</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-2 bg-red-500 rounded-full" 
                      style={{ width: `${userDistribution.total > 0 ? (userDistribution.admins / userDistribution.total) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{userDistribution.admins.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Latest system activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New water quality report</p>
                    <p className="text-xs text-gray-500">2 minutes ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">User registered</p>
                    <p className="text-xs text-gray-500">5 minutes ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Critical alert triggered</p>
                    <p className="text-xs text-gray-500">12 minutes ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Health report submitted</p>
                    <p className="text-xs text-gray-500">18 minutes ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}