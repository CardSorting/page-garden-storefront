
import React, { useState } from 'react';
import { Share, Facebook, Twitter, Linkedin, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from '@/hooks/use-toast';

interface SocialShareProps {
  url: string;
  title: string;
  description?: string;
  compact?: boolean;
}

export const SocialShare: React.FC<SocialShareProps> = ({ 
  url, 
  title, 
  description = '', 
  compact = false 
}) => {
  const [copied, setCopied] = useState(false);

  const shareData = {
    url: encodeURIComponent(url),
    title: encodeURIComponent(title),
    description: encodeURIComponent(description || `Discover ${title} - A powerful web application built by talented developers. Try it now on GitHub App Store!`),
  };

  // Enhanced sharing text for better SEO and engagement
  const twitterText = encodeURIComponent(`🚀 Just discovered "${title}" on GitHub App Store! ${description ? description : `Amazing web app that you need to check out.`} #GitHubAppStore #WebDev #OpenSource`);
  const linkedinText = encodeURIComponent(`Professional recommendation: "${title}" - ${description || `An innovative web application showcasing excellent development skills.`} Perfect for developers and tech enthusiasts.`);

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${twitterText}&url=${shareData.url}&hashtags=GitHubAppStore,WebDev,OpenSource`,
      color: 'text-blue-400 hover:text-blue-500',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${shareData.url}&quote=${encodeURIComponent(`Check out "${title}" - ${description || 'An amazing web application on GitHub App Store!'}`)}`,
      color: 'text-blue-600 hover:text-blue-700',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareData.url}&title=${shareData.title}&summary=${linkedinText}`,
      color: 'text-blue-700 hover:text-blue-800',
    },
  ];

  const handleSocialShare = (platform: typeof socialPlatforms[0]) => {
    window.open(platform.url, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast({
        title: "Link copied to clipboard!",
        description: `Share "${title}" with your network and help others discover this amazing app.`,
      });
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy link. Please try selecting and copying the URL manually.",
        variant: "destructive"
      });
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${title} - GitHub App Store`,
          text: description || `Discover this amazing web application: ${title}. Built with passion and shared on GitHub App Store.`,
          url: url,
        });
      } catch (error) {
        // User cancelled sharing or error occurred
        console.log('Native sharing cancelled or failed');
      }
    }
  };

  if (compact) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-gray-100 transition-colors"
            title={`Share ${title}`}
          >
            <Share className="w-5 h-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          {navigator.share && (
            <DropdownMenuItem onClick={handleNativeShare} className="cursor-pointer">
              <Share className="w-4 h-4 mr-2" />
              Share App
            </DropdownMenuItem>
          )}
          {socialPlatforms.map((platform) => (
            <DropdownMenuItem
              key={platform.name}
              onClick={() => handleSocialShare(platform)}
              className="cursor-pointer"
            >
              <platform.icon className={`w-4 h-4 mr-2 ${platform.color}`} />
              Share on {platform.name}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem onClick={handleCopyLink} className="cursor-pointer">
            {copied ? (
              <Check className="w-4 h-4 mr-2 text-green-600" />
            ) : (
              <Copy className="w-4 h-4 mr-2" />
            )}
            {copied ? 'Link Copied!' : 'Copy Share Link'}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center space-x-2 rounded-full px-6 py-2 border-2 hover:bg-gray-50 transition-all"
          title={`Share ${title} with your network`}
        >
          <Share className="w-5 h-5" />
          <span className="font-medium">Share App</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {navigator.share && (
          <DropdownMenuItem onClick={handleNativeShare} className="cursor-pointer">
            <Share className="w-4 h-4 mr-2" />
            Share with System
          </DropdownMenuItem>
        )}
        {socialPlatforms.map((platform) => (
          <DropdownMenuItem
            key={platform.name}
            onClick={() => handleSocialShare(platform)}
            className="cursor-pointer"
          >
            <platform.icon className={`w-4 h-4 mr-2 ${platform.color}`} />
            Share on {platform.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem onClick={handleCopyLink} className="cursor-pointer">
          {copied ? (
            <Check className="w-4 h-4 mr-2 text-green-600" />
          ) : (
            <Copy className="w-4 h-4 mr-2" />
          )}
          {copied ? 'Link Copied!' : 'Copy Share Link'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
