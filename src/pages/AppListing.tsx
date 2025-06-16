
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Star, Users, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useApps } from '@/hooks/useApps';

const AppListing = () => {
  const { id } = useParams<{ id: string }>();
  const { apps, isLoading } = useApps();

  const app = apps.find(app => app.id === id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <ExternalLink className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-600">Loading app...</p>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">App Not Found</h1>
          <p className="text-gray-600 mb-4">The app you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Store
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Store
          </Link>
        </Button>

        <Card className="shadow-lg">
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
            {app.image_url ? (
              <img src={app.image_url} alt={app.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <ExternalLink className="w-16 h-16" />
              </div>
            )}
          </div>

          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-3xl mb-2">{app.name}</CardTitle>
                <Badge variant="secondary" className="mb-4">
                  {app.category}
                </Badge>
              </div>
            </div>
            
            <CardDescription className="text-base leading-relaxed">
              {app.description}
            </CardDescription>

            <div className="flex items-center space-x-6 text-sm text-gray-600 pt-4">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span>{app.stars} stars</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>{app.forks} forks</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Created {new Date(app.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="flex items-center space-x-3 mb-6">
              <img src={app.owner?.avatar} alt={app.owner?.name} className="w-8 h-8 rounded-full" />
              <div>
                <p className="font-medium text-gray-900">{app.owner?.name}</p>
                <p className="text-sm text-gray-500">Developer</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {app.technologies.map(tech => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <Button asChild size="lg" className="w-full bg-blue-600 hover:bg-blue-700">
              <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-5 h-5 mr-2" />
                Launch App
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AppListing;
