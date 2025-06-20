
import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Github, ExternalLink, Share } from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useAppInteractions } from '@/hooks/useAppInteractions';
import { useToast } from '@/hooks/use-toast';

interface AppActionsProps {
  app: App;
  user: any;
}

const AppActions: React.FC<AppActionsProps> = ({ app, user }) => {
  const { isLiked, toggleLike, isToggling } = useAppInteractions(app.id);
  const { toast } = useToast();

  const handleLikeClick = async () => {
    await toggleLike();
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/app/${app.name.toLowerCase().replace(/\s+/g, '-')}/details`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: app.name,
          text: app.description,
          url: url,
        });
      } catch (error) {
        // Fallback to clipboard
        await navigator.clipboard.writeText(url);
        toast({
          title: "Link copied!",
          description: "App link has been copied to your clipboard.",
        });
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast({
        title: "Link copied!",
        description: "App link has been copied to your clipboard.",
      });
    }
  };

  return (
    <div className="flex items-center space-x-2">
      {user && (
        <Button
          variant={isLiked ? "default" : "outline"}
          size="sm"
          onClick={handleLikeClick}
          disabled={isToggling}
          className={`px-3 transition-all duration-200 ${
            isLiked 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'hover:bg-red-50 hover:border-red-200 hover:text-red-600'
          }`}
        >
          <Heart className={`w-4 h-4 mr-1 ${isLiked ? 'fill-current' : ''}`} />
          <span className="hidden lg:inline">{isLiked ? 'Liked' : 'Like'}</span>
        </Button>
      )}
      
      <Button variant="outline" size="sm" asChild className="hover:bg-gray-50">
        <a href={app.github_url} target="_blank" rel="noopener noreferrer">
          <Github className="w-4 h-4 mr-1" />
          <span className="hidden lg:inline">Code</span>
        </a>
      </Button>

      {app.demo_url && (
        <Button variant="outline" size="sm" asChild className="hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600">
          <a href={app.demo_url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 mr-1" />
            <span className="hidden lg:inline">Demo</span>
          </a>
        </Button>
      )}

      <Button 
        variant="outline" 
        size="sm" 
        onClick={handleShare}
        className="hover:bg-green-50 hover:border-green-200 hover:text-green-600"
      >
        <Share className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default AppActions;
