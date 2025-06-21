
import React from 'react';
import { Bell, Filter, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface NotificationsFilterProps {
  filter: 'all' | 'unread';
  onFilterChange: (filter: 'all' | 'unread') => void;
  unreadCount: number;
  onMarkAllAsRead: () => void;
  isMarkingAllAsRead: boolean;
}

const NotificationsFilter: React.FC<NotificationsFilterProps> = ({
  filter,
  onFilterChange,
  unreadCount,
  onMarkAllAsRead,
  isMarkingAllAsRead
}) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <Tabs value={filter} onValueChange={(value) => onFilterChange(value as 'all' | 'unread')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="all" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>All Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="unread" className="flex items-center space-x-2">
            <Bell className="w-4 h-4" />
            <span>Unread ({unreadCount})</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {unreadCount > 0 && (
        <Button
          onClick={onMarkAllAsRead}
          disabled={isMarkingAllAsRead}
          variant="outline"
          className="flex items-center space-x-2 ml-4"
        >
          <CheckCheck className="w-4 h-4" />
          <span>Mark all as read</span>
        </Button>
      )}
    </div>
  );
};

export default NotificationsFilter;
