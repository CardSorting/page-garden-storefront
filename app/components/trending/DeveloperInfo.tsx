
import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { App } from '@/hooks/useApps';

interface DeveloperInfoProps {
  app: App;
}

const DeveloperInfo: React.FC<DeveloperInfoProps> = ({ app }) => {
  return (
    <div className="flex items-center space-x-2 mb-3">
      <Avatar className="w-6 h-6">
        <AvatarImage src={app.owner?.avatarUrl} />
        <AvatarFallback className="text-xs">
          {app.owner?.fullName?.charAt(0) || 'U'}
        </AvatarFallback>
      </Avatar>
      <span className="text-sm text-gray-500">by {app.owner?.fullName}</span>
      <Badge variant="outline" className="text-xs">
        {app.category}
      </Badge>
    </div>
  );
};

export default DeveloperInfo;
