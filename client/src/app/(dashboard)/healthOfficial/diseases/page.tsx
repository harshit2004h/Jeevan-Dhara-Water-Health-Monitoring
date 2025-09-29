"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Activity, TrendingUp, AlertTriangle, Users, MapPin, Calendar, Search, Filter, Eye, Bell } from 'lucide-react';
import { 
  useGetAuthUserQuery, 
  useGetAllHealthReportsQuery, 
  useGetTotalCasesByStateQuery,
  useGetUsersByDiseaseQuery 
} from '@/state/api';
import { useMemo, useState } from 'react';
import Loading from '@/components/Loading';

// Disease name mapping for better display
const diseaseDisplayNames: Record<string, string> = {
  'CHOLERA': 'CHOLERA',
  'HEPATITIS_E': 'HEPATITIS_E', 
  'TYPHOID': 'TYPHOID Fever',
  'HEPATITIS_A': 'Hepatitis A',
  'GIARDIASIS': 'Giardiasis',
  'CRYPTOSPORIDIOSIS': 'Cryptosporidiosis',
  'OTHER': 'Other Water-related Diseases'
};

// Symptom mapping for diseases
const diseaseSymptoms: Record<string, string[]> = {
  'CHOLERA': ['Severe Diarrhea', 'VOMITING', 'DEHYDRATION', 'Shock'],
  'HEPATITIS_E': ['Bloody Diarrhea', 'Abdominal Pain', 'Fever', 'Tenesmus'],
  'TYPHOID': ['High Fever', 'Headache', 'Weakness', 'Stomach Pain'],
  'HEPATITIS_A': ['JAUNDICE', 'FATIGUE', 'NAUSEA', 'Loss of Appetite'],
  'GIARDIASIS': ['Diarrhea', 'Stomach Cramps', 'NAUSEA', 'DEHYDRATION'],
  'CRYPTOSPORIDIOSIS': ['Watery Diarrhea', 'Stomach Cramps', 'Low-grade Fever'],
  'OTHER': ['Various symptoms depending on condition']
};

// Severity classification
const getSeverityLevel = (severity: number): string => {
  if (severity >= 0.7) return 'critical';
  if (severity >= 0.5) return 'high';
  if (severity >= 0.3) return 'moderate';
  return 'low';
};

const getSeverityColor = (severity: number): string => {
  if (severity >= 0.7) return 'text-red-700 bg-red-100';
  if (severity >= 0.5) return 'text-red-600 bg-red-50';
  if (severity >= 0.3) return 'text-orange-600 bg-orange-50';
  return 'text-green-600 bg-green-50';
};

export default function DiseaseTrackingPage() {
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const { data: healthReports, isLoading: reportsLoading } = useGetAllHealthReportsQuery();
  
  // Get user's state for disease data filtering
  const userState = authUser?.userInfo?.location?.state;
  const { data: stateData } = useGetTotalCasesByStateQuery(
    { state: userState || "" }, 
    { skip: !userState }
  );

  // State for filtering and search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDisease, setSelectedDisease] = useState<string>('');

  // Transform health reports data for display
  const processedData = useMemo(() => {
    if (!healthReports?.data) {
      return {
        statistics: {
          totalReports: 0,
          selfReports: 0,
          othersReports: 0,
          criticalCases: 0,
          activeDiseases: 0,
          affectedStates: 0
        },
        diseaseBreakdown: {},
        severityBreakdown: { low: 0, medium: 0, high: 0, critical: 0 },
        recentReports: []
      };
    }

    const reports = healthReports.data;
    
    // Calculate disease breakdown
    const diseaseBreakdown = reports.reduce((acc: Record<string, number>, report: any) => {
      const disease = report.diseasePredicted;
      acc[disease] = (acc[disease] || 0) + 1;
      return acc;
    }, {});

    // Calculate severity breakdown
    const severityBreakdown = reports.reduce((acc: any, report: any) => {
      const severity = getSeverityLevel(report.severity || 0);
      acc[severity] = (acc[severity] || 0) + 1;
      return acc;
    }, { low: 0, medium: 0, high: 0, critical: 0 });

    // Get unique states/locations affected
    const affectedLocations = new Set();
    reports.forEach((report: any) => {
      const location = report.user?.location?.state || 
                     report.patientLocation?.state;
      if (location) affectedLocations.add(location);
    });

    // Get recent high-severity reports
    const recentReports = reports
      .filter((report: any) => report.severity >= 0.5)
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10);

    return {
      statistics: {
        totalReports: reports.length,
        selfReports: healthReports.statistics.selfReports,
        othersReports: healthReports.statistics.othersReports,
        criticalCases: severityBreakdown.critical + severityBreakdown.high,
        activeDiseases: Object.keys(diseaseBreakdown).length,
        affectedStates: affectedLocations.size
      },
      diseaseBreakdown,
      severityBreakdown,
      recentReports
    };
  }, [healthReports]);

  if (authLoading || reportsLoading) {
    return <Loading />;
  }

  const { statistics, diseaseBreakdown, severityBreakdown, recentReports } = processedData;

  // Filter reports based on search and selected disease
  const filteredReports = recentReports.filter((report: any) => {
    const matchesSearch = !searchTerm || 
      report.diseasePredicted.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (report.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (report.user?.location?.city || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDisease = !selectedDisease || report.diseasePredicted === selectedDisease;
    
    return matchesSearch && matchesDisease;
  });

  return (
    <DashboardLayout
      userType="healthOfficial"
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Disease Tracking Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor and track water-related disease outbreaks and epidemiological patterns</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" className="bg-red-50 text-red-700 border-red-200">
              <Bell className="w-4 h-4 mr-2" />
              {statistics.criticalCases} Critical Alert{statistics.criticalCases !== 1 ? 's' : ''}
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Report Outbreak
            </Button>
          </div>
        </div>

        {/* Disease Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Diseases</CardTitle>
              <Activity className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{statistics.activeDiseases}</div>
              <p className="text-xs text-muted-foreground">Disease types</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{statistics.totalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All reported cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Self Reports</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{statistics.selfReports}</div>
              <p className="text-xs text-muted-foreground">Self-reported</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Volunteer Reports</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{statistics.othersReports}</div>
              <p className="text-xs text-muted-foreground">By volunteers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Severity</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{severityBreakdown.low}</div>
              <p className="text-xs text-muted-foreground">Mild cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Medium Severity</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{severityBreakdown.medium}</div>
              <p className="text-xs text-muted-foreground">Moderate cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Severity</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{severityBreakdown.high}</div>
              <p className="text-xs text-muted-foreground">Severe cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-800" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">{severityBreakdown.critical}</div>
              <p className="text-xs text-muted-foreground">Critical cases</p>
            </CardContent>
          </Card>
        </div>

        {/* Disease Categories Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Disease Category Overview</CardTitle>
            <CardDescription>Current status of different water-related diseases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {Object.entries(diseaseBreakdown).map(([diseaseCode, count]) => (
                <Card key={diseaseCode} className="border-blue-200 bg-blue-50 hover:bg-blue-100 cursor-pointer"
                      onClick={() => setSelectedDisease(selectedDisease === diseaseCode ? '' : diseaseCode)}>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <h3 className="font-semibold text-blue-900 text-sm">
                        {diseaseDisplayNames[diseaseCode] || diseaseCode}
                      </h3>
                      <div className="text-2xl font-bold text-blue-700 my-2">{count as number}</div>
                      <div className="flex items-center justify-center space-x-1">
                        <div className="w-4 h-1 bg-blue-400 rounded"></div>
                        <span className="text-xs text-blue-600">Active</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Cases */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Recent Disease Reports</CardTitle>
                <CardDescription>Real-time monitoring of disease cases with moderate to high severity</CardDescription>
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
                <Button 
                  variant="outline"
                  onClick={() => {setSelectedDisease(''); setSearchTerm('');}}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No reports match your current filters.</p>
                </div>
              ) : (
                filteredReports.map((report: any) => (
                  <Card key={report.id} className={`${getSeverityColor(report.severity)} border`}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {diseaseDisplayNames[report.diseasePredicted] || report.diseasePredicted}
                            </h3>
                            <Badge className={getSeverityColor(report.severity)}>
                              {getSeverityLevel(report.severity).toUpperCase()} SEVERITY
                            </Badge>
                            <Badge variant="outline">
                              {report.reportType === 'self' ? 'Self-Reported' : 'Volunteer-Reported'}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                              <div className="flex items-center space-x-2 mb-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-medium">
                                  {report.user?.name || report.patientName || 'Unknown Patient'}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2 mb-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">
                                  {report.user?.location?.city || report.patientLocation?.city}, {' '}
                                  {report.user?.location?.state || report.patientLocation?.state}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">
                                  {new Date(report.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                            
                            <div>
                              <div className="text-sm space-y-1">
                                <div><strong>Age:</strong> {report.age || report.patientAge || 'N/A'}</div>
                                <div><strong>Gender:</strong> {report.gender || report.patientGender || 'N/A'}</div>
                                <div><strong>Severity Score:</strong> 
                                  <span className={`font-bold ml-1 ${
                                    report.severity >= 0.7 ? 'text-red-700' : 
                                    report.severity >= 0.5 ? 'text-red-600' : 
                                    report.severity >= 0.3 ? 'text-orange-600' : 'text-green-600'
                                  }`}>
                                    {(report.severity * 100).toFixed(0)}%
                                  </span>
                                </div>
                                <div><strong>Contact:</strong> {report.user?.phone || report.patientPhone || 'N/A'}</div>
                              </div>
                            </div>
                            
                            <div>
                              <div className="text-sm space-y-1">
                                <div><strong>Symptoms Duration:</strong> {report.symptomsDuration || 'N/A'} days</div>
                                <div><strong>Onset:</strong> {report.symptomsOnset || 'N/A'}</div>
                                <div><strong>Status:</strong> 
                                  <span className={`ml-1 font-medium ${
                                    report.status === 'ACTIVE' ? 'text-red-600' : 'text-green-600'
                                  }`}>
                                    {report.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold mb-2">Reported Symptoms:</h4>
                            <div className="flex flex-wrap gap-2">
                              {(report.symptoms || diseaseSymptoms[report.diseasePredicted] || []).map((symptom: string, index: number) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          {report.additionalNotes && (
                            <div>
                              <h4 className="text-sm font-semibold mb-2">Additional Notes:</h4>
                              <p className="text-sm text-gray-600">{report.additionalNotes}</p>
                            </div>
                          )}
                        </div>
                        
                        <div className="ml-6 flex flex-col space-y-2">
                          <Button className={`${
                            report.severity >= 0.7 ? 'bg-red-600 hover:bg-red-700' : 
                            report.severity >= 0.5 ? 'bg-red-500 hover:bg-red-600' : 
                            'bg-orange-600 hover:bg-orange-700'
                          }`}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                          <Button variant="outline">
                            Follow Up
                          </Button>
                          <Button variant="outline">
                            Contact Patient
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* State Statistics if available */}
        {stateData && stateData.data && stateData.data.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>State-wide Disease Statistics - {userState}</CardTitle>
              <CardDescription>Overview of disease patterns in your state</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stateData.data[0].totalCases || 0}</div>
                  <p className="text-sm text-gray-500">Total Cases</p>
                </div>
                {Object.entries(stateData.data[0].diseaseBreakdown || {}).map(([disease, count]) => (
                  <div key={disease} className="text-center">
                    <div className="text-xl font-bold text-gray-700">{count as number}</div>
                    <p className="text-xs text-gray-500">{diseaseDisplayNames[disease] || disease}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}