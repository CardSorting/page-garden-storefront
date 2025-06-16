
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ChevronRight } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface DeveloperCardProps {
  app: App;
}

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ app }) => {
  return (
    <Card className="shadow-sm border-0 bg-white">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={app.owner?.avatar} />
              <AvatarFallback>{app.owner?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-semibold text-gray-900">{app.owner?.name}</h4>
              <p className="text-sm text-gray-600">Developer</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
      </CardContent>
    </Card>
  );
};
