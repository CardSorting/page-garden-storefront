
import React from 'react';
import { Card } from '@/components/ui/card';
import { Bell, CheckCheck } from 'lucide-react';
import { Notification } from '@/hooks/useNotifications';
import NotificationCard from './NotificationCard';

interface NotificationsListProps {
  notifications: Notification[];
  isLoading: boolean;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
}

const NotificationsList: React.FC<NotificationsListProps> = ({
  notifications,
  isLoading,
  onMarkAsRead,
  onDelete,
  emptyMessage = "No notifications yet",
  emptyIcon
}) => {
  if (isLoading) {
    return (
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
    );
  }

  if (notifications.length === 0) {
    return (
      <Card className="p-12 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          {emptyIcon || <Bell className="w-12 h-12 text-gray-400" />}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{emptyMessage}</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          When you get likes, comments, follows, or other activities, they'll appear here.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onMarkAsRead={onMarkAsRead}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default NotificationsList;
