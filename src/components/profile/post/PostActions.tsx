
import React from 'react';
import { Heart, MessageCircle, Share, Bookmark, ExternalLink } from 'lucide-react';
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
    <div className="flex items-center justify-between pb-3">
      <div className="flex items-center space-x-1">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onLike}
          disabled={isToggling}
          className={cn(
            "text-gray-600 hover:bg-red-50 transition-colors",
            isLiked ? "text-red-500 hover:text-red-600" : "hover:text-red-500"
          )}
        >
          <Heart className={cn("w-4 h-4 mr-1", isLiked && "fill-current")} />
          {isLiked ? 'Liked' : 'Like'}
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onComment}
          className={cn(
            "text-gray-600 hover:text-blue-500 hover:bg-blue-50",
            (showComments && isDetailView) && "text-blue-500 bg-blue-50"
          )}
        >
          <MessageCircle className="w-4 h-4 mr-1" />
          Comment
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onShare}
          className="text-gray-600 hover:text-green-500 hover:bg-green-50"
        >
          <Share className="w-4 h-4 mr-1" />
          Share
        </Button>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBookmark}
          disabled={isToggling}
          className={cn(
            "text-gray-600 hover:bg-yellow-50 transition-colors",
            isBookmarked ? "text-yellow-600 hover:text-yellow-700" : "hover:text-yellow-500"
          )}
        >
          <Bookmark className={cn("w-4 h-4", isBookmarked && "fill-current")} />
        </Button>
        <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700">
          <Link to={`/app/${appSlug}`}>
            <ExternalLink className="w-4 h-4 mr-1" />
            Launch
          </Link>
        </Button>
        {isDetailView && onAppDetails && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onAppDetails}
          >
            View Details
          </Button>
        )}
      </div>
    </div>
  );
};
