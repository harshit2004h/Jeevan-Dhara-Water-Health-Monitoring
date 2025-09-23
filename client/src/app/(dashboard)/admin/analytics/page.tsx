"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart3, TrendingUp, TrendingDown, Activity, MapPin, Calendar, Download, RefreshCw, Droplets, Users, AlertTriangle, CheckCircle } from 'lucide-react';

// Mock data for analytics
const waterQualityTrends = [
  { month: 'Jan', safe: 85, warning: 12, critical: 3, total: 100 },
  { month: 'Feb', safe: 87, warning: 10, critical: 3, total: 100 },
  { month: 'Mar', safe: 82, warning: 15, critical: 3, total: 100 },
  { month: 'Apr', safe: 78, warning: 18, critical: 4, total: 100 },
  { month: 'May', safe: 74, warning: 21, critical: 5, total: 100 },
  { month: 'Jun', safe: 79, warning: 16, critical: 5, total: 100 },
  { month: 'Jul', safe: 81, warning: 14, critical: 5, total: 100 },
  { month: 'Aug', safe: 83, warning: 13, critical: 4, total: 100 },
  { month: 'Sep', safe: 86, warning: 11, critical: 3, total: 100 },
];

const healthTrends = [
  { month: 'Jan', cases: 245, outbreaks: 2, resolved: 238, prevention: 15 },
  { month: 'Feb', cases: 189, outbreaks: 1, resolved: 185, prevention: 12 },
  { month: 'Mar', cases: 298, outbreaks: 3, resolved: 289, prevention: 18 },
  { month: 'Apr', cases: 432, outbreaks: 5, resolved: 421, prevention: 25 },
  { month: 'May', cases: 567, outbreaks: 7, resolved: 548, prevention: 32 },
  { month: 'Jun', cases: 389, outbreaks: 4, resolved: 382, prevention: 22 },
  { month: 'Jul', cases: 445, outbreaks: 6, resolved: 435, prevention: 28 },
  { month: 'Aug', cases: 356, outbreaks: 3, resolved: 349, prevention: 20 },
  { month: 'Sep', cases: 278, outbreaks: 2, resolved: 271, prevention: 16 },
];

const regionData = [
  { region: 'Maharashtra', waterSafe: 89, healthCases: 1456, population: 112374333, alerts: 23 },
  { region: 'Uttar Pradesh', waterSafe: 72, healthCases: 2847, population: 199812341, alerts: 45 },
  { region: 'Bihar', waterSafe: 68, healthCases: 1923, population: 104099452, alerts: 38 },
  { region: 'West Bengal', waterSafe: 75, healthCases: 1534, population: 91276115, alerts: 29 },
  { region: 'Madhya Pradesh', waterSafe: 71, healthCases: 1678, population: 72626809, alerts: 34 },
  { region: 'Tamil Nadu', waterSafe: 84, healthCases: 987, population: 72147030, alerts: 18 },
  { region: 'Rajasthan', waterSafe: 69, healthCases: 1245, population: 68548437, alerts: 31 },
  { region: 'Karnataka', waterSafe: 81, healthCases: 1123, population: 61095297, alerts: 21 },
];

const volunteerActivity = [
  { month: 'Jan', active: 1245, dataCollection: 2890, activities: 156 },
  { month: 'Feb', active: 1378, dataCollection: 3124, activities: 173 },
  { month: 'Mar', active: 1456, dataCollection: 3456, activities: 189 },
  { month: 'Apr', active: 1523, dataCollection: 3789, activities: 201 },
  { month: 'May', active: 1612, dataCollection: 4012, activities: 215 },
  { month: 'Jun', active: 1578, dataCollection: 3834, activities: 208 },
  { month: 'Jul', active: 1634, dataCollection: 4156, activities: 223 },
  { month: 'Aug', active: 1689, dataCollection: 4289, activities: 234 },
  { month: 'Sep', active: 1756, dataCollection: 4523, activities: 247 },
];

const analyticsStats = {
  totalReports: 45673,
  dataPoints: 234567,
  analysisCompleted: 98.5,
  predictionAccuracy: 94.2,
  trendingUp: 12,
  trendingDown: 8,
  totalRegions: 28,
  activeVolunteers: 1756,
  avgResponseTime: 4.2,
  systemUptime: 99.8
};

export default function AnalyticsPage() {
  // Simple chart component using CSS for visualization
  const BarChart = ({ data, title, colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'] }: any) => {
    const maxValue = Math.max(...data.map((d: any) => {
      const values = Object.values(d).slice(1).filter(v => typeof v === 'number') as number[];
      return Math.max(...values);
    }));
    
    return (
      <div className="space-y-4">
        {title && <h3 className="text-lg font-semibold">{title}</h3>}
        <div className="space-y-3">
          {data.map((item: any, index: number) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{item.month || item.region}</span>
                <span className="text-gray-500">
                  {Object.values(item).slice(1).filter(v => typeof v === 'number').reduce((a: any, b: any) => a + b, 0)}
                </span>
              </div>
              <div className="flex space-x-1 h-6">
                {Object.entries(item).slice(1).filter(([key, value]) => typeof value === 'number').map(([key, value], i) => (
                  <div
                    key={key}
                    className="flex items-center justify-center text-xs text-white font-medium rounded"
                    style={{
                      width: `${((value as number) / maxValue) * 100}%`,
                      backgroundColor: colors[i % colors.length],
                      minWidth: (value as number) > 0 ? '24px' : '0px'
                    }}
                  >
                    {(value as number) > maxValue * 0.05 ? (value as number) : ''}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const LineChart = ({ data, title, lines }: any) => {
    const maxValue = Math.max(...data.map((d: any) => Math.max(...lines.map((line: string) => d[line]))));
    
    return (
      <div className="space-y-4">
        {title && <h3 className="text-lg font-semibold">{title}</h3>}
        <div className="relative h-64 bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>0</span>
            <span>{Math.round(maxValue / 2)}</span>
            <span>{maxValue}</span>
          </div>
          
          <svg className="w-full h-48" viewBox="0 0 800 200">
            {lines.map((line: string, lineIndex: number) => {
              const points = data.map((item: any, index: number) => 
                `${index * (800 / (data.length - 1))},${200 - (item[line] / maxValue) * 200}`
              ).join(' ');
              
              const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];
              
              return (
                <g key={line}>
                  <polyline
                    fill="none"
                    stroke={colors[lineIndex]}
                    strokeWidth="3"
                    points={points}
                  />
                  {data.map((item: any, index: number) => (
                    <circle
                      key={index}
                      cx={index * (800 / (data.length - 1))}
                      cy={200 - (item[line] / maxValue) * 200}
                      r="4"
                      fill={colors[lineIndex]}
                    />
                  ))}
                </g>
              );
            })}
          </svg>
          
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            {data.map((item: any) => (
              <span key={item.month}>{item.month}</span>
            ))}
          </div>
        </div>
        
        <div className="flex space-x-4 text-sm">
          {lines.map((line: string, index: number) => {
            const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];
            return (
              <div key={line} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: colors[index] }}
                ></div>
                <span className="capitalize">{line.replace(/([A-Z])/g, ' $1')}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const DonutChart = ({ data, title, total }: any) => {
    const radius = 60;
    const centerX = 80;
    const centerY = 80;
    let currentAngle = 0;
    
    const colors = ['#10B981', '#F59E0B', '#EF4444'];
    
    return (
      <div className="space-y-4">
        {title && <h3 className="text-lg font-semibold">{title}</h3>}
        <div className="flex items-center justify-center">
          <div className="relative">
            <svg width="160" height="160" className="transform -rotate-90">
              {data.map((segment: any, index: number) => {
                const percentage = segment.value / total;
                const angle = percentage * 360;
                const largeArcFlag = angle > 180 ? 1 : 0;
                
                const x1 = centerX + radius * Math.cos((currentAngle * Math.PI) / 180);
                const y1 = centerY + radius * Math.sin((currentAngle * Math.PI) / 180);
                
                currentAngle += angle;
                
                const x2 = centerX + radius * Math.cos((currentAngle * Math.PI) / 180);
                const y2 = centerY + radius * Math.sin((currentAngle * Math.PI) / 180);
                
                const pathData = [
                  `M ${centerX} ${centerY}`,
                  `L ${x1} ${y1}`,
                  `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                  'Z'
                ].join(' ');
                
                return (
                  <path
                    key={index}
                    d={pathData}
                    fill={colors[index % colors.length]}
                    className="hover:opacity-80 cursor-pointer"
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">{total}</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          {data.map((segment: any, index: number) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: colors[index % colors.length] }}
                ></div>
                <span>{segment.label}</span>
              </div>
              <div className="flex space-x-2">
                <span className="font-medium">{segment.value}</span>
                <span className="text-gray-500">
                  ({((segment.value / total) * 100).toFixed(1)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout userType="admin">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-1">Comprehensive insights and data analysis for water and health monitoring</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Data
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Export Analytics
            </Button>
          </div>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analyticsStats.totalReports.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline w-3 h-3 mr-1 text-green-600" />
                +12.3% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Data Points</CardTitle>
              <Activity className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{analyticsStats.dataPoints.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline w-3 h-3 mr-1 text-green-600" />
                +8.7% increase
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Analysis Complete</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{analyticsStats.analysisCompleted}%</div>
              <p className="text-xs text-muted-foreground">Processing efficiency</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Volunteers</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{analyticsStats.activeVolunteers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline w-3 h-3 mr-1 text-green-600" />
                +156 this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{analyticsStats.systemUptime}%</div>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics */}
        <Tabs defaultValue="water-quality" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="water-quality">Water Quality Trends</TabsTrigger>
            <TabsTrigger value="health-analytics">Health Analytics</TabsTrigger>
            <TabsTrigger value="regional-data">Regional Analysis</TabsTrigger>
            <TabsTrigger value="volunteer-metrics">Volunteer Metrics</TabsTrigger>
          </TabsList>
          
          <TabsContent value="water-quality" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Water Quality Distribution Over Time</CardTitle>
                  <CardDescription>Monthly breakdown of water quality categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <BarChart 
                    data={waterQualityTrends} 
                    title="" 
                    colors={['#10B981', '#F59E0B', '#EF4444']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Water Safety Trends</CardTitle>
                  <CardDescription>Tracking water safety metrics over 9 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={waterQualityTrends} 
                    title="" 
                    lines={['safe', 'warning', 'critical']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Current Month Distribution</CardTitle>
                  <CardDescription>September 2025 water quality breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <DonutChart 
                    data={[
                      { label: 'Safe', value: 86 },
                      { label: 'Warning', value: 11 },
                      { label: 'Critical', value: 3 }
                    ]}
                    title=""
                    total={100}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quality Improvement Metrics</CardTitle>
                  <CardDescription>Performance indicators and trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Safe Water Sources</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '86%' }}></div>
                        </div>
                        <span className="text-sm font-bold text-green-600">86%</span>
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Warning Levels</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '11%' }}></div>
                        </div>
                        <span className="text-sm font-bold text-yellow-600">11%</span>
                        <TrendingDown className="w-4 h-4 text-green-600" />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Critical Issues</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{ width: '3%' }}></div>
                        </div>
                        <span className="text-sm font-bold text-red-600">3%</span>
                        <TrendingDown className="w-4 h-4 text-green-600" />
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">+3.4%</div>
                          <div className="text-xs text-gray-600">Monthly Improvement</div>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">247</div>
                          <div className="text-xs text-gray-600">Issues Resolved</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="health-analytics" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Health Cases Timeline</CardTitle>
                  <CardDescription>Monthly health incidents and resolution rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={healthTrends} 
                    title="" 
                    lines={['cases', 'resolved']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Disease Outbreak Tracking</CardTitle>
                  <CardDescription>Outbreak incidents and prevention programs</CardDescription>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={healthTrends} 
                    title="" 
                    lines={['outbreaks', 'prevention']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Health Impact Summary</CardTitle>
                  <CardDescription>Current month health statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <DonutChart 
                    data={[
                      { label: 'Resolved Cases', value: 271 },
                      { label: 'Active Cases', value: 7 },
                      { label: 'Prevention Programs', value: 16 }
                    ]}
                    title=""
                    total={294}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Health Performance Indicators</CardTitle>
                  <CardDescription>Key health metrics and disease categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">97.5%</div>
                        <div className="text-sm text-gray-600">Resolution Rate</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">2.3 days</div>
                        <div className="text-sm text-gray-600">Avg Response Time</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Waterborne Diseases</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-red-600 h-2 rounded-full" style={{ width: '23%' }}></div>
                          </div>
                          <span className="text-sm font-bold">23%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm">Vector-borne</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-orange-600 h-2 rounded-full" style={{ width: '18%' }}></div>
                          </div>
                          <span className="text-sm font-bold">18%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm">Contamination Related</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '31%' }}></div>
                          </div>
                          <span className="text-sm font-bold">31%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm">Other</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '28%' }}></div>
                          </div>
                          <span className="text-sm font-bold">28%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="regional-data" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Regional Water Safety Rankings</CardTitle>
                  <CardDescription>Water safety percentage by state</CardDescription>
                </CardHeader>
                <CardContent>
                  <BarChart 
                    data={regionData.map(r => ({ 
                      region: r.region.split(' ')[0], 
                      safe: r.waterSafe,
                      unsafe: 100 - r.waterSafe 
                    }))} 
                    title="" 
                    colors={['#10B981', '#EF4444']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Health Cases by Region</CardTitle>
                  <CardDescription>Total health incidents per state</CardDescription>
                </CardHeader>
                <CardContent>
                  <BarChart 
                    data={regionData.slice(0, 6).map(r => ({ 
                      region: r.region.split(' ')[0], 
                      cases: r.healthCases,
                      alerts: r.alerts
                    }))} 
                    title="" 
                    colors={['#F59E0B', '#EF4444']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Population vs Health Impact</CardTitle>
                  <CardDescription>Health impact rate per 100,000 population</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {regionData.slice(0, 5).map((region, index) => {
                      const impactRate = (region.healthCases / (region.population / 100000)).toFixed(2);
                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{region.region}</span>
                            <span className="text-gray-500">{impactRate} per 100k</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                              style={{ width: `${Math.min(parseFloat(impactRate) * 10, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regional Performance Matrix</CardTitle>
                  <CardDescription>Comprehensive regional assessment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {regionData.slice(0, 4).map((region, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-sm">{region.region}</h4>
                          <Badge 
                            variant={region.waterSafe >= 80 ? "default" : region.waterSafe >= 70 ? "secondary" : "destructive"}
                            className={
                              region.waterSafe >= 80 ? "bg-green-100 text-green-800" :
                              region.waterSafe >= 70 ? "bg-yellow-100 text-yellow-800" :
                              "bg-red-100 text-red-800"
                            }
                          >
                            {region.waterSafe >= 80 ? "Excellent" : region.waterSafe >= 70 ? "Good" : "Needs Improvement"}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-600">{region.waterSafe}%</div>
                            <div className="text-gray-600">Water Safety</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-blue-600">{(region.population / 1000000).toFixed(1)}M</div>
                            <div className="text-gray-600">Population</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-orange-600">{region.healthCases}</div>
                            <div className="text-gray-600">Health Cases</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="volunteer-metrics" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Volunteer Activity Growth</CardTitle>
                  <CardDescription>Monthly volunteer engagement trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={volunteerActivity} 
                    title="" 
                    lines={['active', 'dataCollection']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Community Activities</CardTitle>
                  <CardDescription>Volunteer-led community initiatives</CardDescription>
                </CardHeader>
                <CardContent>
                  <BarChart 
                    data={volunteerActivity.slice(-6).map(v => ({ 
                      month: v.month, 
                      activities: v.activities 
                    }))} 
                    title="" 
                    colors={['#8B5CF6']}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Volunteer Impact Summary</CardTitle>
                  <CardDescription>September 2025 volunteer contributions</CardDescription>
                </CardHeader>
                <CardContent>
                  <DonutChart 
                    data={[
                      { label: 'Data Collection', value: 4523 },
                      { label: 'Community Activities', value: 247 },
                      { label: 'Training Programs', value: 156 }
                    ]}
                    title=""
                    total={4926}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Volunteer Performance Dashboard</CardTitle>
                  <CardDescription>Key volunteer engagement metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">1,756</div>
                        <div className="text-sm text-gray-600">Active Volunteers</div>
                      </div>
                      <div className="text-center p-4 bg-indigo-50 rounded-lg">
                        <div className="text-2xl font-bold text-indigo-600">92.3%</div>
                        <div className="text-sm text-gray-600">Retention Rate</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Data Collection</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-600 h-2 rounded-full" style={{ width: '89%' }}></div>
                          </div>
                          <span className="text-sm font-bold text-green-600">89%</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Activity Completion</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                          </div>
                          <span className="text-sm font-bold text-blue-600">94%</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Training Participation</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-600 h-2 rounded-full" style={{ width: '76%' }}></div>
                          </div>
                          <span className="text-sm font-bold text-purple-600">76%</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Community Impact</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-orange-600 h-2 rounded-full" style={{ width: '87%' }}></div>
                          </div>
                          <span className="text-sm font-bold text-orange-600">87%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}