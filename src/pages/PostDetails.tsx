
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share, MoreHorizontal, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useApps } from '@/hooks/useApps';
import { findAppBySlug, generateSlug } from '@/utils/slugUtils';
import SocialPostCard from '@/components/profile/SocialPostCard';
import ProfileLayout from '@/components/profile/ProfileLayout';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

const PostDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { apps, isLoading } = useApps();
  const [isScrolled, setIsScrolled] = useState(false);

  const app = slug ? findAppBySlug(apps, slug) : null;
  const appSlug = app ? generateSlug(app.name) : '';

  // Handle scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigate back to app details page
  const handleBackNavigation = () => {
    if (appSlug) {
      navigate(`/app/${appSlug}/details`);
    } else {
      navigate(-1); // Fallback to browser back if no app found
    }
  };

  // Handle share functionality
  const handleShare = async () => {
    if (!app) return;
    
    const shareUrl = window.location.href;
    const shareData = {
      title: `${app.name} - Check out this app`,
      text: app.description,
      url: shareUrl,
    };

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareUrl);
        toast({
          title: "Link copied!",
          description: "Post link has been copied to your clipboard.",
        });
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleReport = () => {
    toast({
      title: "Report submitted",
      description: "Thank you for helping keep our community safe.",
    });
  };

  if (isLoading) {
    return (
      <ProfileLayout>
        <div className="animate-pulse">
          {/* Enhanced loading skeleton */}
          <div className="h-14 bg-white border-b border-gray-100 flex items-center px-4">
            <div className="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
            <div className="h-4 bg-gray-200 rounded w-16"></div>
          </div>
          <div className="max-w-2xl mx-auto p-4 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-48 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </ProfileLayout>
    );
  }

  if (!app) {
    return (
      <ProfileLayout>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowLeft className="w-8 h-8 text-gray-400" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Post Not Found</h1>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              The post you're looking for doesn't exist or may have been removed.
            </p>
            <div className="space-y-3">
              <Button 
                onClick={() => navigate(-1)}
                variant="outline" 
                className="w-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Button>
              <Button asChild className="w-full">
                <Link to="/">
                  Browse Apps
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </ProfileLayout>
    );
  }

  return (
    <ProfileLayout>
      {/* Enhanced sticky header with blur effect */}
      <header className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm' 
          : 'bg-white border-b border-gray-100'
      }`}>
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBackNavigation}
                className="rounded-full hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex flex-col">
                <h1 className="font-bold text-lg leading-tight">Post</h1>
                {isScrolled && app && (
                  <p className="text-xs text-gray-500 truncate max-w-48">
                    by {app.owner?.name}
                  </p>
                )}
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                className="rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                <Share className="w-4 h-4" />
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={handleShare}>
                    <Share className="w-4 h-4 mr-2" />
                    Share Post
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleReport}>
                    <Flag className="w-4 h-4 mr-2" />
                    Report Post
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced post content with better spacing */}
      <div className="max-w-2xl mx-auto">
        {/* Pull-to-refresh indicator space */}
        <div className="h-2"></div>
        
        <SocialPostCard app={app} isDetailView={true} />
        
        {/* Bottom spacing for mobile navigation */}
        <div className="h-4 lg:h-8"></div>
      </div>
    </ProfileLayout>
  );
};

export default PostDetails;
