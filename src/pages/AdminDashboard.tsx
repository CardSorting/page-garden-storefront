
import React, { useState } from 'react';
import { useAdminRoles } from '@/hooks/useAdminRoles';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Shield, BarChart3, Settings, Users, MessageSquare, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import ModerationStats from '@/components/admin/ModerationStats';
import ModeratedContentTabs from '@/components/admin/ModeratedContentTabs';
import { toast } from '@/hooks/use-toast';
import { useModerationData } from '@/hooks/useModerationData';

const AdminDashboard = () => {
  const { isAdmin } = useAdminRoles();
  const { comments, reviews, isLoading } = useModerationData();
  const [activeTab, setActiveTab] = useState('overview');

  // Calculate real notification count
  const flaggedComments = comments.filter(c => c.is_flagged).length;
  const flaggedReviews = reviews.filter(r => r.is_flagged).length;
  const pendingReviews = reviews.filter(r => r.status === 'pending').length;
  const totalNotifications = flaggedComments + flaggedReviews + pendingReviews;

  const handleNotificationClick = () => {
    if (totalNotifications > 0) {
      setActiveTab('moderation');
      toast({
        title: "Moderation Required",
        description: `You have ${totalNotifications} items requiring attention`,
      });
    } else {
      toast({
        title: "All Clear",
        description: "No pending moderation items",
      });
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8 text-red-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Access Denied</h2>
              <p className="text-gray-600">You don't have permission to access the admin dashboard.</p>
            </div>
            <Button asChild className="w-full">
              <Link to="/">Return Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleContentAction = (type: string, id: string, action: string) => {
    // This would integrate with your actual moderation API
    console.log(`${action} ${type} with id: ${id}`);
    
    toast({
      title: "Action Completed",
      description: `Successfully ${action}d ${type}`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Mobile-First Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500 hidden sm:block">Manage your platform</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Functional Notification Bell */}
              <div className="relative">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="relative hover:bg-gray-100"
                  onClick={handleNotificationClick}
                  disabled={isLoading}
                >
                  <Bell className="w-5 h-5" />
                  {totalNotifications > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-medium">
                        {totalNotifications > 99 ? '99+' : totalNotifications}
                      </span>
                    </div>
                  )}
                </Button>
              </div>
              
              <Button asChild variant="outline" size="sm">
                <Link to="/">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to App
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Modern Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-transparent gap-1">
              <TabsTrigger 
                value="overview" 
                className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
              >
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger 
                value="moderation" 
                className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm relative"
              >
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Moderation</span>
                {totalNotifications > 0 && (
                  <div className="w-2 h-2 bg-red-500 rounded-full absolute top-1 right-1"></div>
                )}
              </TabsTrigger>
              <TabsTrigger 
                value="users" 
                className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
              >
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Users</span>
              </TabsTrigger>
              <TabsTrigger 
                value="settings" 
                className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Settings</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Tab Content */}
          <TabsContent value="overview" className="space-y-6">
            <ModerationStats />
          </TabsContent>

          <TabsContent value="moderation" className="space-y-6">
            <ModeratedContentTabs onContentAction={handleContentAction} />
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card className="p-6">
              <div className="text-center text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium mb-2">User Management</h3>
                <p className="text-sm">Advanced user management features coming soon...</p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="p-6">
              <div className="text-center text-gray-500">
                <Settings className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium mb-2">System Settings</h3>
                <p className="text-sm">Configuration options and system settings coming soon...</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
