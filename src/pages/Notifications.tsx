
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { User, ArrowLeft, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import ProfileLayout from '@/components/profile/ProfileLayout';
import { useNotifications } from '@/hooks/useNotifications';
import NotificationsHeader from '@/components/notifications/NotificationsHeader';
import NotificationsFilter from '@/components/notifications/NotificationsFilter';
import NotificationsList from '@/components/notifications/NotificationsList';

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

  const unreadNotifications = notifications.filter(n => !n.is_read);

  return (
    <ProfileLayout>
      <div className="min-h-screen bg-gray-50">
        <NotificationsHeader unreadCount={unreadCount} />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={filter} onValueChange={(value) => setFilter(value as 'all' | 'unread')}>
            <NotificationsFilter
              filter={filter}
              onFilterChange={setFilter}
              unreadCount={unreadCount}
              onMarkAllAsRead={markAllAsRead}
              isMarkingAllAsRead={isMarkingAllAsRead}
            />

            <TabsContent value="all">
              <NotificationsList
                notifications={notifications}
                isLoading={isLoading}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
              />
            </TabsContent>

            <TabsContent value="unread">
              <NotificationsList
                notifications={unreadNotifications}
                isLoading={isLoading}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
                emptyMessage="All caught up!"
                emptyIcon={<CheckCheck className="w-12 h-12 text-green-500" />}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProfileLayout>
  );
};

export default Notifications;
