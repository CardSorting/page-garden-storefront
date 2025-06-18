
import React from 'react';
import { Heart, MessageCircle, Share, Bookmark, ExternalLink, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface PostActionsProps {
  isLiked: boolean;
  isBookmarked: boolean;
  isDetailView?: boolean;
  showComments: boolean;
  isToggling: boolean;
  appSlug: string;
  onLike: (e: React.MouseEvent) => void;
  onComment: (e: React.MouseEvent) => void;
  onShare: (e: React.MouseEvent) => void;
  onBookmark: (e: React.MouseEvent) => void;
  onAppDetails?: (e: React.MouseEvent) => void;
}

export const PostActions: React.FC<PostActionsProps> = ({
  isLiked,
  isBookmarked,
  isDetailView = false,
  showComments,
  isToggling,
  appSlug,
  onLike,
  onComment,
  onShare,
  onBookmark,
  onAppDetails
}) => {
  return (
    <div className={cn(
      "flex flex-col space-y-4 pb-3",
      isDetailView ? "px-1" : ""
    )}>
      {/* Main action buttons row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onLike}
            disabled={isToggling}
            className={cn(
              "flex items-center space-x-2 px-3 py-2 rounded-full transition-all duration-200",
              isLiked 
                ? "text-red-500 bg-red-50 hover:bg-red-100 hover:text-red-600" 
                : "text-gray-600 hover:bg-red-50 hover:text-red-500"
            )}
          >
            <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
            <span className="text-sm font-medium">
              {isLiked ? 'Liked' : 'Like'}
            </span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onComment}
            className={cn(
              "flex items-center space-x-2 px-3 py-2 rounded-full transition-all duration-200",
              (showComments && isDetailView) 
                ? "text-blue-500 bg-blue-50 hover:bg-blue-100" 
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-500"
            )}
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Comment</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onShare}
            className="flex items-center space-x-2 px-3 py-2 rounded-full text-gray-600 hover:bg-green-50 hover:text-green-500 transition-all duration-200"
          >
            <Share className="w-4 h-4" />
            <span className="text-sm font-medium">Share</span>
          </Button>
        </div>
        
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBookmark}
          disabled={isToggling}
          className={cn(
            "p-2 rounded-full transition-all duration-200",
            isBookmarked 
              ? "text-yellow-600 bg-yellow-50 hover:bg-yellow-100 hover:text-yellow-700" 
              : "text-gray-600 hover:bg-yellow-50 hover:text-yellow-500"
          )}
        >
          <Bookmark className={cn("w-4 h-4", isBookmarked && "fill-current")} />
        </Button>
      </div>

      {/* Enhanced CTA buttons for detail view */}
      {isDetailView && (
        <div className="flex space-x-3">
          <Button asChild className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl shadow-sm">
            <Link to={`/app/${appSlug}`} className="flex items-center justify-center space-x-2">
              <Play className="w-4 h-4" />
              <span>Try App</span>
            </Link>
          </Button>
          
          {onAppDetails && (
            <Button 
              variant="outline" 
              onClick={onAppDetails}
              className="px-6 py-3 rounded-xl border-gray-200 hover:bg-gray-50 font-medium"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Details
            </Button>
          )}
        </div>
      )}

      {/* Compact CTA for feed view */}
      {!isDetailView && (
        <div className="flex justify-end">
          <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
            <Link to={`/app/${appSlug}`} className="flex items-center space-x-1">
              <ExternalLink className="w-3 h-3" />
              <span>Launch</span>
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
};
