
import React from 'react';
import { Heart, Bookmark, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppInteractions } from '@/hooks/useAppInteractions';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface AppActionsProps {
  appId: string;
  appName: string;
  compact?: boolean;
}

export const AppActions: React.FC<AppActionsProps> = ({ appId, appName, compact = false }) => {
  const { user } = useAuth();
  const { isLiked, isBookmarked, toggleLike, toggleBookmark, isToggling } = useAppInteractions(appId);

  const handleShare = async () => {
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: appName,
          text: `Check out this app: ${appName}`,
          url: url,
        });
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(url);
        toast({
          title: "Link copied!",
          description: "App link has been copied to your clipboard.",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to copy link. Please try again.",
          variant: "destructive"
        });
      }
    }
  };

  const handleLike = () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to like apps.",
        variant: "destructive"
      });
      return;
    }
    toggleLike();
  };

  const handleBookmark = () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to bookmark apps.",
        variant: "destructive"
      });
      return;
    }
    toggleBookmark();
  };

  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLike}
          disabled={isToggling}
          className={cn(
            "rounded-full hover:bg-red-50 transition-colors",
            isLiked && "text-red-500 hover:text-red-600"
          )}
        >
          <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBookmark}
          disabled={isToggling}
          className={cn(
            "rounded-full hover:bg-yellow-50 transition-colors",
            isBookmarked && "text-yellow-600 hover:text-yellow-700"
          )}
        >
          <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-current")} />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={handleShare}
          className="rounded-full hover:bg-gray-100 transition-colors"
        >
          <Share className="w-5 h-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3">
      <Button
        variant="outline"
        onClick={handleLike}
        disabled={isToggling}
        className={cn(
          "flex items-center space-x-2 rounded-full px-6 py-2 border-2 transition-all",
          isLiked 
            ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100" 
            : "hover:bg-red-50 hover:border-red-200 hover:text-red-600"
        )}
      >
        <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
        <span className="font-medium">{isLiked ? 'Liked' : 'Like'}</span>
      </Button>
      
      <Button
        variant="outline"
        onClick={handleBookmark}
        disabled={isToggling}
        className={cn(
          "flex items-center space-x-2 rounded-full px-6 py-2 border-2 transition-all",
          isBookmarked 
            ? "bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100" 
            : "hover:bg-yellow-50 hover:border-yellow-200 hover:text-yellow-700"
        )}
      >
        <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-current")} />
        <span className="font-medium">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
      </Button>
      
      <Button
        variant="outline"
        onClick={handleShare}
        className="flex items-center space-x-2 rounded-full px-6 py-2 border-2 hover:bg-gray-50 transition-all"
      >
        <Share className="w-5 h-5" />
        <span className="font-medium">Share</span>
      </Button>
    </div>
  );
};
