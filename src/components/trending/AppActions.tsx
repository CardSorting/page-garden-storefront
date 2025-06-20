
import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Github, ExternalLink } from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useAppInteractions } from '@/hooks/useAppInteractions';

interface AppActionsProps {
  app: App;
  user: any;
}

const AppActions: React.FC<AppActionsProps> = ({ app, user }) => {
  const { isLiked, toggleLike, isToggling } = useAppInteractions(app.id);

  const handleLikeClick = async () => {
    await toggleLike();
  };

  return (
    <div className="flex items-center space-x-2">
      {user && (
        <Button
          variant={isLiked ? "default" : "outline"}
          size="sm"
          onClick={handleLikeClick}
          disabled={isToggling}
          className="px-3"
        >
          <Heart className={`w-4 h-4 mr-1 ${isLiked ? 'fill-current' : ''}`} />
          {isLiked ? 'Liked' : 'Like'}
        </Button>
      )}
      
      <Button variant="outline" size="sm" asChild>
        <a href={app.github_url} target="_blank" rel="noopener noreferrer">
          <Github className="w-4 h-4 mr-1" />
          Code
        </a>
      </Button>

      {app.demo_url && (
        <Button variant="outline" size="sm" asChild>
          <a href={app.demo_url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 mr-1" />
            Demo
          </a>
        </Button>
      )}
    </div>
  );
};

export default AppActions;
