"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  Settings, 
  Users, 
  Shield, 
  Bell, 
  Database, 
  Mail, 
  Globe, 
  Lock, 
  Save,
  RefreshCw,
  Download,
  Upload,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { 
  useGetAuthUserQuery,
  useGetUsersByFilterQuery,
  useGetAllWaterReportsQuery,
  useGetAllHealthReportsQuery,
  useGetActiveAlertsQuery
} from '@/state/api';
import Loading from '@/components/Loading';
import { useMemo } from 'react';

export default function AdminSettingsPage() {
  const { data: authUser } = useGetAuthUserQuery();
  const { data: usersData, isLoading: isLoadingUsers } = useGetUsersByFilterQuery({});
  const { data: waterReports, isLoading: isLoadingWater } = useGetAllWaterReportsQuery();
  const { data: healthReportsData, isLoading: isLoadingHealth } = useGetAllHealthReportsQuery();
  const { data: activeAlerts, isLoading: isLoadingAlerts } = useGetActiveAlertsQuery();

  const systemStats = useMemo(() => {
    if (isLoadingUsers || isLoadingWater || isLoadingHealth || isLoadingAlerts) {
      return {
        totalUsers: 0,
        totalReports: 0,
        totalAlerts: 0,
        volunteers: 0,
        communityUsers: 0,
        healthOfficials: 0,
        admins: 0
      };
    }

    const users = usersData?.users || [];
    const volunteers = users.filter(user => user.userType === 'VOLUNTEER').length;
    const communityUsers = users.filter(user => user.userType === 'COMMUNITY_USER').length;
    const healthOfficials = users.filter(user => user.userType === 'HEALTH_OFFICIAL').length;
    const admins = users.filter(user => user.userType === 'ADMIN').length;

    return {
      totalUsers: users.length,
      totalReports: (waterReports?.length || 0) + (healthReportsData?.data?.length || 0),
      totalAlerts: activeAlerts?.length || 0,
      volunteers,
      communityUsers,
      healthOfficials,
      admins
    };
  }, [usersData, waterReports, healthReportsData, activeAlerts, isLoadingUsers, isLoadingWater, isLoadingHealth, isLoadingAlerts]);

  const systemSettings = {
    general: {
      systemName: 'Jeevan Dhara Water Health Monitoring System',
      version: '2.1.3',
      environment: 'production',
      timeZone: 'Asia/Kolkata',
      language: 'English',
      dateFormat: 'DD/MM/YYYY',
      currency: 'INR'
    },
    security: {
      passwordComplexity: true,
      twoFactorAuth: true,
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      passwordExpiry: 90,
      encryptionLevel: 'AES-256'
    },
    notifications: {
      emailEnabled: true,
      smsEnabled: true,
      pushEnabled: true,
      alertThreshold: 'medium',
      batchNotifications: false,
      quietHours: '22:00-06:00'
    },
    database: {
      backupFrequency: 'daily',
      retentionPeriod: 365,
      compressionEnabled: true,
      autoCleanup: true,
      indexOptimization: true,
      queryTimeout: 30
    },
    integration: {
      apiRateLimit: 1000,
      webhookEnabled: true,
      externalSystemSync: true,
      dataExportFormat: 'JSON',
      realTimeUpdates: true,
      cachingEnabled: true
    }
  };

  const userRoles = [
    { id: 'admin', name: 'System Administrator', permissions: ['all'], count: systemStats.admins },
    { id: 'health-official', name: 'Health Official', permissions: ['health-reports', 'alerts', 'analysis'], count: systemStats.healthOfficials },
    { id: 'community-user', name: 'Community User', permissions: ['report', 'view-alerts'], count: systemStats.communityUsers },
    { id: 'volunteer', name: 'Volunteer', permissions: ['data-collection', 'activities'], count: systemStats.volunteers }
  ];

  const systemLogs = [
    { timestamp: '2025-09-28T10:30:00Z', level: 'INFO', message: 'System backup completed successfully', user: 'System' },
    { timestamp: '2025-09-28T09:15:00Z', level: 'WARNING', message: `${systemStats.totalAlerts} active alerts detected`, user: 'Alert System' },
    { timestamp: '2025-09-28T08:45:00Z', level: 'INFO', message: `Total users in system: ${systemStats.totalUsers}`, user: 'Registration System' },
    { timestamp: '2025-09-28T07:30:00Z', level: 'INFO', message: `Reports processed today: ${systemStats.totalReports}`, user: 'Data Processing' },
    { timestamp: '2025-09-28T06:00:00Z', level: 'INFO', message: 'Daily data aggregation completed', user: 'Scheduler' }
  ];

  if (isLoadingUsers || isLoadingWater || isLoadingHealth || isLoadingAlerts) {
    return <Loading />;
  }
  return (
    <DashboardLayout 
      userType="admin"
      userName={authUser?.userInfo?.name || "Admin User"}
      userEmail={authUser?.userInfo?.email || "admin@jeevandhara.gov.in"}
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
            <p className="text-gray-600 mt-1">Configure system parameters, security settings, and administrative preferences</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Config
            </Button>
            <Button variant="outline">
              <Upload className="w-4 h-4 mr-2" />
              Import Config
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Settings Tabs */}
        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="general" className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="users">User Management</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="database">Database</TabsTrigger>
                <TabsTrigger value="logs">System Logs</TabsTrigger>
              </TabsList>
              
              <TabsContent value="general" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Settings className="w-5 h-5" />
                      <span>General System Configuration</span>
                    </CardTitle>
                    <CardDescription>Basic system settings and preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="systemName">System Name</Label>
                        <Input id="systemName" defaultValue={systemSettings.general.systemName} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="version">Version</Label>
                        <Input id="version" defaultValue={systemSettings.general.version} disabled />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="environment">Environment</Label>
                        <Select defaultValue={systemSettings.general.environment}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="development">Development</SelectItem>
                            <SelectItem value="staging">Staging</SelectItem>
                            <SelectItem value="production">Production</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timeZone">Time Zone</Label>
                        <Select defaultValue={systemSettings.general.timeZone}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                            <SelectItem value="UTC">UTC</SelectItem>
                            <SelectItem value="Asia/Dubai">Asia/Dubai (GST)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="language">Default Language</Label>
                        <Select defaultValue={systemSettings.general.language}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="English">English</SelectItem>
                            <SelectItem value="Hindi">Hindi</SelectItem>
                            <SelectItem value="Bengali">Bengali</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dateFormat">Date Format</Label>
                        <Select defaultValue={systemSettings.general.dateFormat}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                            <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                            <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="w-5 h-5" />
                      <span>Security & Authentication</span>
                    </CardTitle>
                    <CardDescription>Configure security policies and authentication settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Password Complexity</Label>
                            <p className="text-sm text-gray-500">Require complex passwords</p>
                          </div>
                          <Switch defaultChecked={systemSettings.security.passwordComplexity} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Two-Factor Authentication</Label>
                            <p className="text-sm text-gray-500">Enable 2FA for all users</p>
                          </div>
                          <Switch defaultChecked={systemSettings.security.twoFactorAuth} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                          <Input 
                            id="sessionTimeout" 
                            type="number" 
                            defaultValue={systemSettings.security.sessionTimeout} 
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                          <Input 
                            id="maxLoginAttempts" 
                            type="number" 
                            defaultValue={systemSettings.security.maxLoginAttempts} 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
                          <Input 
                            id="passwordExpiry" 
                            type="number" 
                            defaultValue={systemSettings.security.passwordExpiry} 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="encryption">Encryption Level</Label>
                          <Select defaultValue={systemSettings.security.encryptionLevel}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="AES-128">AES-128</SelectItem>
                              <SelectItem value="AES-256">AES-256</SelectItem>
                              <SelectItem value="RSA-2048">RSA-2048</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="users" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="w-5 h-5" />
                      <span>User Roles & Permissions</span>
                    </CardTitle>
                    <CardDescription>Manage user roles and access permissions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {userRoles.map((role) => (
                        <div key={role.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3">
                              <div>
                                <h3 className="font-semibold">{role.name}</h3>
                                <p className="text-sm text-gray-500">
                                  {role.count} users • Permissions: {role.permissions.join(', ')}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{role.count} users</Badge>
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button variant="outline" size="sm">View Users</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6">
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Users className="w-4 h-4 mr-2" />
                        Create New Role
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Bell className="w-5 h-5" />
                      <span>Notification Settings</span>
                    </CardTitle>
                    <CardDescription>Configure system notifications and alerts</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Email Notifications</Label>
                            <p className="text-sm text-gray-500">Send alerts via email</p>
                          </div>
                          <Switch defaultChecked={systemSettings.notifications.emailEnabled} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>SMS Notifications</Label>
                            <p className="text-sm text-gray-500">Send alerts via SMS</p>
                          </div>
                          <Switch defaultChecked={systemSettings.notifications.smsEnabled} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Push Notifications</Label>
                            <p className="text-sm text-gray-500">Browser push notifications</p>
                          </div>
                          <Switch defaultChecked={systemSettings.notifications.pushEnabled} />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="alertThreshold">Alert Threshold</Label>
                          <Select defaultValue={systemSettings.notifications.alertThreshold}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="critical">Critical Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="quietHours">Quiet Hours</Label>
                          <Input 
                            id="quietHours" 
                            defaultValue={systemSettings.notifications.quietHours}
                            placeholder="HH:MM-HH:MM"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Batch Notifications</Label>
                            <p className="text-sm text-gray-500">Group similar alerts</p>
                          </div>
                          <Switch defaultChecked={systemSettings.notifications.batchNotifications} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="database" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Database className="w-5 h-5" />
                      <span>Database & Storage</span>
                    </CardTitle>
                    <CardDescription>Configure database settings and data retention policies</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="backupFrequency">Backup Frequency</Label>
                          <Select defaultValue={systemSettings.database.backupFrequency}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="hourly">Hourly</SelectItem>
                              <SelectItem value="daily">Daily</SelectItem>
                              <SelectItem value="weekly">Weekly</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="retentionPeriod">Data Retention (days)</Label>
                          <Input 
                            id="retentionPeriod" 
                            type="number" 
                            defaultValue={systemSettings.database.retentionPeriod} 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="queryTimeout">Query Timeout (seconds)</Label>
                          <Input 
                            id="queryTimeout" 
                            type="number" 
                            defaultValue={systemSettings.database.queryTimeout} 
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Compression Enabled</Label>
                            <p className="text-sm text-gray-500">Compress stored data</p>
                          </div>
                          <Switch defaultChecked={systemSettings.database.compressionEnabled} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Auto Cleanup</Label>
                            <p className="text-sm text-gray-500">Automatic old data cleanup</p>
                          </div>
                          <Switch defaultChecked={systemSettings.database.autoCleanup} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Index Optimization</Label>
                            <p className="text-sm text-gray-500">Optimize database indexes</p>
                          </div>
                          <Switch defaultChecked={systemSettings.database.indexOptimization} />
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 flex space-x-4">
                      <Button variant="outline">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Optimize Database
                      </Button>
                      <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Create Backup
                      </Button>
                      <Button variant="outline" className="text-red-600 border-red-300">
                        <Database className="w-4 h-4 mr-2" />
                        Maintenance Mode
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="logs" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5" />
                      <span>System Logs & Monitoring</span>
                    </CardTitle>
                    <CardDescription>Monitor system activity and troubleshoot issues</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex space-x-2">
                          <Select defaultValue="all">
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Levels</SelectItem>
                              <SelectItem value="error">Errors</SelectItem>
                              <SelectItem value="warning">Warnings</SelectItem>
                              <SelectItem value="info">Info</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button variant="outline">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Refresh
                          </Button>
                        </div>
                        <Button variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Export Logs
                        </Button>
                      </div>
                      <div className="border rounded-lg">
                        {systemLogs.map((log, index) => (
                          <div key={index} className={`p-4 border-b last:border-b-0 ${
                            log.level === 'ERROR' ? 'bg-red-50' :
                            log.level === 'WARNING' ? 'bg-yellow-50' : 'bg-gray-50'
                          }`}>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <Badge 
                                    variant={log.level === 'ERROR' ? 'destructive' : 
                                           log.level === 'WARNING' ? 'secondary' : 'default'}
                                    className={
                                      log.level === 'ERROR' ? 'bg-red-100 text-red-800' :
                                      log.level === 'WARNING' ? 'bg-yellow-100 text-yellow-800' :
                                      'bg-green-100 text-green-800'
                                    }
                                  >
                                    {log.level}
                                  </Badge>
                                  <span className="text-sm text-gray-500">
                                    {new Date(log.timestamp).toLocaleString()}
                                  </span>
                                  <span className="text-sm text-gray-500">by {log.user}</span>
                                </div>
                                <p className="text-sm">{log.message}</p>
                              </div>
                              <Button variant="ghost" size="sm">
                                View Details
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
