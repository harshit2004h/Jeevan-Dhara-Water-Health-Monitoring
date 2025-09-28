"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Users, UserCheck, UserX, Shield, Search, Plus, Filter, Edit, Trash2 } from 'lucide-react';
import {
  useGetAuthUserQuery,
  useGetUsersByFilterQuery,
  useDeleteAdminByIdMutation,
  useDeleteHealthOfficialByIdMutation,
  useDeleteVolunteerByIdMutation,
  useDeleteCommunityUserByIdMutation,
  useUpdateAdminByIdMutation,
  useUpdateHealthOfficialByIdMutation,
  useUpdateVolunteerByIdMutation,
  useUpdateCommunityUserByIdMutation,
} from '@/state/api';
import Loading from '@/components/Loading';
import React from 'react';

export default function UserManagementPage() {
  const [activeTab, setActiveTab] = React.useState('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [editingUser, setEditingUser] = React.useState<any>(null);
  const [editFormData, setEditFormData] = React.useState<any>({});
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const usersPerPage = 30;
  
  const { data: authUser } = useGetAuthUserQuery();
  
  // Get users based on active tab
  const { data: usersData, isLoading, error } = useGetUsersByFilterQuery({
    role: (activeTab === 'all' ? 'ALL' : activeTab.toUpperCase()) as
      | 'ALL'
      | 'ADMIN'
      | 'HEALTH_OFFICIAL'
      | 'VOLUNTEER'
      | 'COMMUNITY_USER'
      | undefined
  });
  
  // Delete mutations
  const [deleteAdmin] = useDeleteAdminByIdMutation();
  const [deleteHealthOfficial] = useDeleteHealthOfficialByIdMutation();
  const [deleteVolunteer] = useDeleteVolunteerByIdMutation();
  const [deleteCommunityUser] = useDeleteCommunityUserByIdMutation();
  
  // Update mutations
  const [updateAdmin] = useUpdateAdminByIdMutation();
  const [updateHealthOfficial] = useUpdateHealthOfficialByIdMutation();
  const [updateVolunteer] = useUpdateVolunteerByIdMutation();
  const [updateCommunityUser] = useUpdateCommunityUserByIdMutation();
  
  // Filter users based on search term
  const filteredUsers = React.useMemo(() => {
    if (!usersData?.users) return [];
    
    return usersData.users.filter(user =>
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone?.includes(searchTerm)
    );
  }, [usersData, searchTerm]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  // Reset to first page when search term or active tab changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeTab]);
  
  // Calculate user statistics
  const userStats = React.useMemo(() => {
    if (!usersData?.users) return {
      total: 0,
      admins: 0,
      healthOfficials: 0,
      volunteers: 0,
      communityUsers: 0,
    };
    
    const stats = usersData.users.reduce(
      (acc, user) => {
        acc.total++;
        if (user.userType === 'ADMIN') acc.admins++;
        else if (user.userType === 'HEALTH_OFFICIAL') acc.healthOfficials++;
        else if (user.userType === 'VOLUNTEER') acc.volunteers++;
        else if (user.userType === 'COMMUNITY_USER') acc.communityUsers++;
        return acc;
      },
      { total: 0, admins: 0, healthOfficials: 0, volunteers: 0, communityUsers: 0 }
    );
    
    return stats;
  }, [usersData]);
  
  const handleDeleteUser = async (user: any) => {
    if (!confirm(`Are you sure you want to delete ${user.name}?`)) return;
    
    try {
      switch (user.userType) {
        case 'ADMIN':
          await deleteAdmin(user.cognitoId).unwrap();
          break;
        case 'HEALTH_OFFICIAL':
          await deleteHealthOfficial(user.cognitoId).unwrap();
          break;
        case 'VOLUNTEER':
          await deleteVolunteer(user.cognitoId).unwrap();
          break;
        case 'COMMUNITY_USER':
          await deleteCommunityUser(user.cognitoId).unwrap();
          break;
      }
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };
  
  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setEditFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      age: user.age || '',
      address: user.location?.address || '',
      city: user.location?.city || '',
      state: user.location?.state || '',
      postalCode: user.location?.postalCode || '',
      role: user.role || '',
      hospital: user.hospitalLocation?.address || '',
      hospitalCity: user.hospitalLocation?.city || '',
      hospitalState: user.hospitalLocation?.state || '',
    });
    setIsEditDialogOpen(true);
  };
  
  const handleSaveUser = async () => {
    if (!editingUser) return;
    
    try {
      const updateData = {
        cognitoId: editingUser.cognitoId,
        name: editFormData.name,
        email: editFormData.email,
        phone: editFormData.phone,
        age: editFormData.age ? parseInt(editFormData.age) : undefined,
        ...(editFormData.role && { role: editFormData.role }),
      };
      
      switch (editingUser.userType) {
        case 'ADMIN':
          await updateAdmin(updateData).unwrap();
          break;
        case 'HEALTH_OFFICIAL':
          await updateHealthOfficial({
            ...updateData,
            ...(editFormData.hospital && {
              hospitalAddress: editFormData.hospital,
              hospitalCity: editFormData.hospitalCity,
              hospitalState: editFormData.hospitalState,
            }),
          }).unwrap();
          break;
        case 'VOLUNTEER':
          await updateVolunteer(updateData).unwrap();
          break;
        case 'COMMUNITY_USER':
          await updateCommunityUser(updateData).unwrap();
          break;
      }
      
      setIsEditDialogOpen(false);
      setEditingUser(null);
      setEditFormData({});
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  };
  
  const handleInputChange = (field: string, value: string) => {
    setEditFormData((prev: any) => ({ ...prev, [field]: value }));
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'today';
    if (diffDays === 2) return '1 day ago';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
  };
  
  const getUserTypeColor = (userType: string) => {
    switch (userType) {
      case 'ADMIN': return 'bg-red-100 text-red-700';
      case 'HEALTH_OFFICIAL': return 'bg-blue-100 text-blue-700';
      case 'VOLUNTEER': return 'bg-purple-100 text-purple-700';
      case 'COMMUNITY_USER': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };
  
  if (isLoading) return <Loading />;
  
  return (
    <DashboardLayout 
      userType="admin"
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
            <p className="text-gray-600 mt-1">Monitor and manage all registered users across the platform</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        {/* User Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userStats.total.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All registered users</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Admins</CardTitle>
              <Shield className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{userStats.admins}</div>
              <p className="text-xs text-muted-foreground">System administrators</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Officials</CardTitle>
              <Shield className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{userStats.healthOfficials}</div>
              <p className="text-xs text-muted-foreground">Medical professionals</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Volunteers</CardTitle>
              <UserCheck className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{userStats.volunteers}</div>
              <p className="text-xs text-muted-foreground">Field workers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Community Users</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{userStats.communityUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Community members</p>
            </CardContent>
          </Card>
        </div>

        {/* User Management Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>User Directory</CardTitle>
                <CardDescription>A comprehensive list of all registered users</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-[300px]"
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
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All Users</TabsTrigger>
                <TabsTrigger value="admin">Admins</TabsTrigger>
                <TabsTrigger value="health_official">Health Officials</TabsTrigger>
                <TabsTrigger value="volunteer">Volunteers</TabsTrigger>
                <TabsTrigger value="community_user">Community</TabsTrigger>
              </TabsList>
              
              <div className="mt-6">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedUsers.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                            {searchTerm ? `No users found matching "${searchTerm}"` : 'No users found'}
                          </TableCell>
                        </TableRow>
                      ) : (
                        paginatedUsers.map((user: any) => (
                          <TableRow key={`${user.userType}-${user.id}-${user.cognitoId}`}>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>
                              <Badge className={getUserTypeColor(user.userType)}>
                                {user.userType?.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell>{user.phone}</TableCell>
                            <TableCell>
                              {user.location?.city && user.location?.state 
                                ? `${user.location.city}, ${user.location.state}`
                                : 'N/A'
                              }
                            </TableCell>
                            <TableCell>{formatDate(user.createdAt)}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleEditUser(user)}
                                >
                                  <Edit className="w-3 h-3" />
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleDeleteUser(user)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
                
                {/* Simple Pagination Controls */}
                {filteredUsers.length > usersPerPage && (
                  <div className="flex items-center justify-between px-4 py-4 border-t">
                    <div className="text-sm text-gray-600">
                      Showing {startIndex + 1}-{Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} users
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
              </div>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      
      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Update the details for {editingUser?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={editFormData.name || ''}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="col-span-3"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={editFormData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="col-span-3"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">
                Phone
              </Label>
              <Input
                id="phone"
                value={editFormData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="col-span-3"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="age" className="text-right">
                Age
              </Label>
              <Input
                id="age"
                type="number"
                value={editFormData.age || ''}
                onChange={(e) => handleInputChange('age', e.target.value)}
                className="col-span-3"
              />
            </div>
            
            {editingUser?.userType === 'HEALTH_OFFICIAL' && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right">
                    Role
                  </Label>
                  <Input
                    id="role"
                    value={editFormData.role || ''}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    className="col-span-3"
                  />
                </div>
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="hospital" className="text-right">
                    Hospital
                  </Label>
                  <Input
                    id="hospital"
                    value={editFormData.hospital || ''}
                    onChange={(e) => handleInputChange('hospital', e.target.value)}
                    className="col-span-3"
                  />
                </div>
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="hospitalCity" className="text-right">
                    H. City
                  </Label>
                  <Input
                    id="hospitalCity"
                    value={editFormData.hospitalCity || ''}
                    onChange={(e) => handleInputChange('hospitalCity', e.target.value)}
                    className="col-span-3"
                  />
                </div>
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="hospitalState" className="text-right">
                    H. State
                  </Label>
                  <Input
                    id="hospitalState"
                    value={editFormData.hospitalState || ''}
                    onChange={(e) => handleInputChange('hospitalState', e.target.value)}
                    className="col-span-3"
                  />
                </div>
              </>
            )}
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsEditDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveUser}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}