
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { formatDate } from '@/utils/formatUtils';
import { App } from '@/hooks/useApps';

interface PostHeaderProps {
  app: App;
  onClick?: (e: React.MouseEvent) => void;
}

export const PostHeader: React.FC<PostHeaderProps> = ({ app, onClick }) => {
  // Get initials for fallback
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="p-4 pb-3" onClick={onClick}>
      <div className="flex items-center space-x-3">
        <Avatar className="w-10 h-10">
          <AvatarImage 
            src={app.owner?.avatar} 
            alt={app.owner?.name || 'User'} 
          />
          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
            {getInitials(app.owner?.name || 'U')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-gray-900 truncate">
              {app.owner?.name}
            </h3>
            <Badge variant="secondary" className="text-xs">
              {app.category}
            </Badge>
          </div>
          <p className="text-sm text-gray-500">
            {formatDate(app.created_at)}
          </p>
        </div>
      </div>
    </div>
  );
};
