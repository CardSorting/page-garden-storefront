
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Bell, Filter, CheckCheck, User, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProfileLayout from '@/components/profile/ProfileLayout';
import { useNotifications } from '@/hooks/useNotifications';
import NotificationCard from '@/components/notifications/NotificationCard';

const Notifications = () => {
  const { user } = useAuth();
  const {
    notifications,
    isLoading,
    filter,
    setFilter,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    isMarkingAllAsRead,
  } = useNotifications();

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <User className="w-16 h-16 text-gray-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sign In Required</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            Please sign in to view your notifications.
          </p>
          <Button asChild size="lg" className="px-8 py-3 rounded-full bg-black text-white hover:bg-gray-800 shadow-lg">
            <Link to="/auth">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Sign In
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <ProfileLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
                    <p className="text-gray-600">
                      {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
                    </p>
                  </div>
                </div>
              </div>

              {unreadCount > 0 && (
                <Button
                  onClick={() => markAllAsRead()}
                  disabled={isMarkingAllAsRead}
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  <CheckCheck className="w-4 h-4" />
                  <span>Mark all as read</span>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={filter} onValueChange={(value) => setFilter(value as 'all' | 'unread')}>
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="all" className="flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>All Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="unread" className="flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span>Unread ({unreadCount})</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Card key={i} className="p-4">
                      <div className="animate-pulse flex space-x-4">
                        <div className="rounded-full bg-gray-200 h-10 w-10"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : notifications.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Bell className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No notifications yet</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    When you get likes, comments, follows, or other activities, they'll appear here.
                  </p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <NotificationCard
                      key={notification.id}
                      notification={notification}
                      onMarkAsRead={markAsRead}
                      onDelete={deleteNotification}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="unread" className="space-y-4">
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="p-4">
                      <div className="animate-pulse flex space-x-4">
                        <div className="rounded-full bg-gray-200 h-10 w-10"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : notifications.filter(n => !n.is_read).length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCheck className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">All caught up!</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    You've read all your notifications. Great job staying on top of things!
                  </p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {notifications
                    .filter(notification => !notification.is_read)
                    .map((notification) => (
                      <NotificationCard
                        key={notification.id}
                        notification={notification}
                        onMarkAsRead={markAsRead}
                        onDelete={deleteNotification}
                      />
                    ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProfileLayout>
  );
};

export default Notifications;
