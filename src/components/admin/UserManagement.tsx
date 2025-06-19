
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, UserCog, Activity } from 'lucide-react';
import UsersList from './users/UsersList';
import RoleManagement from './users/RoleManagement';
import UserActivityLog from './users/UserActivityLog';

const UserManagement = () => {
  const [activeUserTab, setActiveUserTab] = useState('users-list');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600">Manage users, roles, and monitor activity</p>
        </div>
      </div>

      <Tabs value={activeUserTab} onValueChange={setActiveUserTab} className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
          <TabsList className="grid w-full grid-cols-3 bg-transparent gap-1">
            <TabsTrigger 
              value="users-list" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">All Users</span>
            </TabsTrigger>
            <TabsTrigger 
              value="roles" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
            >
              <UserCog className="w-4 h-4" />
              <span className="hidden sm:inline">Roles</span>
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
            >
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Activity</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="users-list" className="space-y-6">
          <UsersList />
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <RoleManagement />
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <UserActivityLog />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UserManagement;
