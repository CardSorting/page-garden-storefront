
import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Github, ExternalLink, Share, Bookmark, Eye } from 'lucide-react';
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

  const buttons = [
    {
      variant: (isLiked ? "default" : "outline") as "default" | "outline",
      onClick: handleLikeClick,
      disabled: isToggling,
      className: `group relative overflow-hidden transition-all duration-300 min-h-[44px] px-4 ${
        isLiked 
          ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white shadow-lg hover:shadow-red-200' 
          : 'hover:bg-red-50 hover:border-red-300 hover:text-red-600 hover:shadow-md'
      }`,
      icon: Heart,
      iconClassName: `w-5 h-5 lg:mr-2 transition-all duration-300 group-hover:scale-110 ${isLiked ? 'fill-current' : ''}`,
      text: isLiked ? 'Liked' : 'Like',
      show: !!user
    },
    {
      variant: "outline" as const,
      asChild: true,
      href: app.github_url,
      className: "group hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 hover:shadow-lg min-h-[44px] px-4",
      icon: Github,
      iconClassName: "w-5 h-5 lg:mr-2 group-hover:scale-110 transition-all duration-300",
      text: "Code",
      show: true
    },
    {
      variant: "outline" as const,
      asChild: true,
      href: app.demo_url,
      className: "group hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-200 min-h-[44px] px-4",
      icon: ExternalLink,
      iconClassName: "w-5 h-5 lg:mr-2 group-hover:scale-110 transition-all duration-300",
      text: "Demo",
      show: !!app.demo_url
    },
    {
      variant: "outline" as const,
      onClick: handleShare,
      className: "group hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:text-white hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:shadow-green-200 min-h-[44px] min-w-[44px] px-3",
      icon: Share,
      iconClassName: "w-5 h-5 group-hover:scale-110 transition-all duration-300",
      text: "",
      show: true
    }
  ];

  return (
    <div className="flex items-center space-x-2 lg:space-x-3">
      {buttons.map((button, index) => {
        if (!button.show) return null;
        
        if (button.asChild) {
          return (
            <Button
              key={index}
              variant={button.variant}
              size="default"
              asChild
              className={button.className}
            >
              <a href={button.href} target="_blank" rel="noopener noreferrer">
                <button.icon className={button.iconClassName} />
                <span className="hidden lg:inline">{button.text}</span>
              </a>
            </Button>
          );
        }

        return (
          <Button
            key={index}
            variant={button.variant}
            size="default"
            onClick={button.onClick}
            disabled={button.disabled}
            className={button.className}
          >
            <button.icon className={button.iconClassName} />
            {button.text && <span className="hidden lg:inline">{button.text}</span>}
          </Button>
        );
      })}
    </div>
  );
};

export default AppActions;
