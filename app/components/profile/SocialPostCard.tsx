
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from 'next/navigation';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';
import { useAppInteractions } from '@/hooks/useAppInteractions';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { CommentThread } from './CommentThread';
import { PostHeader } from './post/PostHeader';
import { PostContent } from './post/PostContent';
import { PostStats } from './post/PostStats';
import { PostActions } from './post/PostActions';

interface SocialPostCardProps {
  app: App;
  isDetailView?: boolean;
}

const SocialPostCard: React.FC<SocialPostCardProps> = ({ app, isDetailView = false }) => {
  const router = useRouter();
  const { user } = useAuth();
  const appSlug = generateSlug(app.name);
  const { isLiked, isBookmarked, toggleLike, toggleBookmark, isToggling } = useAppInteractions(app.id);
  const [showComments, setShowComments] = useState(isDetailView);

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger navigation if clicking on interactive elements or already in detail view
    if ((e.target as HTMLElement).closest('button, a') || isDetailView) {
      return;
    }
    router.push(`/post/${appSlug}`);
  };

  const handleAppDetailsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/app/${appSlug}/details`);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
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

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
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

  const handleComment = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to comment on apps.",
        variant: "destructive"
      });
      return;
    }
    
    if (isDetailView) {
      // In detail view, always expand comments
      setShowComments(true);
    } else {
      // In feed view, navigate to the post detail page
      router.push(`/post/${appSlug}`);
    }
  };

  const handleToggleComments = () => {
    setShowComments(!showComments);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const shareUrl = `${window.location.origin}/app/${appSlug}/details`;
    const shareData = {
      title: app.name,
      text: app.description,
      url: shareUrl,
    };

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        // Fallback to copying URL to clipboard
        await navigator.clipboard.writeText(shareUrl);
        toast({
          title: "Link copied!",
          description: "App link has been copied to your clipboard.",
        });
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareUrl);
        toast({
          title: "Link copied!",
          description: "App link has been copied to your clipboard.",
        });
      } catch (clipboardError) {
        toast({
          title: "Share failed",
          description: "Unable to share or copy link.",
          variant: "destructive"
        });
      }
    }
  };

  return (
    <Card className={cn(
      "w-full border-0 shadow-sm hover:shadow-md transition-shadow duration-200",
      !isDetailView && "mb-6 cursor-pointer",
      isDetailView && "mb-0"
    )}>
      {/* Post Header */}
      <PostHeader 
        app={app} 
        onClick={!isDetailView ? handleCardClick : undefined} 
      />

      {/* Post Content */}
      <PostContent 
        app={app} 
        isDetailView={isDetailView}
        onClick={!isDetailView ? handleCardClick : undefined} 
      />

      {/* Post Actions */}
      <CardContent className="pt-3 pb-0">
        {/* Stats Row */}
        <PostStats app={app} />

        {/* Action Buttons */}
        <PostActions
          isLiked={isLiked}
          isBookmarked={isBookmarked}
          isDetailView={isDetailView}
          showComments={showComments}
          isToggling={isToggling}
          appSlug={appSlug}
          onLike={handleLike}
          onComment={handleComment}
          onShare={handleShare}
          onBookmark={handleBookmark}
          onAppDetails={isDetailView ? handleAppDetailsClick : undefined}
        />
      </CardContent>

      {/* Comment Thread - Only show in detail view or when explicitly opened */}
      {(isDetailView || showComments) && (
        <CommentThread 
          appId={app.id}
          initialCommentsCount={0}
          isExpanded={showComments}
          onToggle={handleToggleComments}
        />
      )}
    </Card>
  );
};

export default SocialPostCard;
