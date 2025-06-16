
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppHeroProps {
  app: App;
  isMobile?: boolean;
}

export const AppHero: React.FC<AppHeroProps> = ({ app, isMobile = false }) => {
  const iconSize = isMobile ? 'w-20 h-20' : 'w-32 h-32';
  const titleSize = isMobile ? 'text-2xl' : 'text-4xl';
  const avatarSize = isMobile ? 'w-5 h-5' : 'w-8 h-8';
  const developerTextSize = isMobile ? 'text-sm' : 'text-lg';
  const badgeSize = isMobile ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1';

  return (
    <div className={`flex items-start space-x-${isMobile ? '4' : '6'} ${isMobile ? 'mb-6' : 'mb-0'}`}>
      <div className="relative flex-shrink-0">
        <div className={`${iconSize} rounded-${isMobile ? '2xl' : '3xl'} overflow-hidden shadow-${isMobile ? 'lg' : 'xl'} bg-gradient-to-br from-blue-500 to-purple-600`}>
          {app.image_url ? (
            <img src={app.image_url} alt={app.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white">
              <ExternalLink className={`w-${isMobile ? '8' : '12'} h-${isMobile ? '8' : '12'}`} />
            </div>
          )}
        </div>
      </div>
      
      <div className="flex-1 min-w-0">
        <h1 className={`${titleSize} font-bold text-gray-900 mb-${isMobile ? '1' : '3'} line-clamp-2`}>{app.name}</h1>
        <div className={`flex items-center space-x-${isMobile ? '2' : '3'} mb-${isMobile ? '2' : '4'}`}>
          <Avatar className={avatarSize}>
            <AvatarImage src={app.owner?.avatar} />
            <AvatarFallback className={isMobile ? 'text-xs' : 'text-sm'}>{app.owner?.name?.[0]}</AvatarFallback>
          </Avatar>
          <span className={`${developerTextSize} text-blue-600 font-medium`}>{app.owner?.name}</span>
        </div>
        <Badge variant="secondary" className={badgeSize}>
          {app.category}
        </Badge>
        
        {!isMobile && (
          <div className="mt-6">
            <Button asChild size="lg" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-semibold shadow-lg">
              <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
                Install
              </a>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
