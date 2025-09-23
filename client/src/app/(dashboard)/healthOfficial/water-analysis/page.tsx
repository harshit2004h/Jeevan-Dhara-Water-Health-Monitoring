"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Droplets, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Search, Download, Filter, MapPin, Calendar } from 'lucide-react';

const mockWaterAnalysis = [
  {
    id: 'WA001',
    sampleId: 'WS2025001',
    location: 'Borewell - Sector 15, Gurgaon',
    collectionDate: '2025-09-22',
    analysisDate: '2025-09-22',
    collectedBy: 'Field Team Alpha',
    analysedBy: 'Dr. Environmental Lab',
    sourceType: 'Groundwater',
    physicalParams: {
      color: 'Colorless',
      odor: 'Odorless',
      taste: 'Normal',
      turbidity: 2.1
    },
    chemicalParams: {
      ph: 7.2,
      tds: 280,
      totalHardness: 150,
      chloride: 45,
      fluoride: 0.8,
      nitrate: 12,
      sulfate: 35,
      iron: 0.2,
      arsenic: 0.005
    },
    bacteriologicalParams: {
      totalColiforms: 0,
      fecalColiforms: 0,
      ecoli: 0,
      totalViableCount: 50
    },
    overallQuality: 'safe',
    healthRisk: 'low',
    recommendations: [
      'Water is safe for consumption',
      'Regular monitoring recommended',
      'Maintain proper storage conditions'
    ],
    complianceStatus: 'compliant',
    standardsReference: 'WHO/BIS 10500:2012'
  },
  {
    id: 'WA002',
    sampleId: 'WS2025002',
    location: 'Municipal Tank - MG Road, Bangalore',
    collectionDate: '2025-09-22',
    analysisDate: '2025-09-22',
    collectedBy: 'Field Team Beta',
    analysedBy: 'Municipal Lab',
    sourceType: 'Treated Surface Water',
    physicalParams: {
      color: 'Slightly Yellow',
      odor: 'Chlorine',
      taste: 'Chlorinated',
      turbidity: 4.2
    },
    chemicalParams: {
      ph: 6.8,
      tds: 450,
      totalHardness: 280,
      chloride: 89,
      fluoride: 1.2,
      nitrate: 25,
      sulfate: 67,
      iron: 0.8,
      arsenic: 0.01
    },
    bacteriologicalParams: {
      totalColiforms: 3,
      fecalColiforms: 1,
      ecoli: 0,
      totalViableCount: 150
    },
    overallQuality: 'warning',
    healthRisk: 'medium',
    recommendations: [
      'Boil water before consumption',
      'Increase chlorination',
      'Monitor bacterial levels closely',
      'Check distribution system for contamination'
    ],
    complianceStatus: 'non-compliant',
    standardsReference: 'WHO/BIS 10500:2012'
  },
  {
    id: 'WA003',
    sampleId: 'WS2025003',
    location: 'River Sample - Yamuna, Delhi',
    collectionDate: '2025-09-21',
    analysisDate: '2025-09-21',
    collectedBy: 'Environmental Team',
    analysedBy: 'Central Pollution Lab',
    sourceType: 'Surface Water',
    physicalParams: {
      color: 'Brown',
      odor: 'Foul',
      taste: 'Not Tested',
      turbidity: 12.5
    },
    chemicalParams: {
      ph: 8.9,
      tds: 850,
      totalHardness: 450,
      chloride: 150,
      fluoride: 0.3,
      nitrate: 85,
      sulfate: 120,
      iron: 2.5,
      arsenic: 0.08
    },
    bacteriologicalParams: {
      totalColiforms: 2400,
      fecalColiforms: 800,
      ecoli: 450,
      totalViableCount: 5000
    },
    overallQuality: 'critical',
    healthRisk: 'high',
    recommendations: [
      'Immediate treatment required before any use',
      'Not suitable for consumption without extensive treatment',
      'Investigate pollution sources',
      'Implement water treatment measures'
    ],
    complianceStatus: 'severely-non-compliant',
    standardsReference: 'WHO/BIS 10500:2012'
  },
  {
    id: 'WA004',
    sampleId: 'WS2025004',
    location: 'Community Well - Rajkot, Gujarat',
    collectionDate: '2025-09-21',
    analysisDate: '2025-09-21',
    collectedBy: 'Volunteer Team',
    analysedBy: 'District Lab',
    sourceType: 'Groundwater',
    physicalParams: {
      color: 'Colorless',
      odor: 'Odorless',
      taste: 'Normal',
      turbidity: 1.8
    },
    chemicalParams: {
      ph: 7.5,
      tds: 220,
      totalHardness: 120,
      chloride: 35,
      fluoride: 0.6,
      nitrate: 8,
      sulfate: 25,
      iron: 0.1,
      arsenic: 0.003
    },
    bacteriologicalParams: {
      totalColiforms: 0,
      fecalColiforms: 0,
      ecoli: 0,
      totalViableCount: 30
    },
    overallQuality: 'excellent',
    healthRisk: 'very-low',
    recommendations: [
      'Excellent water quality',
      'Continue current maintenance practices',
      'Regular testing every 3 months'
    ],
    complianceStatus: 'fully-compliant',
    standardsReference: 'WHO/BIS 10500:2012'
  }
];

const analysisStats = {
  totalSamples: 2847,
  samplesThisWeek: 45,
  safeSamples: 1823,
  warningSamples: 678,
  criticalSamples: 346,
  complianceRate: 64.1,
  avgProcessingTime: '4.2 hours'
};

const waterQualityStandards = {
  ph: { min: 6.5, max: 8.5, unit: '' },
  tds: { min: 0, max: 500, unit: 'mg/L' },
  turbidity: { min: 0, max: 5, unit: 'NTU' },
  totalHardness: { min: 0, max: 300, unit: 'mg/L' },
  chloride: { min: 0, max: 250, unit: 'mg/L' },
  fluoride: { min: 0.5, max: 1.5, unit: 'mg/L' },
  nitrate: { min: 0, max: 45, unit: 'mg/L' },
  iron: { min: 0, max: 0.3, unit: 'mg/L' },
  arsenic: { min: 0, max: 0.01, unit: 'mg/L' }
};

export default function WaterAnalysisPage() {
  const getParameterStatus = (param: string, value: number) => {
    const standard = waterQualityStandards[param as keyof typeof waterQualityStandards];
    if (!standard) return 'unknown';
    
    if (value >= standard.min && value <= standard.max) return 'safe';
    if (value > standard.max * 1.5 || value < standard.min * 0.5) return 'critical';
    return 'warning';
  };

  return (
    <DashboardLayout userType="healthOfficial">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Water Quality Analysis</h1>
            <p className="text-gray-600 mt-1">Comprehensive laboratory analysis and quality assessment of water samples</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Analysis
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Droplets className="w-4 h-4 mr-2" />
              New Analysis
            </Button>
          </div>
        </div>

        {/* Analysis Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Samples</CardTitle>
              <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analysisStats.totalSamples.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{analysisStats.samplesThisWeek}</div>
              <p className="text-xs text-muted-foreground">New analyses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safe Samples</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{analysisStats.safeSamples.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">64.0% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Warning</CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{analysisStats.warningSamples}</div>
              <p className="text-xs text-muted-foreground">23.8% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{analysisStats.criticalSamples}</div>
              <p className="text-xs text-muted-foreground">12.2% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
              <TrendingDown className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{analysisStats.complianceRate}%</div>
              <p className="text-xs text-muted-foreground">Within standards</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Processing Time</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{analysisStats.avgProcessingTime}</div>
              <p className="text-xs text-muted-foreground">Average</p>
            </CardContent>
          </Card>
        </div>

        {/* Water Analysis Results */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Laboratory Analysis Results</CardTitle>
                <CardDescription>Comprehensive water quality testing results and compliance assessment</CardDescription>
              </div>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search samples..." className="pl-10 w-64" />
                </div>
                <Select defaultValue="all-sources">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-sources">All Sources</SelectItem>
                    <SelectItem value="groundwater">Groundwater</SelectItem>
                    <SelectItem value="surface-water">Surface Water</SelectItem>
                    <SelectItem value="treated-water">Treated Water</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="results" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="results">Analysis Results</TabsTrigger>
                <TabsTrigger value="chemical">Chemical Parameters</TabsTrigger>
                <TabsTrigger value="bacteriological">Bacteriological</TabsTrigger>
                <TabsTrigger value="compliance">Compliance Report</TabsTrigger>
              </TabsList>
              
              <TabsContent value="results" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sample ID</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Source Type</TableHead>
                      <TableHead>Collection Date</TableHead>
                      <TableHead>Overall Quality</TableHead>
                      <TableHead>Health Risk</TableHead>
                      <TableHead>Compliance</TableHead>
                      <TableHead>Analyzed By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockWaterAnalysis.map((analysis) => (
                      <TableRow key={analysis.id}>
                        <TableCell className="font-medium">{analysis.sampleId}</TableCell>
                        <TableCell>
                          <div className="max-w-48">
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{analysis.location}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{analysis.sourceType}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">{analysis.collectionDate}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={analysis.overallQuality === 'excellent' || analysis.overallQuality === 'safe' ? 'default' : 
                                   analysis.overallQuality === 'warning' ? 'secondary' : 'destructive'}
                            className={
                              analysis.overallQuality === 'excellent' ? 'bg-green-100 text-green-800' :
                              analysis.overallQuality === 'safe' ? 'bg-green-100 text-green-800' :
                              analysis.overallQuality === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }
                          >
                            {analysis.overallQuality.charAt(0).toUpperCase() + analysis.overallQuality.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={analysis.healthRisk === 'very-low' || analysis.healthRisk === 'low' ? 'default' : 
                                   analysis.healthRisk === 'medium' ? 'secondary' : 'destructive'}
                            className={
                              analysis.healthRisk === 'very-low' || analysis.healthRisk === 'low' ? 'bg-green-100 text-green-800' :
                              analysis.healthRisk === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }
                          >
                            {analysis.healthRisk.replace('-', ' ').toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={analysis.complianceStatus.includes('compliant') && !analysis.complianceStatus.includes('non') ? 'default' : 'destructive'}
                            className={
                              analysis.complianceStatus.includes('compliant') && !analysis.complianceStatus.includes('non') ? 
                              'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }
                          >
                            {analysis.complianceStatus.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{analysis.analysedBy}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">View Report</Button>
                            <Button variant="outline" size="sm">Download</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="chemical" className="mt-6">
                <div className="space-y-6">
                  {mockWaterAnalysis.map((analysis) => (
                    <Card key={analysis.id}>
                      <CardHeader>
                        <CardTitle className="text-lg">{analysis.sampleId} - Chemical Analysis</CardTitle>
                        <CardDescription>{analysis.location}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {Object.entries(analysis.chemicalParams).map(([param, value]) => {
                            const status = getParameterStatus(param, value);
                            const standard = waterQualityStandards[param as keyof typeof waterQualityStandards];
                            return (
                              <div key={param} className="text-center p-3 border rounded-lg">
                                <div className="text-sm font-medium text-gray-700 mb-1">
                                  {param.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                </div>
                                <div className={`text-lg font-bold ${
                                  status === 'safe' ? 'text-green-600' :
                                  status === 'warning' ? 'text-yellow-600' : 'text-red-600'
                                }`}>
                                  {value} {standard?.unit}
                                </div>
                                <div className="text-xs text-gray-500">
                                  Std: {standard?.min}-{standard?.max} {standard?.unit}
                                </div>
                                <Badge 
                                  variant={status === 'safe' ? 'default' : status === 'warning' ? 'secondary' : 'destructive'}
                                  className={`text-xs mt-1 ${
                                    status === 'safe' ? 'bg-green-100 text-green-800' :
                                    status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'
                                  }`}
                                >
                                  {status.toUpperCase()}
                                </Badge>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="bacteriological" className="mt-6">
                <div className="space-y-6">
                  {mockWaterAnalysis.map((analysis) => (
                    <Card key={analysis.id}>
                      <CardHeader>
                        <CardTitle className="text-lg">{analysis.sampleId} - Bacteriological Analysis</CardTitle>
                        <CardDescription>{analysis.location}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {Object.entries(analysis.bacteriologicalParams).map(([param, value]) => (
                            <div key={param} className="text-center p-3 border rounded-lg">
                              <div className="text-sm font-medium text-gray-700 mb-1">
                                {param.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                              </div>
                              <div className={`text-lg font-bold ${
                                value === 0 ? 'text-green-600' :
                                value < 10 ? 'text-yellow-600' : 'text-red-600'
                              }`}>
                                {value}
                              </div>
                              <div className="text-xs text-gray-500">CFU/100ml</div>
                              <Badge 
                                variant={value === 0 ? 'default' : value < 10 ? 'secondary' : 'destructive'}
                                className={`text-xs mt-1 ${
                                  value === 0 ? 'bg-green-100 text-green-800' :
                                  value < 10 ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-red-100 text-red-800'
                                }`}
                              >
                                {value === 0 ? 'SAFE' : value < 10 ? 'CAUTION' : 'UNSAFE'}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="compliance" className="mt-6">
                <div className="space-y-4">
                  {mockWaterAnalysis.map((analysis) => (
                    <Card key={analysis.id} className={`${
                      analysis.complianceStatus.includes('compliant') && !analysis.complianceStatus.includes('non') ? 
                      'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                    }`}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold">{analysis.sampleId} - Compliance Report</h3>
                            <p className="text-gray-600">{analysis.location}</p>
                            <div className="mt-4">
                              <h4 className="font-semibold mb-2">Recommendations:</h4>
                              <ul className="space-y-1">
                                {analysis.recommendations.map((rec, index) => (
                                  <li key={index} className="flex items-start space-x-2">
                                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                                    <span className="text-sm">{rec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="ml-4">
                            <Badge 
                              variant={analysis.complianceStatus.includes('compliant') && !analysis.complianceStatus.includes('non') ? 'default' : 'destructive'}
                              className={
                                analysis.complianceStatus.includes('compliant') && !analysis.complianceStatus.includes('non') ? 
                                'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }
                            >
                              {analysis.complianceStatus.replace('-', ' ').toUpperCase()}
                            </Badge>
                          </div>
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