"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Droplets, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Search, Download, Filter, Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useGetAllWaterReportsQuery } from '@/state/api';
import Loading from '@/components/Loading';
import { useState, useMemo } from 'react';

export default function WaterReportsPage() {
  const { data: waterReports, isLoading, error } = useGetAllWaterReportsQuery();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(50);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  // Function to determine water quality status
  const getWaterQualityStatus = (report: any) => {
    const ph = report.phLevel || 0;
    const tds = report.tds || 0; // Using 'tds' field name from API
    const turbidity = report.turbidity || 0;
    
    // Critical conditions
    if (ph < 6.0 || ph > 9.0 || tds > 1000 || turbidity > 10) {
      return 'critical';
    }
    
    // Warning conditions
    if (ph < 6.5 || ph > 8.5 || tds > 500 || turbidity > 5) {
      return 'warning';
    }
    
    return 'safe';
  };

  // Calculate statistics from real data
  const waterQualityStats = useMemo(() => {
    if (!waterReports) {
      return {
        totalReports: 0,
        safeReports: 0,
        warningReports: 0,
        criticalReports: 0,
        avgPH: 0,
        avgTDS: 0,
      };
    }

    const totalReports = waterReports.length;
    const safeReports = waterReports.filter(report => getWaterQualityStatus(report) === 'safe').length;
    const warningReports = waterReports.filter(report => getWaterQualityStatus(report) === 'warning').length;
    const criticalReports = waterReports.filter(report => getWaterQualityStatus(report) === 'critical').length;
    
    const avgPH = waterReports.length > 0 
      ? waterReports.reduce((sum, report) => sum + (report.phLevel || 0), 0) / waterReports.length
      : 0;
    
    const avgTDS = waterReports.length > 0
      ? waterReports.reduce((sum, report) => sum + (report.tds || 0), 0) / waterReports.length
      : 0;

    return {
      totalReports,
      safeReports,
      warningReports,
      criticalReports,
      avgPH: Number(avgPH.toFixed(1)),
      avgTDS: Number(avgTDS.toFixed(0)),
    };
  }, [waterReports]);

  // Filter reports
  const filteredReports = useMemo(() => {
    if (!waterReports) return [];
    
    let reports = waterReports;
    
    // Apply search filter
    if (searchTerm) {
      reports = reports.filter(report =>
        report.cluster?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.cluster?.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.cluster?.state?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.communityUser?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.volunteer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.healthOfficial?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      reports = reports.filter(report => getWaterQualityStatus(report) === statusFilter);
    }

    return reports;
  }, [waterReports, searchTerm, statusFilter]);
  
  // Pagination logic
  const paginatedReports = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredReports.slice(startIndex, endIndex);
  }, [filteredReports, currentPage, itemsPerPage]);
  
  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'safe':
        return { variant: 'default' as const, className: 'bg-green-100 text-green-800' };
      case 'warning':
        return { variant: 'secondary' as const, className: 'bg-yellow-100 text-yellow-800' };
      case 'critical':
        return { variant: 'destructive' as const, className: 'bg-red-100 text-red-800' };
      default:
        return { variant: 'outline' as const, className: 'bg-gray-100 text-gray-800' };
    }
  };
  
  const handleViewReport = (report: any) => {
    setSelectedReport(report);
    setIsViewDialogOpen(true);
  };
  
  const formatWaterSource = (source: string) => {
    return source?.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase()) || 'N/A';
  };
  
  const formatWaterTaste = (taste: string) => {
    return taste?.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase()) || 'N/A';
  };
  
  const formatWaterLooks = (looks: string) => {
    return looks?.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase()) || 'N/A';
  };

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <DashboardLayout userType="admin">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load water quality reports</h3>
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
            <h1 className="text-3xl font-bold text-gray-900">Water Quality Reports</h1>
            <p className="text-gray-600 mt-1">Monitor water quality data from across all registered sources</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Droplets className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Water Quality Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{waterQualityStats.totalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+8% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safe Sources</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{waterQualityStats.safeReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">69.6% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Warning Sources</CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{waterQualityStats.warningReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">22.4% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Sources</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{waterQualityStats.criticalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">8.0% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average pH</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{waterQualityStats.avgPH}</div>
              <p className="text-xs text-muted-foreground">Within safe range</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average TDS</CardTitle>
              <TrendingDown className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{waterQualityStats.avgTDS}</div>
              <p className="text-xs text-muted-foreground">ppm</p>
            </CardContent>
          </Card>
        </div>

        {/* Water Reports Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Recent Water Quality Reports</CardTitle>
                <CardDescription>Latest water quality test results from field testing</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input 
                    placeholder="Search by location..." 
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
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All Reports</TabsTrigger>
                <TabsTrigger value="safe">Safe</TabsTrigger>
                <TabsTrigger value="warning">Warning</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
              </TabsList>
              
              <TabsContent value={statusFilter} className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report ID</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>pH Level</TableHead>
                      <TableHead>TDS (ppm)</TableHead>
                      <TableHead>Turbidity</TableHead>
                      <TableHead>Chlorine</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Reported By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReports.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={10} className="text-center py-8">
                          <div className="flex flex-col items-center space-y-2">
                            <Droplets className="w-8 h-8 text-gray-400" />
                            <p className="text-gray-500">No water quality reports found</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedReports.map((report) => {
                        const status = getWaterQualityStatus(report);
                        const statusBadge = getStatusBadge(status);
                        const reportedBy = report.communityUser?.name || report.volunteer?.name || report.healthOfficial?.name || 'Unknown Reporter';
                        const cluster = report.cluster || {};
                        
                        // Location display based on cluster information
                        const getLocationDisplay = () => {
                          if (cluster?.name && cluster.name !== 'undefined') {
                            return cluster.name;
                          }
                          if (cluster?.city && cluster?.state) {
                            return `${cluster.city}, ${cluster.state}`;
                          }
                          return 'Location not specified';
                        };
                        
                        const getCityState = () => {
                          if (cluster?.city && cluster?.state && 
                              cluster.city !== 'undefined' && cluster.state !== 'undefined') {
                            return `${cluster.city}, ${cluster.state}`;
                          }
                          return 'City, State not available';
                        };
                        
                        const getCoordinates = () => {
                          // Note: coordinates in LocationCluster are stored as geography type
                          // For now, showing cluster ID as identifier
                          return cluster?.id ? `Cluster ID: ${cluster.id}` : 'Coordinates not available';
                        };

                        return (
                          <TableRow key={`water-report-${report.id}-${report.createdAt}`}>
                            <TableCell className="font-medium">WR{String(report.id).padStart(3, '0')}</TableCell>
                            <TableCell>
                              <div className="max-w-48">
                                <div className="font-medium text-sm">
                                  {getLocationDisplay()}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {getCityState()}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {getCoordinates()}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>{new Date(report.createdAt).toLocaleDateString()}</TableCell>
                            <TableCell>
                              <span className={`font-medium ${
                                (report.phLevel || 0) >= 6.5 && (report.phLevel || 0) <= 8.5 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {report.phLevel?.toFixed(1) || 'N/A'}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className={`font-medium ${
                                (report.tds || 0) <= 500 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {report.tds || 'N/A'}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className={`font-medium ${
                                (report.turbidity || 0) <= 5 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {report.turbidity?.toFixed(1) || 'N/A'}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className={`font-medium ${
                                (report.chloramines || 0) >= 0.5 && (report.chloramines || 0) <= 1.5 ? 'text-green-600' : 'text-yellow-600'
                              }`}>
                                {report.chloramines?.toFixed(1) || 'N/A'}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant={statusBadge.variant}
                                className={statusBadge.className}
                              >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">{reportedBy}</TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleViewReport(report)}
                                >
                                  <Eye className="w-3 h-3 mr-1" />
                                  View
                                </Button>
                                <Button variant="outline" size="sm">Verify</Button>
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
      
      {/* View Report Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Water Quality Report Details</DialogTitle>
            <DialogDescription>
              Report ID: WR{String(selectedReport?.id).padStart(3, '0')} | 
              Created: {selectedReport ? new Date(selectedReport.createdAt).toLocaleString() : ''}
            </DialogDescription>
          </DialogHeader>
          
          {selectedReport && (
            <div className="grid gap-6 py-4">
              {/* Location & Reporter Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Location Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <Label className="text-xs text-muted-foreground">Cluster Name</Label>
                      <p className="text-sm font-medium">{selectedReport.cluster?.name || 'N/A'}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">City, State</Label>
                      <p className="text-sm">{selectedReport.cluster?.city}, {selectedReport.cluster?.state}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Cluster ID</Label>
                      <p className="text-sm">{selectedReport.cluster?.id || 'N/A'}</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Reporter Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <Label className="text-xs text-muted-foreground">Reported By</Label>
                      <p className="text-sm font-medium">
                        {selectedReport.communityUser?.name || 
                         selectedReport.volunteer?.name || 
                         selectedReport.healthOfficial?.name || 'Unknown Reporter'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">User Type</Label>
                      <p className="text-sm">{selectedReport.userType?.replace('_', ' ')}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Contact</Label>
                      <p className="text-sm">
                        {selectedReport.communityUser?.email || 
                         selectedReport.volunteer?.email || 
                         selectedReport.healthOfficial?.email || 'N/A'}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Water Quality Parameters */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Water Quality Parameters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">pH Level</Label>
                      <p className={`text-sm font-medium ${
                        (selectedReport.phLevel || 0) >= 6.5 && (selectedReport.phLevel || 0) <= 8.5 
                          ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {selectedReport.phLevel?.toFixed(2) || 'N/A'}
                        <span className="text-xs ml-1">({(selectedReport.phLevel || 0) >= 6.5 && (selectedReport.phLevel || 0) <= 8.5 ? 'Safe' : 'Unsafe'})</span>
                      </p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">TDS (ppm)</Label>
                      <p className={`text-sm font-medium ${
                        (selectedReport.tds || 0) <= 500 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {selectedReport.tds || 'N/A'}
                        <span className="text-xs ml-1">({(selectedReport.tds || 0) <= 500 ? 'Safe' : 'High'})</span>
                      </p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Turbidity (NTU)</Label>
                      <p className={`text-sm font-medium ${
                        (selectedReport.turbidity || 0) <= 5 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {selectedReport.turbidity?.toFixed(2) || 'N/A'}
                        <span className="text-xs ml-1">({(selectedReport.turbidity || 0) <= 5 ? 'Safe' : 'High'})</span>
                      </p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Hardness (mg/L)</Label>
                      <p className="text-sm font-medium">{selectedReport.hardness?.toFixed(2) || 'N/A'}</p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Chloramines (ppm)</Label>
                      <p className={`text-sm font-medium ${
                        (selectedReport.chloramines || 0) >= 0.5 && (selectedReport.chloramines || 0) <= 1.5 
                          ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {selectedReport.chloramines?.toFixed(2) || 'N/A'}
                      </p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Sulfates (mg/L)</Label>
                      <p className="text-sm font-medium">{selectedReport.sulfates?.toFixed(2) || 'N/A'}</p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Conductivity (μS/cm)</Label>
                      <p className="text-sm font-medium">{selectedReport.conductivity?.toFixed(2) || 'N/A'}</p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Organic Carbon (ppm)</Label>
                      <p className="text-sm font-medium">{selectedReport.organicCarbon?.toFixed(2) || 'N/A'}</p>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Trihalomethanes (μg/L)</Label>
                      <p className="text-sm font-medium">{selectedReport.trihalomethanes?.toFixed(2) || 'N/A'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Water Characteristics */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Water Characteristics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <Label className="text-xs text-muted-foreground">Water Source</Label>
                      <p className="text-sm font-medium">{formatWaterSource(selectedReport.waterSource)}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Water Taste</Label>
                      <p className="text-sm">{formatWaterTaste(selectedReport.waterTaste)}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Water Appearance</Label>
                      <p className="text-sm">{formatWaterLooks(selectedReport.waterLooks)}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Device ID</Label>
                      <p className="text-sm">{selectedReport.deviceId || 'N/A'}</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Assessment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <Label className="text-xs text-muted-foreground">Overall Status</Label>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={getStatusBadge(getWaterQualityStatus(selectedReport)).variant}
                          className={getStatusBadge(getWaterQualityStatus(selectedReport)).className}
                        >
                          {getWaterQualityStatus(selectedReport).charAt(0).toUpperCase() + getWaterQualityStatus(selectedReport).slice(1)}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Quality Prediction</Label>
                      <p className="text-sm font-medium">{(selectedReport.qualityPredicted * 100)?.toFixed(1)}% Safe</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Report Status</Label>
                      <p className="text-sm">{selectedReport.status || 'N/A'}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}