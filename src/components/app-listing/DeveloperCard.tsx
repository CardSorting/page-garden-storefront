
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ChevronRight, Github, Globe } from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useNavigate } from 'react-router-dom';

interface DeveloperCardProps {
  app: App;
}

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ app }) => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    if (app.user_id) {
      navigate(`/profile/${app.user_id}`);
    }
  };

  return (
    <Card 
      className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-200 cursor-pointer hover:bg-white/90"
      onClick={handleProfileClick}
    >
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
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              if (app.github_url) {
                window.open(app.github_url, '_blank');
              }
            }}
          >
            <Github className="w-4 h-4 mr-2" />
            GitHub
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              // This could link to the developer's website if we had that data
              // For now, it's disabled since we don't store developer website info
            }}
            disabled
          >
            <Globe className="w-4 h-4 mr-2" />
            Website
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
