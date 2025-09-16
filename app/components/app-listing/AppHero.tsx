
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ExternalLink, Play, Star } from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useRouter } from 'next/navigation';
import { generateSlug } from '@/utils/slugUtils';

interface AppHeroProps {
  app: App;
  isMobile?: boolean;
  showActions?: boolean;
}

export const AppHero: React.FC<AppHeroProps> = ({ app, isMobile = false, showActions = true }) => {
  const router = useRouter();
  const appSlug = generateSlug(app.name);

  // Use icon_url if available, otherwise fallback to image_url or default
  const appIcon = app.iconUrl || app.imageUrl;

  if (isMobile) {
    return (
      <div className="space-y-4">
        <div className="flex items-start space-x-4">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-orange-500 to-amber-600">
              {appIcon ? (
                <img src={appIcon} alt={app.name} className="w-full h-full object-cover" />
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
                <AvatarImage src={app.owner?.avatarUrl} />
                <AvatarFallback className="text-xs">{app.owner?.fullName?.[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-orange-600 font-medium">{app.owner?.fullName}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs px-2 py-1 bg-orange-50 text-orange-700 border-orange-200">
                {app.category}
              </Badge>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-700">4.5</span>
              </div>
            </div>
          </div>
        </div>
        
        {showActions && (
          <Button 
            onClick={() => router.push(`/app/${appSlug}`)}
            size="lg" 
            className="w-full h-12 bg-gradient-to-r from-orange-600 to-amber-700 hover:from-orange-700 hover:to-amber-800 rounded-2xl text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Play className="w-5 h-5 mr-2" />
            Launch App
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-start space-x-8">
      <div className="relative flex-shrink-0">
        <div className="w-40 h-40 rounded-4xl overflow-hidden shadow-2xl bg-gradient-to-br from-orange-500 to-amber-600 ring-1 ring-black/5">
          {appIcon ? (
            <img src={appIcon} alt={app.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white">
              <ExternalLink className="w-16 h-16" />
            </div>
          )}
        </div>
        
        {/* App category badge */}
        <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white text-gray-900 shadow-lg border border-gray-200">
          {app.category}
        </Badge>
      </div>
      
      <div className="flex-1 min-w-0">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">{app.name}</h1>
        
        <div className="flex items-center space-x-4 mb-6">
          <Avatar className="w-12 h-12 ring-2 ring-white shadow-lg">
                <AvatarImage src={app.owner?.avatarUrl} />
            <AvatarFallback className="text-lg font-semibold">{app.owner?.fullName?.[0]}</AvatarFallback>
          </Avatar>
          <div>
            <span className="text-xl text-orange-600 font-semibold">{app.owner?.fullName}</span>
            <p className="text-sm text-gray-500">Developer</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="text-lg font-semibold text-gray-900">4.5</span>
            <span className="text-gray-500">(128 reviews)</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-lg leading-relaxed mb-8 line-clamp-3">{app.description}</p>
        
        {showActions && (
          <div className="flex items-center space-x-4">
            <Button 
              onClick={() => router.push(`/app/${appSlug}`)}
              size="lg" 
              className="px-10 py-4 bg-gradient-to-r from-orange-600 to-amber-700 hover:from-orange-700 hover:to-amber-800 rounded-2xl text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-200"
            >
              <Play className="w-5 h-5 mr-2" />
              Launch App
            </Button>
            
            <Button 
              variant="outline"
              size="lg" 
              className="px-8 py-4 rounded-2xl border-2 hover:bg-gray-50 transition-all duration-200"
            >
              View Source
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
