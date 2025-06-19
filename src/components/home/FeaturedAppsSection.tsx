
import React from 'react';
import { Star, ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';
import { formatNumber } from '@/utils/formatUtils';

interface FeaturedAppsSectionProps {
  apps: App[];
  isLoading: boolean;
}

const FeaturedAppsSection: React.FC<FeaturedAppsSectionProps> = ({ apps, isLoading }) => {
  // Get featured apps or most popular ones
  const featuredApps = apps
    .filter(app => app.is_featured || app.like_count > 5)
    .slice(0, 3);

  if (isLoading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-80 animate-pulse">
              <div className="h-full bg-gray-200 rounded-lg" />
            </Card>
          ))}
        </div>
      </section>
    );
  }

  if (featuredApps.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Featured Apps
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Handpicked applications that showcase innovation and excellence
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {featuredApps.map((app, index) => (
          <FeaturedAppCard key={app.id} app={app} index={index} />
        ))}
      </div>

      <div className="text-center">
        <Button asChild variant="outline" size="lg" className="px-8">
          <Link to="/category/all">
            View All Apps
            <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

interface FeaturedAppCardProps {
  app: App;
  index: number;
}

const FeaturedAppCard: React.FC<FeaturedAppCardProps> = ({ app, index }) => {
  const appSlug = generateSlug(app.name);
  
  return (
    <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg overflow-hidden">
      {/* Featured badge */}
      <div className="absolute top-4 left-4 z-10">
        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold">
          Featured
        </Badge>
      </div>

      {/* App image */}
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        {app.image_url ? (
          <img 
            src={app.image_url} 
            alt={app.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <Github className="w-12 h-12" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {app.name}
          </h3>
          <p className="text-gray-600 line-clamp-2 leading-relaxed">
            {app.description}
          </p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <Badge variant="secondary" className="text-xs">
            {app.category}
          </Badge>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span>{formatNumber(app.like_count || 0)}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {app.technologies.slice(0, 3).map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
          {app.technologies.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{app.technologies.length - 3}
            </Badge>
          )}
        </div>

        <Button asChild className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Link to={`/app/${appSlug}`}>
            <ExternalLink className="w-4 h-4 mr-2" />
            Launch App
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default FeaturedAppsSection;
