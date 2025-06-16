import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ExternalLink, Download } from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useNavigate } from 'react-router-dom';
import { generateSlug } from '@/utils/slugUtils';

interface AppHeroProps {
  app: App;
  isMobile?: boolean;
}

export const AppHero: React.FC<AppHeroProps> = ({ app, isMobile = false }) => {
  const navigate = useNavigate();
  const appSlug = generateSlug(app.name);

  if (isMobile) {
    return (
      <div className="flex items-start space-x-4 mb-6">
        <div className="relative flex-shrink-0">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-blue-500 to-purple-600">
            {app.image_url ? (
              <img src={app.image_url} alt={app.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white">
                <ExternalLink className="w-8 h-8" />
              </div>
            )}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 mb-1 line-clamp-2">{app.name}</h1>
          <div className="flex items-center space-x-2 mb-2">
            <Avatar className="w-5 h-5">
              <AvatarImage src={app.owner?.avatar} />
              <AvatarFallback className="text-xs">{app.owner?.name?.[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-blue-600 font-medium">{app.owner?.name}</span>
          </div>
          <Badge variant="secondary" className="text-xs px-2 py-1">
            {app.category}
          </Badge>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start space-x-8">
      <div className="relative flex-shrink-0">
        <div className="w-40 h-40 rounded-4xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-500 to-purple-600 ring-1 ring-black/5">
          {app.image_url ? (
            <img src={app.image_url} alt={app.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white">
              <ExternalLink className="w-16 h-16" />
            </div>
          )}
        </div>
      </div>
      
      <div className="flex-1 min-w-0">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">{app.name}</h1>
        <div className="flex items-center space-x-4 mb-6">
          <Avatar className="w-10 h-10 ring-2 ring-white shadow-lg">
            <AvatarImage src={app.owner?.avatar} />
            <AvatarFallback className="text-sm font-semibold">{app.owner?.name?.[0]}</AvatarFallback>
          </Avatar>
          <div>
            <span className="text-xl text-blue-600 font-semibold">{app.owner?.name}</span>
            <p className="text-sm text-gray-500">Developer</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 mb-8">
          <Badge variant="secondary" className="text-sm px-4 py-2 bg-blue-50 border-blue-200 text-blue-700 font-medium">
            {app.category}
          </Badge>
          <Badge variant="outline" className="text-sm px-4 py-2 bg-green-50 border-green-200 text-green-700 font-medium">
            Free
          </Badge>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button asChild size="lg" className="px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-200">
            <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
              <Download className="w-5 h-5 mr-2" />
              Install
            </a>
          </Button>
          <Button 
            onClick={() => navigate(`/app-iframe/${appSlug}`)}
            variant="outline" 
            size="lg" 
            className="px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Try Demo
          </Button>
        </div>
      </div>
    </div>
  );
};
