"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Activity, TrendingUp, AlertTriangle, Users, MapPin, Calendar, Search, Filter, Eye, Bell } from 'lucide-react';

const mockDiseaseOutbreaks = [
  {
    id: 'OUT001',
    diseaseName: 'Acute Gastroenteritis',
    startDate: '2025-09-18',
    location: 'Andheri West, Mumbai, Maharashtra',
    affectedPopulation: 156,
    confirmedCases: 89,
    suspectedCases: 67,
    deaths: 0,
    recoveries: 45,
    status: 'active',
    severity: 'moderate',
    sourceIdentified: true,
    waterSource: 'Municipal Water Tank - Contaminated',
    ageGroupMostAffected: '25-45 years',
    symptoms: ['Diarrhea', 'Vomiting', 'Stomach Cramps', 'Fever'],
    preventiveMeasures: [
      'Water supply disinfection initiated',
      'Public health advisory issued',
      'Temporary water distribution arranged'
    ],
    epidemiologicalLink: 'Common water source contamination',
    lastUpdated: '2025-09-22 14:30'
  },
  {
    id: 'OUT002',
    diseaseName: 'Cholera',
    startDate: '2025-09-20',
    location: 'Rural Districts, Bihar',
    affectedPopulation: 1250,
    confirmedCases: 45,
    suspectedCases: 78,
    deaths: 2,
    recoveries: 28,
    status: 'critical',
    severity: 'high',
    sourceIdentified: true,
    waterSource: 'Community Handpumps - Multiple Sources',
    ageGroupMostAffected: 'All ages',
    symptoms: ['Severe Diarrhea', 'Vomiting', 'Dehydration', 'Shock'],
    preventiveMeasures: [
      'Emergency medical camps established',
      'Water sources being disinfected',
      'Oral rehydration therapy distribution',
      'Health education campaigns'
    ],
    epidemiologicalLink: 'Contaminated groundwater sources',
    lastUpdated: '2025-09-22 16:15'
  },
  {
    id: 'OUT003',
    diseaseName: 'Typhoid Fever',
    startDate: '2025-09-15',
    location: 'Old City, Hyderabad, Telangana',
    affectedPopulation: 340,
    confirmedCases: 23,
    suspectedCases: 34,
    deaths: 0,
    recoveries: 18,
    status: 'controlled',
    severity: 'low',
    sourceIdentified: true,
    waterSource: 'Private Borewell - Sewage Contamination',
    ageGroupMostAffected: '15-30 years',
    symptoms: ['High Fever', 'Headache', 'Weakness', 'Stomach Pain'],
    preventiveMeasures: [
      'Affected borewell sealed',
      'Alternative water supply arranged',
      'Vaccination drive initiated',
      'Sanitation improvements'
    ],
    epidemiologicalLink: 'Sewage contamination of water source',
    lastUpdated: '2025-09-22 10:20'
  },
  {
    id: 'OUT004',
    diseaseName: 'Hepatitis A',
    startDate: '2025-09-12',
    location: 'IT Corridor, Bangalore, Karnataka',
    affectedPopulation: 89,
    confirmedCases: 12,
    suspectedCases: 15,
    deaths: 0,
    recoveries: 8,
    status: 'contained',
    severity: 'low',
    sourceIdentified: true,
    waterSource: 'Restaurant/Food Court Water Supply',
    ageGroupMostAffected: '20-40 years',
    symptoms: ['Jaundice', 'Fatigue', 'Nausea', 'Loss of Appetite'],
    preventiveMeasures: [
      'Food establishments inspected',
      'Water quality testing increased',
      'Health screening for employees',
      'Public awareness campaigns'
    ],
    epidemiologicalLink: 'Contaminated food and water in commercial establishments',
    lastUpdated: '2025-09-22 08:45'
  },
  {
    id: 'OUT005',
    diseaseName: 'Dysentery',
    startDate: '2025-09-10',
    location: 'Slum Areas, Delhi',
    affectedPopulation: 567,
    confirmedCases: 67,
    suspectedCases: 89,
    deaths: 1,
    recoveries: 54,
    status: 'monitoring',
    severity: 'moderate',
    sourceIdentified: false,
    waterSource: 'Multiple sources under investigation',
    ageGroupMostAffected: '0-15 years',
    symptoms: ['Bloody Diarrhea', 'Abdominal Pain', 'Fever', 'Tenesmus'],
    preventiveMeasures: [
      'Door-to-door health screening',
      'Water source testing ongoing',
      'Sanitation drive initiated',
      'Medical camps deployed'
    ],
    epidemiologicalLink: 'Investigation ongoing',
    lastUpdated: '2025-09-22 12:00'
  }
];

const diseaseStats = {
  activeOutbreaks: 5,
  totalCases: 2847,
  confirmedCases: 236,
  suspectedCases: 283,
  recoveries: 153,
  deaths: 3,
  criticalOutbreaks: 1,
  areasAffected: 12
};

const diseaseCategories = [
  { name: 'Gastroenteritis', cases: 1245, trend: 'up', color: 'blue' },
  { name: 'Cholera', cases: 123, trend: 'up', color: 'red' },
  { name: 'Typhoid', cases: 567, trend: 'down', color: 'yellow' },
  { name: 'Hepatitis A', cases: 89, trend: 'stable', color: 'green' },
  { name: 'Dysentery', cases: 823, trend: 'up', color: 'purple' }
];

export default function DiseaseTrackingPage() {
  return (
    <DashboardLayout userType="healthOfficial">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Disease Tracking Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor and track water-related disease outbreaks and epidemiological patterns</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" className="bg-red-50 text-red-700 border-red-200">
              <Bell className="w-4 h-4 mr-2" />
              {diseaseStats.criticalOutbreaks} Critical Alert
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
              <CardTitle className="text-sm font-medium">Active Outbreaks</CardTitle>
              <Activity className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{diseaseStats.activeOutbreaks}</div>
              <p className="text-xs text-muted-foreground">Currently monitored</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{diseaseStats.totalCases.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All reported cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{diseaseStats.confirmedCases}</div>
              <p className="text-xs text-muted-foreground">Lab confirmed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Suspected</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{diseaseStats.suspectedCases}</div>
              <p className="text-xs text-muted-foreground">Under investigation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recoveries</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{diseaseStats.recoveries}</div>
              <p className="text-xs text-muted-foreground">Fully recovered</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Deaths</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-700" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700">{diseaseStats.deaths}</div>
              <p className="text-xs text-muted-foreground">Fatalities reported</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-800" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">{diseaseStats.criticalOutbreaks}</div>
              <p className="text-xs text-muted-foreground">High priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Areas Affected</CardTitle>
              <MapPin className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{diseaseStats.areasAffected}</div>
              <p className="text-xs text-muted-foreground">Geographic regions</p>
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
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {diseaseCategories.map((disease, index) => (
                <Card key={index} className={`border-${disease.color}-200 bg-${disease.color}-50`}>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <h3 className={`font-semibold text-${disease.color}-900`}>{disease.name}</h3>
                      <div className={`text-2xl font-bold text-${disease.color}-700 my-2`}>{disease.cases}</div>
                      <div className="flex items-center justify-center space-x-1">
                        {disease.trend === 'up' ? (
                          <TrendingUp className="w-4 h-4 text-red-500" />
                        ) : disease.trend === 'down' ? (
                          <TrendingUp className="w-4 h-4 text-green-500 rotate-180" />
                        ) : (
                          <div className="w-4 h-1 bg-gray-400 rounded"></div>
                        )}
                        <span className={`text-xs ${
                          disease.trend === 'up' ? 'text-red-600' :
                          disease.trend === 'down' ? 'text-green-600' : 'text-gray-600'
                        }`}>
                          {disease.trend === 'up' ? 'Rising' : disease.trend === 'down' ? 'Declining' : 'Stable'}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Outbreaks */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Active Disease Outbreaks</CardTitle>
                <CardDescription>Real-time monitoring of ongoing disease outbreaks</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search outbreaks..." className="pl-10 w-64" />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="active" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="controlled">Controlled</TabsTrigger>
                <TabsTrigger value="contained">Contained</TabsTrigger>
                <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-6 space-y-4">
                {mockDiseaseOutbreaks.filter(outbreak => ['active', 'critical'].includes(outbreak.status)).map((outbreak) => (
                  <Card key={outbreak.id} className={`${
                    outbreak.status === 'critical' ? 'border-red-200 bg-red-50' : 'border-orange-200 bg-orange-50'
                  }`}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <h3 className="text-lg font-semibold text-gray-900">{outbreak.diseaseName}</h3>
                            <Badge 
                              variant={outbreak.status === 'critical' ? 'destructive' : 'secondary'}
                              className={
                                outbreak.status === 'critical' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                              }
                            >
                              {outbreak.status.toUpperCase()}
                            </Badge>
                            <Badge 
                              variant={outbreak.severity === 'high' ? 'destructive' : 'outline'}
                              className={
                                outbreak.severity === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                              }
                            >
                              {outbreak.severity.toUpperCase()} SEVERITY
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                              <div className="flex items-center space-x-2 mb-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-medium">{outbreak.location}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">Started: {outbreak.startDate}</span>
                              </div>
                            </div>
                            
                            <div>
                              <div className="text-sm space-y-1">
                                <div><strong>Affected Population:</strong> {outbreak.affectedPopulation.toLocaleString()}</div>
                                <div><strong>Confirmed Cases:</strong> <span className="text-red-600 font-bold">{outbreak.confirmedCases}</span></div>
                                <div><strong>Suspected Cases:</strong> <span className="text-yellow-600 font-bold">{outbreak.suspectedCases}</span></div>
                                <div><strong>Recoveries:</strong> <span className="text-green-600 font-bold">{outbreak.recoveries}</span></div>
                                {outbreak.deaths > 0 && (
                                  <div><strong>Deaths:</strong> <span className="text-red-700 font-bold">{outbreak.deaths}</span></div>
                                )}
                              </div>
                            </div>
                            
                            <div>
                              <div className="text-sm space-y-1">
                                <div><strong>Water Source:</strong> {outbreak.waterSource}</div>
                                <div><strong>Most Affected Age:</strong> {outbreak.ageGroupMostAffected}</div>
                                <div><strong>Source Identified:</strong> {outbreak.sourceIdentified ? 'Yes' : 'No'}</div>
                                <div><strong>Last Updated:</strong> {outbreak.lastUpdated}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold mb-2">Common Symptoms:</h4>
                            <div className="flex flex-wrap gap-2">
                              {outbreak.symptoms.map((symptom, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-semibold mb-2">Preventive Measures Taken:</h4>
                            <ul className="text-sm space-y-1">
                              {outbreak.preventiveMeasures.map((measure, index) => (
                                <li key={index} className="flex items-start space-x-2">
                                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                                  <span>{measure}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        <div className="ml-6 flex flex-col space-y-2">
                          <Button className={outbreak.status === 'critical' ? 'bg-red-600 hover:bg-red-700' : 'bg-orange-600 hover:bg-orange-700'}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                          <Button variant="outline">
                            Update Status
                          </Button>
                          <Button variant="outline">
                            Contact Team
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="critical" className="mt-6">
                <div className="space-y-4">
                  {mockDiseaseOutbreaks.filter(outbreak => outbreak.status === 'critical').map((outbreak) => (
                    <Card key={outbreak.id} className="border-red-200 bg-red-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center space-x-4">
                          <AlertTriangle className="w-8 h-8 text-red-600" />
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-red-900">{outbreak.diseaseName} Outbreak</h3>
                            <p className="text-red-700">{outbreak.location}</p>
                            <p className="text-red-600 text-sm">
                              {outbreak.confirmedCases} confirmed cases, {outbreak.deaths} deaths reported
                            </p>
                          </div>
                          <Button variant="destructive">
                            Emergency Response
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