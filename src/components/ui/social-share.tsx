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
    description: encodeURIComponent(description || `🚀 Discover "${title}" - An incredible indie web app showcasing the power of creative development. Built by passionate developers and shared on EggPlays!`),
  };

  // Enhanced sharing text optimized for indie dev community and SEO
  const twitterText = encodeURIComponent(`🔥 Just discovered "${title}" on @EggPlaysApp! 

${description ? description : `Mind-blowing indie web app that showcases what passionate developers can create.`} 

Perfect example of #startuplife magic ✨

#IndieWeb #WebDev #IndieDev #CreativeCoding #EggPlays #buildinginpublic

Try it now 👇`);

  const linkedinText = encodeURIComponent(`🚀 Just discovered "${title}" on EggPlays

${description || `An incredible indie web app showcasing innovative thinking and technical excellence. This is what happens when passionate developers embrace #startuplife and push creative boundaries.`}

Perfect example of the indie development scene at its finest. The creativity and innovation in the #buildinginpublic community continues to amaze me.

Worth checking out for anyone interested in creative web applications and the indie dev movement.

#IndieWeb #WebDevelopment #startuplife #Innovation #TechCommunity #CreativeCoding #EggPlays #buildinginpublic`);

  const facebookText = encodeURIComponent(`🔥 Just discovered "${title}" on EggPlays!

${description || `This incredible indie web app showcases what happens when creativity meets code. Built by passionate developers who embrace #startuplife and aren't afraid to experiment.`}

The indie development community never ceases to amaze me. Projects like this demonstrate the incredible innovation happening when developers share their journey and build in public.

Perfect example of #startuplife magic ✨

#IndieWeb #WebDev #startuplife #Innovation #CreativeCoding #EggPlays #buildinginpublic`);

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${twitterText}&url=${shareData.url}`,
      color: 'text-blue-400 hover:text-blue-500',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${shareData.url}&quote=${facebookText}`,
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
        title: "🚀 Link copied to clipboard!",
        description: `Spread the word about "${title}" and help fellow developers discover this amazing indie creation. The #startuplife community will love this!`,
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
          title: `${title} - Indie Web App on EggPlays`,
          text: description || `🔥 Check out this incredible indie web app: "${title}". Built with passion by creative developers and shared on EggPlays. Perfect example of the #startuplife movement! #IndieWeb #WebDev #CreativeCoding #buildinginpublic`,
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
            title={`Share ${title} with the indie dev community`}
          >
            <Share className="w-5 h-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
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
            {copied ? 'Link Copied! 🚀' : 'Copy Share Link'}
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
          title={`Share ${title} with the indie development community and help spread the #startuplife love`}
        >
          <Share className="w-5 h-5" />
          <span className="font-medium">Share App</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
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
          {copied ? 'Link Copied! 🚀' : 'Copy Share Link'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
