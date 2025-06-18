
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { cn } from '@/lib/utils';
import { App } from '@/hooks/useApps';

interface PostContentProps {
  app: App;
  isDetailView?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export const PostContent: React.FC<PostContentProps> = ({ app, isDetailView = false, onClick }) => {
  return (
    <>
      {/* Post Text Content */}
      <div className="px-4 pb-3" onClick={onClick}>
        <h2 className={cn(
          "text-lg font-bold text-gray-900 mb-2 transition-colors",
          !isDetailView && "cursor-pointer hover:text-blue-600"
        )}>
          {app.name}
        </h2>
        <p className="text-gray-700 text-sm mb-3 line-clamp-3">
          {app.description}
        </p>
        
        {/* Technologies */}
        <div className="flex flex-wrap gap-1 mb-3">
          {app.technologies.slice(0, 4).map(tech => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
          {app.technologies.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{app.technologies.length - 4}
            </Badge>
          )}
        </div>
      </div>

      {/* App Preview Image */}
      {app.image_url && (
        <div className={cn(!isDetailView && "cursor-pointer")} onClick={onClick}>
          <img 
            src={app.image_url} 
            alt={app.name} 
            className="w-full h-64 object-cover hover:opacity-95 transition-opacity"
          />
        </div>
      )}
    </>
  );
};
