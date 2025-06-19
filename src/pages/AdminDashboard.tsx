
import React, { useState } from 'react';
import { useAdminRoles } from '@/hooks/useAdminRoles';
import { useAdminActions } from '@/hooks/useAdminActions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Shield, Users, Activity, Settings, Search, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

const AdminDashboard = () => {
  const { isAdmin, allUserRoles, rolesLoading, assignRole, removeRole, isAssigning, isRemoving } = useAdminRoles();
  const { adminActions, isLoading: actionsLoading } = useAdminActions();
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<'admin' | 'moderator' | 'user'>('user');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
            <p className="text-gray-600 mb-4">You don't have permission to access the admin dashboard.</p>
            <Button asChild>
              <Link to="/">Go Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const filteredRoles = allUserRoles.filter(roleData =>
    roleData.profiles?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    roleData.profiles?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    roleData.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const roleStats = allUserRoles.reduce((acc, roleData) => {
    acc[roleData.role] = (acc[roleData.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
          <p className="text-gray-600">Manage users, roles, and monitor system activity</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold">{allUserRoles.length}</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Admins</p>
                  <p className="text-2xl font-bold">{roleStats.admin || 0}</p>
                </div>
                <Shield className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Moderators</p>
                  <p className="text-2xl font-bold">{roleStats.moderator || 0}</p>
                </div>
                <Settings className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Recent Actions</p>
                  <p className="text-2xl font-bold">{adminActions.length}</p>
                </div>
                <Activity className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="activity">Activity Log</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>User Roles</span>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {rolesLoading ? (
                  <div className="text-center py-8 text-gray-500">Loading users...</div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Assigned Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRoles.map((roleData) => (
                        <TableRow key={roleData.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <img
                                src={roleData.profiles?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'}
                                alt=""
                                className="w-8 h-8 rounded-full"
                              />
                              <div>
                                <p className="font-medium">{roleData.profiles?.full_name || 'Unknown'}</p>
                                <p className="text-sm text-gray-500">@{roleData.profiles?.username || 'unknown'}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={
                              roleData.role === 'admin' ? 'destructive' : 
                              roleData.role === 'moderator' ? 'default' : 'secondary'
                            }>
                              {roleData.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {formatDistanceToNow(new Date(roleData.assigned_at), { addSuffix: true })}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeRole({
                                roleId: roleData.id,
                                userId: roleData.user_id,
                                role: roleData.role
                              })}
                              disabled={isRemoving}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Admin Actions</CardTitle>
              </CardHeader>
              <CardContent>
                {actionsLoading ? (
                  <div className="text-center py-8 text-gray-500">Loading activity...</div>
                ) : (
                  <div className="space-y-4">
                    {adminActions.map((action) => (
                      <div key={action.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                        <Activity className="w-5 h-5 text-blue-500" />
                        <div className="flex-1">
                          <p className="font-medium">
                            {action.profiles?.full_name || 'Unknown Admin'} performed{' '}
                            <span className="text-blue-600">{action.action_type.replace('_', ' ')}</span>
                            {action.target_type && ` on ${action.target_type}`}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatDistanceToNow(new Date(action.created_at), { addSuffix: true })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
