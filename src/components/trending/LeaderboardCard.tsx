
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  Heart, 
  Eye, 
  Star, 
  ExternalLink, 
  Github, 
  Trophy,
  Flame,
  TrendingUp
} from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useAppInteractions } from '@/hooks/useAppInteractions';

interface LeaderboardCardProps {
  app: App;
  rank: number;
  user: any;
  showTrendingBadge?: boolean;
}

const LeaderboardCard: React.FC<LeaderboardCardProps> = ({
  app,
  rank,
  user,
  showTrendingBadge = false
}) => {
  const { isLiked, toggleLike, isToggling } = useAppInteractions(app.id);

  const getRankBadge = () => {
    if (rank === 1) return { color: 'bg-yellow-500', icon: Trophy, text: '#1' };
    if (rank === 2) return { color: 'bg-gray-400', icon: Trophy, text: '#2' };
    if (rank === 3) return { color: 'bg-orange-600', icon: Trophy, text: '#3' };
    return { color: 'bg-gray-200 text-gray-600', icon: null, text: `#${rank}` };
  };

  const rankBadge = getRankBadge();

  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-blue-500">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Rank Badge */}
          <div className={`flex items-center justify-center w-12 h-12 rounded-full ${rankBadge.color} text-white font-bold text-sm flex-shrink-0`}>
            {rankBadge.icon && <rankBadge.icon className="w-5 h-5" />}
            {!rankBadge.icon && rankBadge.text}
          </div>

          {/* App Image */}
          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
            <img
              src={app.image_url || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=64&h=64&fit=crop'}
              alt={app.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <Link
                    to={`/app/${app.name.toLowerCase().replace(/\s+/g, '-')}/details`}
                    className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                  >
                    {app.name}
                  </Link>
                  {showTrendingBadge && (
                    <Badge variant="destructive" className="bg-red-500">
                      <Flame className="w-3 h-3 mr-1" />
                      Hot
                    </Badge>
                  )}
                  {app.is_featured && (
                    <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                      Featured
                    </Badge>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {app.description}
                </p>

                {/* Developer Info */}
                <div className="flex items-center space-x-2 mb-3">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={app.owner?.avatar} />
                    <AvatarFallback className="text-xs">
                      {app.owner?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-gray-500">by {app.owner?.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {app.category}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Stats and Actions */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>{app.like_count}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{app.view_count}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4" />
                  <span>{app.review_count}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{app.like_count + app.view_count + app.review_count * 2}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {user && (
                  <Button
                    variant={isLiked ? "default" : "outline"}
                    size="sm"
                    onClick={toggleLike}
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
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LeaderboardCard;
