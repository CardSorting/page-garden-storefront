
import React from 'react';
import { Star, Users, Calendar, ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { App } from '@/hooks/useApps';

interface AppCardProps {
  app: App;
}

const AppCard: React.FC<AppCardProps> = ({ app }) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
        {app.image_url ? (
          <img src={app.image_url} alt={app.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ExternalLink className="w-12 h-12" />
          </div>
        )}
      </div>
      
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
            {app.name}
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {app.category}
          </Badge>
        </div>
        <CardDescription className="text-sm text-gray-600 line-clamp-2">
          {app.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span>{app.stars}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{app.forks}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date(app.created_at).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <img src={app.owner?.avatar} alt={app.owner?.name} className="w-6 h-6 rounded-full" />
            <span className="text-sm text-gray-600">{app.owner?.name}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {app.technologies.map(tech => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex space-x-2">
          <Button asChild size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
            <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-1" />
              Demo
            </a>
          </Button>
          <Button asChild variant="outline" size="sm" className="flex-1">
            <a href={app.github_url} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-1" />
              Code
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AppCard;
