"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Heart, TrendingUp, AlertTriangle, Users, Search, Download, Filter, MapPin } from 'lucide-react';
import { useGetAllHealthReportsQuery } from '@/state/api';
import Loading from '@/components/Loading';
import { useState, useMemo } from 'react';

export default function HealthReportsPage() {
  const { data: healthReportsData, isLoading, error } = useGetAllHealthReportsQuery();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(50);
  const [viewingReport, setViewingReport] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  // Calculate statistics from real data
  const healthStats = useMemo(() => {
    if (!healthReportsData?.data) {
      return {
        totalReports: 0,
        activeOutbreaks: 0,
        totalCases: 0,
        resolvedCases: 0,
        underInvestigation: 0,
        criticalAlerts: 0,
      };
    }

    const reports = healthReportsData.data;
    const totalReports = reports.length;
    const criticalReports = reports.filter(report => (report.severity || 0) >= 0.75).length;
    const highSeverityReports = reports.filter(report => (report.severity || 0) >= 0.6).length;
    const resolvedReports = reports.filter(report => 
      report.status && (report.status.toLowerCase().includes('resolved') || 
                       report.status.toLowerCase().includes('completed'))).length;
    const investigationReports = reports.filter(report => 
      report.status && (report.status.toLowerCase().includes('investigation') || 
                       report.status.toLowerCase().includes('pending'))).length;

    return {
      totalReports,
      activeOutbreaks: highSeverityReports,
      totalCases: totalReports,
      resolvedCases: resolvedReports,
      underInvestigation: investigationReports,
      criticalAlerts: criticalReports,
    };
  }, [healthReportsData]);

  // Filter and format reports for display
  const filteredReports = useMemo(() => {
    if (!healthReportsData?.data) return [];
    
    let reports = healthReportsData.data;
    
    // Apply search filter
    if (searchTerm) {
      reports = reports.filter(report =>
        report.diseasePredicted?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.user?.location?.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.symptoms.some(symptom => symptom.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      switch (statusFilter) {
        case 'critical':
          reports = reports.filter(report => (report.severity || 0) >= 0.75);
          break;
        case 'active':
          reports = reports.filter(report => {
            const status = (report.status || '').toLowerCase();
            return !status.includes('resolved') && !status.includes('completed');
          });
          break;
        case 'investigation':
          reports = reports.filter(report => {
            const status = (report.status || '').toLowerCase();
            return status.includes('investigation') || status.includes('pending');
          });
          break;
        case 'resolved':
          reports = reports.filter(report => {
            const status = (report.status || '').toLowerCase();
            return status.includes('resolved') || status.includes('completed');
          });
          break;
      }
    }

    return reports;
  }, [healthReportsData, searchTerm, statusFilter]);
  
  // Pagination logic
  const paginatedReports = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredReports.slice(startIndex, endIndex);
  }, [filteredReports, currentPage, itemsPerPage]);
  
  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  const getSeverityBadge = (severity: number) => {
    const severityValue = severity || 0;
    if (severityValue >= 0.75) return { variant: 'destructive' as const, className: 'bg-red-100 text-red-800', label: 'Critical' };
    if (severityValue >= 0.6) return { variant: 'secondary' as const, className: 'bg-orange-100 text-orange-800', label: 'High' };
    if (severityValue >= 0.4) return { variant: 'outline' as const, className: 'bg-yellow-100 text-yellow-800', label: 'Medium' };
    return { variant: 'default' as const, className: 'bg-green-100 text-green-800', label: 'Low' };
  };

  const getStatusBadge = (status: string) => {
    const statusLower = (status || '').toLowerCase();
    
    if (statusLower.includes('resolved') || statusLower.includes('completed')) {
      return { variant: 'default' as const, className: 'bg-green-100 text-green-800' };
    }
    if (statusLower.includes('investigation') || statusLower.includes('pending')) {
      return { variant: 'secondary' as const, className: 'bg-yellow-100 text-yellow-800' };
    }
    if (statusLower.includes('active') || statusLower.includes('ongoing')) {
      return { variant: 'destructive' as const, className: 'bg-red-100 text-red-800' };
    }
    return { variant: 'outline' as const, className: 'bg-gray-100 text-gray-800' };
  };

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <DashboardLayout userType="admin">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load health reports</h3>
            <p className="text-gray-600">Please try refreshing the page</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }
  return (
    <DashboardLayout userType="admin">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Reports Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor water-related health incidents and disease patterns</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Reports
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Alert Health Officials
            </Button>
          </div>
        </div>

        {/* Health Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{healthStats.totalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+5% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Outbreaks</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{healthStats.activeOutbreaks}</div>
              <p className="text-xs text-muted-foreground">Requires immediate attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{healthStats.totalCases.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All reported cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved Cases</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{healthStats.resolvedCases.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">83.6% resolution rate</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Under Investigation</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{healthStats.underInvestigation}</div>
              <p className="text-xs text-muted-foreground">Pending analysis</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{healthStats.criticalAlerts}</div>
              <p className="text-xs text-muted-foreground">High priority</p>
            </CardContent>
          </Card>
        </div>

        {/* Health Reports Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Recent Health Incident Reports</CardTitle>
                <CardDescription>Water-related health incidents and disease outbreaks</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input 
                    placeholder="Search reports..." 
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={statusFilter} onValueChange={setStatusFilter} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All Reports</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="investigation">Investigation</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
              </TabsList>
              
              <TabsContent value={statusFilter} className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report ID</TableHead>
                      <TableHead>Patient Info</TableHead>
                      <TableHead>Disease Predicted</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Symptoms</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Report Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReports.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="text-center py-8">
                          <div className="flex flex-col items-center space-y-2">
                            <Heart className="w-8 h-8 text-gray-400" />
                            <p className="text-gray-500">No health reports found</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedReports.map((report) => {
                        const severityBadge = getSeverityBadge(report.severity);
                        const statusBadge = getStatusBadge(report.status);
                        const location = report.user?.location || report.patientLocation || null;
                        const patientName = report.reportType === 'self' 
                          ? (report.user?.name || 'Self-reported Patient')
                          : (report.patientName || report.reporter?.name || 'Unknown Patient');
                        const patientAge = report.reportType === 'self' 
                          ? (report.user?.age || report.age || null)
                          : (report.patientAge || report.age || null);

                        return (
                          <TableRow key={`health-report-${report.id}-${report.createdAt}`}>
                            <TableCell className="font-medium">HR{String(report.id).padStart(3, '0')}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <div>
                                  <div className="font-medium text-sm">{patientName}</div>
                                  <div className="text-xs text-gray-500">
                                    {patientAge ? `Age: ${patientAge}` : 'Age: N/A'} • {report.gender}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {location ? `${location.city}, ${location.state}` : 'Location not available'}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium text-sm">{report.diseasePredicted || 'Analyzing...'}</div>
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant={severityBadge.variant}
                                className={severityBadge.className}
                              >
                                {severityBadge.label} ({Math.round((report.severity || 0) * 100)}%)
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="max-w-32">
                                {report.symptoms.slice(0, 2).map((symptom: string, index: number) => (
                                  <span key={`symptom-${report.id}-${index}-${symptom}`} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full mr-1 mb-1 inline-block">
                                    {symptom}
                                  </span>
                                ))}
                                {report.symptoms.length > 2 && (
                                  <span className="text-xs text-gray-500">+{report.symptoms.length - 2} more</span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant={statusBadge.variant}
                                className={statusBadge.className}
                              >
                                {report.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {report.reportType === 'self' ? 'Self Report' : 'Volunteer Report'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">
                              {new Date(report.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  onClick={() => {
                                    setViewingReport(report);
                                    setIsViewDialogOpen(true);
                                  }}
                                >
                                  View
                                </Button>
                                <Button variant="outline" size="sm" className="text-blue-600">
                                  Investigate
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
                
                {/* Pagination Controls */}
                {filteredReports.length > itemsPerPage && (
                  <div className="flex items-center justify-between space-x-2 py-4">
                    <div className="flex-1 text-sm text-muted-foreground">
                      Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredReports.length)} of {filteredReports.length} reports
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={!hasPrevPage}
                      >
                        Previous
                      </Button>
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          const pageNum = i + 1;
                          return (
                            <Button
                              key={pageNum}
                              variant={currentPage === pageNum ? "default" : "outline"}
                              size="sm"
                              onClick={() => setCurrentPage(pageNum)}
                              className="w-8 h-8 p-0"
                            >
                              {pageNum}
                            </Button>
                          );
                        })}
                        {totalPages > 5 && (
                          <>
                            <span className="text-muted-foreground">...</span>
                            <Button
                              variant={currentPage === totalPages ? "default" : "outline"}
                              size="sm"
                              onClick={() => setCurrentPage(totalPages)}
                              className="w-8 h-8 p-0"
                            >
                              {totalPages}
                            </Button>
                          </>
                        )}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={!hasNextPage}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      
      {/* View Health Report Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Health Report Details - HR{String(viewingReport?.id || '000').padStart(3, '0')}</DialogTitle>
          </DialogHeader>
          
          {viewingReport && (
            <div className="space-y-6">
              {/* Patient Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Patient Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Name:</span>
                      <span className="text-sm text-gray-900">
                        {viewingReport.reportType === 'self' 
                          ? (viewingReport.user?.name || 'Self-reported Patient')
                          : (viewingReport.patientName || 'Unknown Patient')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Age:</span>
                      <span className="text-sm text-gray-900">
                        {viewingReport.reportType === 'self' 
                          ? (viewingReport.user?.age || viewingReport.age || 'N/A')
                          : (viewingReport.patientAge || viewingReport.age || 'N/A')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Gender:</span>
                      <span className="text-sm text-gray-900">{viewingReport.gender || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Contact:</span>
                      <span className="text-sm text-gray-900">
                        {viewingReport.patientPhone || viewingReport.user?.phone || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-sm font-medium text-gray-600">Location:</span>
                      <span className="text-sm text-gray-900 text-right">
                        {(() => {
                          const location = viewingReport.user?.location || viewingReport.patientLocation;
                          return location ? `${location.city}, ${location.state}` : 'Location not available';
                        })()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Report Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Report Type:</span>
                      <Badge variant="outline">
                        {viewingReport.reportType === 'self' ? 'Self Report' : 'Volunteer Report'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Date Reported:</span>
                      <span className="text-sm text-gray-900">
                        {new Date(viewingReport.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Last Updated:</span>
                      <span className="text-sm text-gray-900">
                        {new Date(viewingReport.updatedAt || viewingReport.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">Status:</span>
                      <Badge 
                        variant={getStatusBadge(viewingReport.status).variant}
                        className={getStatusBadge(viewingReport.status).className}
                      >
                        {viewingReport.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Medical Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Medical Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Disease & Severity</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-600">Predicted Disease:</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {viewingReport.diseasePredicted || 'Analyzing...'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-600">Severity Level:</span>
                        <Badge 
                          variant={getSeverityBadge(viewingReport.severity).variant}
                          className={getSeverityBadge(viewingReport.severity).className}
                        >
                          {getSeverityBadge(viewingReport.severity).label} ({Math.round((viewingReport.severity || 0) * 100)}%)
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Symptom Duration:</span>
                        <span className="text-sm text-gray-900">
                          {viewingReport.symptomsDuration ? `${viewingReport.symptomsDuration} days` : 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Onset:</span>
                        <span className="text-sm text-gray-900">
                          {viewingReport.symptomsOnset || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Symptoms</h4>
                    <div className="space-y-2">
                      {viewingReport.symptoms?.map((symptom: string, index: number) => (
                        <div key={`view-symptom-${index}`} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-gray-900 capitalize">{symptom}</span>
                        </div>
                      )) || <span className="text-sm text-gray-500">No symptoms recorded</span>}
                    </div>
                    
                    {viewingReport.symptomsSeverity && viewingReport.symptomsSeverity.length > 0 && (
                      <div className="mt-4">
                        <h5 className="text-sm font-medium text-gray-600 mb-2">Symptom Severity:</h5>
                        <div className="flex flex-wrap gap-1">
                          {viewingReport.symptomsSeverity.map((severity: string, index: number) => (
                            <Badge key={`severity-${index}`} variant="outline" className="text-xs">
                              {severity.replace('_', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex justify-between items-center pt-4 border-t">
                <div className="text-sm text-gray-500">
                  Report ID: HR{String(viewingReport.id).padStart(3, '0')}
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                    Close
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Update Status
                  </Button>
                  <Button variant="outline" className="text-blue-600 border-blue-600">
                    Start Investigation
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}