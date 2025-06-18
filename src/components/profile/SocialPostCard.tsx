import React, { useState } from 'react';
import { Star, Users, Calendar, ExternalLink, Eye, Heart, MessageCircle, Share, Bookmark } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from 'react-router-dom';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';
import { useAppInteractions } from '@/hooks/useAppInteractions';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { formatNumber, formatDate } from '@/utils/formatUtils';
import { CommentThread } from './CommentThread';

interface SocialPostCardProps {
  app: App;
  isDetailView?: boolean;
}

const SocialPostCard: React.FC<SocialPostCardProps> = ({ app, isDetailView = false }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const appSlug = generateSlug(app.name);
  const { isLiked, isBookmarked, toggleLike, toggleBookmark, isToggling } = useAppInteractions(app.id);
  const [showComments, setShowComments] = useState(isDetailView);

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger navigation if clicking on interactive elements or already in detail view
    if ((e.target as HTMLElement).closest('button, a') || isDetailView) {
      return;
    }
    navigate(`/post/${appSlug}`);
  };

  const handleAppDetailsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/app/${appSlug}/details`);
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
      navigate(`/post/${appSlug}`);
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
      <div className="p-4 pb-3" onClick={!isDetailView ? handleCardClick : undefined}>
        <div className="flex items-center space-x-3">
          <img 
            src={app.owner?.avatar} 
            alt={app.owner?.name} 
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-gray-900 truncate">
                {app.owner?.name}
              </h3>
              <Badge variant="secondary" className="text-xs">
                {app.category}
              </Badge>
            </div>
            <p className="text-sm text-gray-500">
              {formatDate(app.created_at)}
            </p>
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3" onClick={!isDetailView ? handleCardClick : undefined}>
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
        <div className={cn(!isDetailView && "cursor-pointer")} onClick={!isDetailView ? handleCardClick : undefined}>
          <img 
            src={app.image_url} 
            alt={app.name} 
            className="w-full h-64 object-cover hover:opacity-95 transition-opacity"
          />
        </div>
      )}

      {/* Post Actions */}
      <CardContent className="pt-3 pb-0">
        {/* Stats Row */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{formatNumber(app.view_count || 0)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Heart className="w-4 h-4" />
              <span>{formatNumber(app.like_count || 0)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4" />
              <span>{formatNumber(app.review_count || 0)}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center space-x-1">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLike}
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
              onClick={handleComment}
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
              onClick={handleShare}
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
              onClick={handleBookmark}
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
            {isDetailView && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleAppDetailsClick}
              >
                View Details
              </Button>
            )}
          </div>
        </div>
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
