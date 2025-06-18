
import React from 'react';
import { Heart, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppInteractions } from '@/hooks/useAppInteractions';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { SocialShare } from '@/components/ui/social-share';

interface AppActionsProps {
  appId: string;
  appName: string;
  compact?: boolean;
}

export const AppActions: React.FC<AppActionsProps> = ({ appId, appName, compact = false }) => {
  const { user } = useAuth();
  const { isLiked, isBookmarked, toggleLike, toggleBookmark, isToggling } = useAppInteractions(appId);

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
        
        <SocialShare
          url={window.location.href}
          title={appName}
          description={`Check out this app: ${appName}`}
          compact={true}
        />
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
      
      <SocialShare
        url={window.location.href}
        title={appName}
        description={`Check out this app: ${appName}`}
        compact={false}
      />
    </div>
  );
};
