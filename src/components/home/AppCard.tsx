
import React from 'react';
import { Star, Users, Calendar, ExternalLink, Eye, Heart, CheckCircle, XCircle, StarOff, Edit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Link, useNavigate } from 'react-router-dom';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';
import { formatNumber } from '@/utils/formatUtils';

interface AppCardProps {
  app: App;
  showModeration?: boolean;
  onApprove?: (id: string, approved: boolean) => void;
  onFeature?: (id: string, featured: boolean) => void;
  onEdit?: (app: App) => void;
  isUpdating?: boolean;
}

const AppCard: React.FC<AppCardProps> = ({ app, showModeration, onApprove, onFeature, onEdit, isUpdating }) => {
  const navigate = useNavigate();
  const appSlug = generateSlug(app.name);

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger navigation if clicking on the button or badge
    if ((e.target as HTMLElement).closest('button, a, .category-badge')) {
      return;
    }
    navigate(`/app/${appSlug}`);
  };

  const handleCategoryClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/category/${app.category.toLowerCase()}`);
  };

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
    <Card 
      className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md cursor-pointer h-full flex flex-col"
      onClick={handleCardClick}
    >
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
        {app.image_url ? (
          <img src={app.image_url} alt={app.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ExternalLink className="w-8 h-8" />
          </div>
        )}
      </div>
      
      <CardHeader className="pb-2 px-3 pt-3 flex-shrink-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-sm font-semibold group-hover:text-blue-600 transition-colors line-clamp-1 flex-1 min-w-0">
            {app.name}
          </CardTitle>
          <Badge 
            variant="secondary" 
            className="category-badge text-xs shrink-0 px-2 py-0.5 cursor-pointer hover:bg-blue-100 hover:text-blue-700 transition-colors" 
            onClick={handleCategoryClick}
          >
            {app.category}
          </Badge>
        </div>
        <CardDescription className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
          {app.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0 px-3 pb-3 flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Eye className="w-3 h-3 text-orange-400" />
              <span>{formatNumber(app.view_count || 0)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Heart className="w-3 h-3 text-red-400" />
              <span>{formatNumber(app.like_count || 0)}</span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span>{formatNumber(app.review_count || 0)}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-3 min-w-0">
          <Avatar className="w-4 h-4">
            <AvatarImage 
              src={app.owner?.avatar_url} 
              alt={app.owner?.full_name || 'User'} 
            />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-xs">
              {getInitials(app.owner?.full_name || 'U')}
            </AvatarFallback>
          </Avatar>
          <span className="text-xs text-gray-600 truncate flex-1 min-w-0">{app.owner?.full_name}</span>
          <span className="text-xs text-gray-400 flex-shrink-0">
            {new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3 min-h-[20px]">
          {app.technologies.slice(0, 2).map(tech => (
            <Badge key={tech} variant="outline" className="text-xs px-1.5 py-0.5">
              {tech}
            </Badge>
          ))}
          {app.technologies.length > 2 && (
            <Badge variant="outline" className="text-xs px-1.5 py-0.5">
              +{app.technologies.length - 2}
            </Badge>
          )}
        </div>

        {showModeration ? (
          <div className="flex flex-wrap gap-2 mt-4">
            {!app.is_approved ? (
              <Button 
                onClick={() => onApprove?.(app.id, true)}
                disabled={isUpdating}
                className="bg-green-600 hover:bg-green-700 text-white"
                size="sm"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve App
              </Button>
            ) : (
              <Button 
                onClick={() => onApprove?.(app.id, false)}
                disabled={isUpdating}
                variant="outline"
                className="border-red-300 text-red-700 hover:bg-red-50"
                size="sm"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject App
              </Button>
            )}
            {app.is_approved && (
              <Button 
                onClick={() => onFeature?.(app.id, !app.is_featured)}
                disabled={isUpdating}
                variant="outline"
                size="sm"
                className={app.is_featured ? "border-yellow-300 text-yellow-700 bg-yellow-50" : ""}
              >
                {app.is_featured ? (
                  <>
                    <StarOff className="w-4 h-4 mr-2" />
                    Remove from Featured
                  </>
                ) : (
                  <>
                    <Star className="w-4 h-4 mr-2" />
                    Add to Featured
                  </>
                )}
              </Button>
            )}
            <Button 
              onClick={() => onEdit?.(app)}
              variant="outline"
              size="sm"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Details
            </Button>
          </div>
        ) : (
          <Button asChild size="sm" className="w-full bg-blue-600 hover:bg-blue-700 mt-auto text-xs h-8">
            <Link to={`/app/${appSlug}`} className="flex items-center space-x-1">
              <ExternalLink className="w-3 h-3 mr-1" />
              Launch App
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default AppCard;
