
import React from 'react';
import { Star, Users, Calendar, ExternalLink, Eye, Heart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from 'react-router-dom';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';

interface AppCardProps {
  app: App;
}

const AppCard: React.FC<AppCardProps> = ({ app }) => {
  const navigate = useNavigate();
  const appSlug = generateSlug(app.name);

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger navigation if clicking on the button
    if ((e.target as HTMLElement).closest('button, a')) {
      return;
    }
    navigate(`/app/${appSlug}/details`);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <Card 
      className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md cursor-pointer h-full flex flex-col"
      onClick={handleCardClick}
    >
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
        {app.image_url ? (
          <img src={app.image_url} alt={app.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ExternalLink className="w-8 h-8 sm:w-12 sm:h-12" />
          </div>
        )}
      </div>
      
      <CardHeader className="pb-2 sm:pb-3 px-4 sm:px-6 pt-4 sm:pt-6">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base sm:text-lg group-hover:text-blue-600 transition-colors line-clamp-2 flex-1">
            {app.name}
          </CardTitle>
          <Badge variant="secondary" className="text-xs shrink-0">
            {app.category}
          </Badge>
        </div>
        <CardDescription className="text-xs sm:text-sm text-gray-600 line-clamp-2">
          {app.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0 px-4 sm:px-6 pb-4 sm:pb-6 flex-1 flex flex-col">
        <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
          <div className="flex items-center space-x-1">
            <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-orange-400" />
            <span>{formatNumber(app.view_count || 0)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-400" />
            <span>{formatNumber(app.like_count || 0)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
            <span>{formatNumber(app.review_count || 0)}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-3 sm:mb-4">
          <img src={app.owner?.avatar} alt={app.owner?.name} className="w-5 h-5 sm:w-6 sm:h-6 rounded-full" />
          <span className="text-xs sm:text-sm text-gray-600 truncate">{app.owner?.name}</span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-400">
            {new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3 sm:mb-4">
          {app.technologies.slice(0, 3).map(tech => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
          {app.technologies.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{app.technologies.length - 3}
            </Badge>
          )}
        </div>

        <Button asChild size="sm" className="w-full bg-blue-600 hover:bg-blue-700 mt-auto text-xs sm:text-sm">
          <Link to={`/app/${appSlug}`}>
            <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
            Launch App
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default AppCard;
