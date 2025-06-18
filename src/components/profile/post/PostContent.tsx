
import React, { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';
import { App } from '@/hooks/useApps';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface PostContentProps {
  app: App;
  isDetailView?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export const PostContent: React.FC<PostContentProps> = ({ app, isDetailView = false, onClick }) => {
  const [showFullDescription, setShowFullDescription] = useState(isDetailView);
  
  const isLongDescription = app.description.length > 150;
  const shouldTruncate = !isDetailView && !showFullDescription && isLongDescription;

  return (
    <>
      {/* Post Text Content */}
      <div className="px-4 pb-3" onClick={isDetailView ? undefined : onClick}>
        <h2 className={cn(
          "text-lg font-bold text-gray-900 mb-2 transition-colors leading-tight",
          !isDetailView && "cursor-pointer hover:text-blue-600"
        )}>
          {app.name}
        </h2>
        
        <div className="space-y-3">
          <div className="relative">
            <p className={cn(
              "text-gray-700 text-sm leading-relaxed",
              shouldTruncate && "line-clamp-3"
            )}>
              {app.description}
            </p>
            
            {/* Show more/less button for long descriptions */}
            {!isDetailView && isLongDescription && (
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowFullDescription(!showFullDescription);
                }}
                className="mt-2 h-auto p-0 text-blue-600 hover:text-blue-700 font-medium"
              >
                <span className="flex items-center space-x-1">
                  <span>{showFullDescription ? 'Show less' : 'Show more'}</span>
                  {showFullDescription ? (
                    <ChevronUp className="w-3 h-3" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                </span>
              </Button>
            )}
          </div>
          
          {/* Technologies with improved mobile layout */}
          <div className="flex flex-wrap gap-1.5">
            {app.technologies.slice(0, isDetailView ? app.technologies.length : 4).map(tech => (
              <Badge 
                key={tech} 
                variant="outline" 
                className="text-xs px-2 py-1 bg-gray-50 border-gray-200 hover:bg-gray-100 transition-colors"
              >
                {tech}
              </Badge>
            ))}
            {!isDetailView && app.technologies.length > 4 && (
              <Badge 
                variant="outline" 
                className="text-xs px-2 py-1 bg-blue-50 border-blue-200 text-blue-600"
              >
                +{app.technologies.length - 4} more
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* App Preview Image with enhanced mobile interaction */}
      {app.image_url && (
        <div className={cn(
          "relative group",
          !isDetailView && "cursor-pointer"
        )} onClick={isDetailView ? undefined : onClick}>
          <img 
            src={app.image_url} 
            alt={app.name} 
            className={cn(
              "w-full object-cover transition-all duration-300",
              isDetailView 
                ? "h-72 lg:h-80 rounded-none" 
                : "h-64 hover:opacity-95",
              "bg-gray-100"
            )}
            loading="lazy"
          />
          
          {/* Overlay for better mobile interaction feedback */}
          {!isDetailView && (
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-200" />
          )}
          
          {/* Image loading state */}
          <div className="absolute inset-0 bg-gray-100 animate-pulse" style={{
            display: 'none'
          }} />
        </div>
      )}
    </>
  );
};
