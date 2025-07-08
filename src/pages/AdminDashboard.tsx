
import React, { useState } from 'react';
import { useAdminRoles } from '@/hooks/useAdminRoles';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Shield, BarChart3, Users, MessageSquare, Bell, Flag, Star, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ModerationStats from '@/components/admin/ModerationStats';
import UserManagement from '@/components/admin/UserManagement';
import { toast } from '@/hooks/use-toast';
import { useModerationData } from '@/hooks/useModerationData';
import { useApps } from '@/hooks/useApps';

const AdminDashboard = () => {
  const { isAdmin } = useAdminRoles();
  const { comments, reviews, flaggedApps, isLoading } = useModerationData();
  const { apps } = useApps(true); // Include hidden apps for admin
  const [activeTab, setActiveTab] = useState('overview');

  // Calculate real notification count including flagged apps
  const flaggedComments = comments.filter(c => c.is_flagged).length;
  const flaggedReviews = reviews.filter(r => r.is_flagged).length;
  const pendingReviews = reviews.filter(r => r.status === 'pending').length;
  const flaggedAppsCount = flaggedApps.length; // All flagged apps are pending
  const totalNotifications = flaggedComments + flaggedReviews + pendingReviews + flaggedAppsCount;

  console.log('Flagged apps count:', flaggedAppsCount);
  console.log('Total notifications:', totalNotifications);

  const handleNotificationClick = () => {
    if (totalNotifications > 0) {
      setActiveTab('moderation');
      toast({
        title: "Moderation Required",
        description: `You have ${totalNotifications} items requiring attention (${flaggedAppsCount} flagged apps, ${flaggedComments} flagged comments, ${flaggedReviews} flagged reviews, ${pendingReviews} pending reviews)`,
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
            <TabsList className="grid w-full grid-cols-3 bg-transparent gap-1">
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
            </TabsList>
          </div>

          {/* Tab Content */}
          <TabsContent value="overview" className="space-y-6">
            <ModerationStats />
          </TabsContent>

          <TabsContent value="moderation" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
              {/* App Moderation */}
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">App Moderation</h3>
                        <p className="text-sm text-gray-500">Manage app submissions and approvals</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Apps</span>
                      <span className="font-medium">{apps.length}</span>
                    </div>
                    <Button asChild className="w-full" variant="outline">
                      <Link to="/moderation/apps">
                        Manage Apps
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Flagged Apps */}
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <Flag className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Flagged Apps</h3>
                        <p className="text-sm text-gray-500">Review reported applications</p>
                      </div>
                    </div>
                    {flaggedAppsCount > 0 && (
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-medium">{flaggedAppsCount}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Flagged Apps</span>
                      <span className="font-medium text-red-600">{flaggedAppsCount}</span>
                    </div>
                    <Button asChild className="w-full" variant="outline">
                      <Link to="/moderation/flagged-apps">
                        Review Flags
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Comment Moderation */}
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Comment Moderation</h3>
                        <p className="text-sm text-gray-500">Review and moderate comments</p>
                      </div>
                    </div>
                    {flaggedComments > 0 && (
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-medium">{flaggedComments}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Flagged Comments</span>
                      <span className="font-medium text-purple-600">{flaggedComments}</span>
                    </div>
                    <Button asChild className="w-full" variant="outline">
                      <Link to="/moderation/comments">
                        Moderate Comments
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Review Moderation */}
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                        <Star className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Review Moderation</h3>
                        <p className="text-sm text-gray-500">Review and moderate user reviews</p>
                      </div>
                    </div>
                    {(flaggedReviews + pendingReviews) > 0 && (
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-medium">{flaggedReviews + pendingReviews}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Pending Reviews</span>
                      <span className="font-medium text-amber-600">{flaggedReviews + pendingReviews}</span>
                    </div>
                    <Button asChild className="w-full" variant="outline">
                      <Link to="/moderation/reviews">
                        Moderate Reviews
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <UserManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
