
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { formatDate } from '@/utils/formatUtils';
import { App } from '@/hooks/useApps';

interface PostHeaderProps {
  app: App;
  onClick?: (e: React.MouseEvent) => void;
}

export const PostHeader: React.FC<PostHeaderProps> = ({ app, onClick }) => {
  return (
    <div className="p-4 pb-3" onClick={onClick}>
      <div className="flex items-center space-x-3">
        <img 
          src={app.owner?.avatar} 
          alt={app.owner?.name} 
          className="w-10 h-10 rounded-full"
        />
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
