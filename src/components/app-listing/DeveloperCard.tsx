
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ChevronRight, Github, Globe } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface DeveloperCardProps {
  app: App;
}

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ app }) => {
  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-200">
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12 ring-2 ring-white shadow-lg">
              <AvatarImage src={app.owner?.avatar} />
              <AvatarFallback className="text-lg font-semibold">{app.owner?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="text-lg font-bold text-gray-900">{app.owner?.name}</h4>
              <p className="text-sm text-gray-600 font-medium">Developer</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" className="flex-1 rounded-full">
            <Github className="w-4 h-4 mr-2" />
            GitHub
          </Button>
          <Button variant="outline" size="sm" className="flex-1 rounded-full">
            <Globe className="w-4 h-4 mr-2" />
            Website
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
