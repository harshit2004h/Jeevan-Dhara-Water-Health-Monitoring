"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Heart, TrendingUp, AlertTriangle, Users, MapPin, Calendar, Search, Filter, Download, FileText, Eye } from 'lucide-react';

const mockHealthReports = [
  {
    id: 'HR001',
    patientId: 'PAT2025001',
    reportDate: '2025-09-22',
    location: 'Primary Health Center, Gurgaon',
    chiefComplaint: 'Acute Gastroenteritis',
    symptoms: ['Diarrhea', 'Vomiting', 'Fever (101.2°F)', 'Dehydration'],
    suspectedCause: 'Contaminated Water',
    waterSource: 'Borewell - Sector 15',
    severity: 'moderate',
    ageGroup: '25-35 years',
    gender: 'Female',
    treatment: 'ORS, Antibiotics, Observation',
    status: 'recovered',
    followUpRequired: false,
    reportedBy: 'Dr. Priya Sharma',
    labResults: {
      stoolTest: 'Positive for E.coli',
      bloodTest: 'Normal',
      dehydrationLevel: 'Mild'
    }
  },
  {
    id: 'HR002',
    patientId: 'PAT2025002',
    reportDate: '2025-09-22',
    location: 'Community Health Center, Mumbai',
    chiefComplaint: 'Suspected Cholera',
    symptoms: ['Severe Diarrhea', 'Vomiting', 'Rapid Dehydration', 'Muscle Cramps'],
    suspectedCause: 'Contaminated Water Supply',
    waterSource: 'Municipal Tank - Andheri',
    severity: 'severe',
    ageGroup: '45-55 years',
    gender: 'Male',
    treatment: 'IV Fluids, Antibiotics, Isolation',
    status: 'under-treatment',
    followUpRequired: true,
    reportedBy: 'Dr. Rajesh Mehta',
    labResults: {
      stoolTest: 'Pending Culture',
      bloodTest: 'Electrolyte Imbalance',
      dehydrationLevel: 'Severe'
    }
  },
  {
    id: 'HR003',
    patientId: 'PAT2025003',
    reportDate: '2025-09-21',
    location: 'Rural Health Post, Bihar',
    chiefComplaint: 'Typhoid Fever',
    symptoms: ['High Fever', 'Headache', 'Weakness', 'Abdominal Pain'],
    suspectedCause: 'Contaminated Handpump Water',
    waterSource: 'Community Handpump',
    severity: 'moderate',
    ageGroup: '15-25 years',
    gender: 'Male',
    treatment: 'Antibiotics, Paracetamol, Rest',
    status: 'improving',
    followUpRequired: true,
    reportedBy: 'Dr. Sunita Kumar',
    labResults: {
      bloodTest: 'Positive Widal Test',
      stoolTest: 'Normal',
      dehydrationLevel: 'Mild'
    }
  },
  {
    id: 'HR004',
    patientId: 'PAT2025004',
    reportDate: '2025-09-21',
    location: 'District Hospital, Pune',
    chiefComplaint: 'Hepatitis A',
    symptoms: ['Jaundice', 'Fatigue', 'Nausea', 'Loss of Appetite'],
    suspectedCause: 'Contaminated Food/Water',
    waterSource: 'Restaurant Water Supply',
    severity: 'moderate',
    ageGroup: '35-45 years',
    gender: 'Female',
    treatment: 'Supportive Care, Rest, Diet Modification',
    status: 'stable',
    followUpRequired: true,
    reportedBy: 'Dr. Meera Joshi',
    labResults: {
      liverFunction: 'Elevated Enzymes',
      bloodTest: 'Positive HAV IgM',
      stoolTest: 'Normal'
    }
  },
  {
    id: 'HR005',
    patientId: 'PAT2025005',
    reportDate: '2025-09-20',
    location: 'Urban Health Center, Bangalore',
    chiefComplaint: 'Water Intoxication',
    symptoms: ['Nausea', 'Headache', 'Confusion', 'Seizures'],
    suspectedCause: 'Contaminated Borewell Water',
    waterSource: 'Private Borewell',
    severity: 'severe',
    ageGroup: '5-15 years',
    gender: 'Male',
    treatment: 'Emergency Treatment, IV Management',
    status: 'recovered',
    followUpRequired: false,
    reportedBy: 'Dr. Amit Singh',
    labResults: {
      bloodTest: 'Electrolyte Imbalance',
      toxicology: 'Heavy Metal Traces',
      neurologicalExam: 'Normal'
    }
  }
];

const reportStats = {
  totalReports: 1247,
  newReports: 23,
  criticalCases: 8,
  underTreatment: 45,
  recovered: 1156,
  pendingFollowUp: 38,
  waterRelatedCases: 892
};

export default function HealthReportsPage() {
  return (
    <DashboardLayout userType="healthOfficial">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Reports Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor and analyze water-related health incidents and patient reports</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <FileText className="w-4 h-4 mr-2" />
              New Report
            </Button>
          </div>
        </div>

        {/* Health Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportStats.totalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All submissions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Reports</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{reportStats.newReports}</div>
              <p className="text-xs text-muted-foreground">Last 24 hours</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Cases</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{reportStats.criticalCases}</div>
              <p className="text-xs text-muted-foreground">Immediate attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Under Treatment</CardTitle>
              <Heart className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{reportStats.underTreatment}</div>
              <p className="text-xs text-muted-foreground">Active cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recovered</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{reportStats.recovered.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">92.7% recovery rate</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Follow-up</CardTitle>
              <Calendar className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{reportStats.pendingFollowUp}</div>
              <p className="text-xs text-muted-foreground">Pending visits</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Water-Related</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{reportStats.waterRelatedCases}</div>
              <p className="text-xs text-muted-foreground">71.5% of all cases</p>
            </CardContent>
          </Card>
        </div>

        {/* Health Reports Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Patient Health Reports</CardTitle>
                <CardDescription>Detailed water-related health incident reports and patient management</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search reports..." className="pl-10 w-64" />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="all">All Reports</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="treatment">Treatment</TabsTrigger>
                <TabsTrigger value="followup">Follow-up</TabsTrigger>
                <TabsTrigger value="recovered">Recovered</TabsTrigger>
                <TabsTrigger value="water-related">Water Cases</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report ID</TableHead>
                      <TableHead>Patient Info</TableHead>
                      <TableHead>Chief Complaint</TableHead>
                      <TableHead>Water Source</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Lab Results</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Reported By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockHealthReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-sm">{report.patientId}</div>
                            <div className="text-xs text-gray-500">{report.ageGroup} • {report.gender}</div>
                            <div className="text-xs text-gray-500">{report.reportDate}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-32">
                            <div className="font-medium text-sm">{report.chiefComplaint}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              {report.symptoms.slice(0, 2).join(', ')}
                              {report.symptoms.length > 2 && ' +' + (report.symptoms.length - 2) + ' more'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-24">
                            <div className="text-sm font-medium">{report.waterSource}</div>
                            <div className="text-xs text-gray-500">{report.suspectedCause}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={report.severity === 'severe' ? 'destructive' : 
                                   report.severity === 'moderate' ? 'secondary' : 'outline'}
                            className={
                              report.severity === 'severe' ? 'bg-red-100 text-red-800' :
                              report.severity === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }
                          >
                            {report.severity.charAt(0).toUpperCase() + report.severity.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={report.status === 'recovered' ? 'default' : 
                                   report.status === 'under-treatment' ? 'destructive' : 'secondary'}
                            className={
                              report.status === 'recovered' ? 'bg-green-100 text-green-800' :
                              report.status === 'under-treatment' ? 'bg-red-100 text-red-800' :
                              report.status === 'improving' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }
                          >
                            {report.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-28">
                            {Object.entries(report.labResults).slice(0, 2).map(([key, value], index) => (
                              <div key={index} className="text-xs">
                                <span className="font-medium">{key}:</span> {value}
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-gray-400" />
                            <span className="text-xs">{report.location.split(',')[0]}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{report.reportedBy}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                            <Button variant="outline" size="sm">
                              Edit
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="critical" className="mt-6">
                <div className="space-y-4">
                  {mockHealthReports.filter(report => report.severity === 'severe').map((report) => (
                    <Card key={report.id} className="border-red-200 bg-red-50">
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <AlertTriangle className="w-5 h-5 text-red-600" />
                              <h3 className="text-lg font-semibold text-red-900">{report.chiefComplaint}</h3>
                              <Badge variant="destructive">CRITICAL</Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <p><strong>Patient:</strong> {report.patientId} ({report.ageGroup}, {report.gender})</p>
                                <p><strong>Location:</strong> {report.location}</p>
                                <p><strong>Water Source:</strong> {report.waterSource}</p>
                              </div>
                              <div>
                                <p><strong>Status:</strong> {report.status.replace('-', ' ').toUpperCase()}</p>
                                <p><strong>Treatment:</strong> {report.treatment}</p>
                                <p><strong>Follow-up:</strong> {report.followUpRequired ? 'Required' : 'Not Required'}</p>
                              </div>
                            </div>
                          </div>
                          <Button variant="destructive">
                            Immediate Action
                          </Button>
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