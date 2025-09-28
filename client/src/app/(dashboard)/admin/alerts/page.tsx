"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertTriangle, Bell, CheckCircle, MapPin, Search, Filter, Send, Volume2 } from 'lucide-react';
import {
  useGetAuthUserQuery,
  useGetActiveAlertsQuery,
  useSendAlertByClusterIdsByAdminMutation,
  useGetAllLocationClustersQuery,
} from '@/state/api';
import Loading from '@/components/Loading';
import React from 'react';

export default function AlertsPage() {
  const { data: authUser } = useGetAuthUserQuery();
  const { data: activeAlerts, isLoading: isLoadingAlerts, error: alertsError } = useGetActiveAlertsQuery();
  const { data: clusters } = useGetAllLocationClustersQuery({});
  const [sendAlert] = useSendAlertByClusterIdsByAdminMutation();
  const [currentPage, setCurrentPage] = React.useState(1);
  const alertsPerPage = 40;

  // Calculate alert statistics
  const alertStats = React.useMemo(() => {
    if (!activeAlerts) return {
      totalActive: 0,
      criticalAlerts: 0,
      highAlerts: 0,
      mediumAlerts: 0,
      lowAlerts: 0,
    };

    return {
      totalActive: activeAlerts.length,
      criticalAlerts: activeAlerts.filter(a => a.severity === 'CRITICAL').length,
      highAlerts: activeAlerts.filter(a => a.severity === 'HIGH').length,
      mediumAlerts: activeAlerts.filter(a => a.severity === 'MEDIUM').length,
      lowAlerts: activeAlerts.filter(a => a.severity === 'LOW').length,
    };
  }, [activeAlerts]);

  // Pagination logic
  const totalPages = Math.ceil((activeAlerts?.length || 0) / alertsPerPage);
  const startIndex = (currentPage - 1) * alertsPerPage;
  const endIndex = startIndex + alertsPerPage;
  const paginatedAlerts = activeAlerts?.slice(startIndex, endIndex) || [];

  // Reset to first page when alerts change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeAlerts]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-red-100 text-red-700 border-red-200';
      case 'HIGH': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'LOW': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (isLoadingAlerts) return <Loading />;

  if (alertsError) {
    return (
      <DashboardLayout 
        userType="admin"
      >
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Alerts</h3>
            <p className="text-gray-600 mb-4">
              {(alertsError as any)?.message || 'Unable to fetch alerts data'}
            </p>
            <p className="text-sm text-gray-500">
              Please check if the server is running and try refreshing the page.
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout 
      userType="admin"
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Alerts & Notifications</h1>
            <p className="text-gray-600 mt-1">Manage system alerts and emergency notifications</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Volume2 className="w-4 h-4 mr-2" />
              Broadcast Alert
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Emergency Alert
            </Button>
          </div>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertStats.totalActive}</div>
              <p className="text-xs text-muted-foreground">Currently active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{alertStats.criticalAlerts}</div>
              <p className="text-xs text-muted-foreground">Immediate action</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{alertStats.highAlerts}</div>
              <p className="text-xs text-muted-foreground">High priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Medium</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{alertStats.mediumAlerts}</div>
              <p className="text-xs text-muted-foreground">Medium priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Priority</CardTitle>
              <CheckCircle className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{alertStats.lowAlerts}</div>
              <p className="text-xs text-muted-foreground">Monitoring</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Active Alerts Dashboard</CardTitle>
                <CardDescription>Monitor and manage all system alerts and notifications</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button className="bg-red-600 hover:bg-red-700">
                  <Send className="w-4 h-4 mr-2" />
                  Send New Alert
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Alert Message</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Disease</TableHead>
                    <TableHead>Cluster</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {!paginatedAlerts || paginatedAlerts.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        {!activeAlerts || activeAlerts.length === 0 ? 'No active alerts found' : 'No alerts on this page'}
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedAlerts.map((alert: any) => (
                      <TableRow key={`alert-${alert.id}-${alert.createdAt}`}>
                        <TableCell>
                          <div className="max-w-96">
                            <div className="font-medium text-sm">{alert.message}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              Alert ID: {alert.id}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">
                            {alert.disease || 'N/A'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <div>
                              <div className="text-sm font-medium">
                                {alert.cluster?.name || clusters?.find(c => c.id === alert.clusterId)?.name || 'Unknown Location'}
                              </div>
                              {alert.cluster && (
                                <div className="text-xs text-gray-500">
                                  {alert.cluster.city}, {alert.cluster.state}
                                </div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {formatDate(alert.createdAt)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-orange-100 text-orange-800">
                            Active
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            
            {/* Simple Pagination Controls */}
            {activeAlerts && activeAlerts.length > alertsPerPage && (
              <div className="flex items-center justify-between px-4 py-4 border-t">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1}-{Math.min(endIndex, activeAlerts.length)} of {activeAlerts.length} alerts
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}