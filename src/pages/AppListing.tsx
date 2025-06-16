
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Star, Download, Share, Heart, Shield, Info, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useApps } from '@/hooks/useApps';

const AppListing = () => {
  const { id } = useParams<{ id: string }>();
  const { apps, isLoading } = useApps();

  const app = apps.find(app => app.id === id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="animate-pulse">
          <div className="h-16 bg-gray-200 mb-4"></div>
          <div className="max-w-4xl mx-auto px-4">
            <div className="h-32 bg-gray-200 rounded-2xl mb-4"></div>
            <div className="h-6 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-12 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
        <div className="text-center max-w-sm mx-auto px-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ExternalLink className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">App Not Found</h1>
          <p className="text-gray-600 mb-6">The app you're looking for doesn't exist or has been removed.</p>
          <Button asChild className="w-full">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Store
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const rating = (app.stars / 20).toFixed(1); // Convert to 5-star rating
  const downloads = `${app.forks * 1000}+`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-3">
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <Link to="/">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Share className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Heart className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-6">
        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8">
            {/* Left Column - App Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* App Hero Section */}
              <div className="flex items-start space-x-6">
                <div className="relative flex-shrink-0">
                  <div className="w-32 h-32 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-500 to-purple-600">
                    {app.image_url ? (
                      <img src={app.image_url} alt={app.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white">
                        <ExternalLink className="w-12 h-12" />
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3 line-clamp-2">{app.name}</h1>
                  <div className="flex items-center space-x-3 mb-4">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={app.owner?.avatar} />
                      <AvatarFallback className="text-sm">{app.owner?.name?.[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-lg text-blue-600 font-medium">{app.owner?.name}</span>
                  </div>
                  <Badge variant="secondary" className="text-sm px-3 py-1 mb-4">
                    {app.category}
                  </Badge>
                  
                  {/* Rating and Stats - Desktop */}
                  <div className="flex items-center space-x-8 mb-6">
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      <span className="text-xl font-bold text-gray-900">{rating}</span>
                      <span className="text-gray-600">({app.stars} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Download className="w-5 h-5 text-gray-600" />
                      <span className="text-xl font-bold text-gray-900">{downloads}</span>
                      <span className="text-gray-600">downloads</span>
                    </div>
                  </div>
                  
                  {/* Install Button - Desktop */}
                  <Button asChild size="lg" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-semibold shadow-lg">
                    <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
                      Install
                    </a>
                  </Button>
                </div>
              </div>

              {/* Screenshots/Preview Section - Desktop */}
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden shadow-lg">
                {app.image_url ? (
                  <img src={app.image_url} alt={`${app.name} preview`} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <ExternalLink className="w-16 h-16" />
                  </div>
                )}
              </div>

              {/* About Section - Desktop */}
              <Card className="shadow-sm border-0 bg-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">About this app</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">{app.description}</p>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* App Info */}
              <Card className="shadow-sm border-0 bg-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">App Info</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Updated</span>
                      <span className="text-sm text-gray-900">{new Date(app.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Version</span>
                      <span className="text-sm text-gray-900">1.0.0</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Size</span>
                      <span className="text-sm text-gray-900">2.4 MB</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Age rating</span>
                      <span className="text-sm text-gray-900">4+</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Technologies Section */}
              <Card className="shadow-sm border-0 bg-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Built with</h3>
                  <div className="flex flex-wrap gap-2">
                    {app.technologies.map(tech => (
                      <Badge key={tech} variant="outline" className="px-3 py-1 text-sm bg-blue-50 border-blue-200 text-blue-700">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Developer Section */}
              <Card className="shadow-sm border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={app.owner?.avatar} />
                        <AvatarFallback>{app.owner?.name?.[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-gray-900">{app.owner?.name}</h4>
                        <p className="text-sm text-gray-600">Developer</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>

              {/* Data Safety Section */}
              <Card className="shadow-sm border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield className="w-6 h-6 text-green-600" />
                    <h3 className="text-lg font-semibold text-gray-900">Data safety</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Safety starts with understanding how developers collect and share your data.
                  </p>
                  <div className="flex items-center text-sm text-blue-600">
                    <Info className="w-4 h-4 mr-1" />
                    <span>Learn more</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* App Hero Section */}
          <div className="py-6">
            <div className="flex items-start space-x-4 mb-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-blue-500 to-purple-600">
                  {app.image_url ? (
                    <img src={app.image_url} alt={app.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white">
                      <ExternalLink className="w-8 h-8" />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-gray-900 mb-1 line-clamp-2">{app.name}</h1>
                <div className="flex items-center space-x-2 mb-2">
                  <Avatar className="w-5 h-5">
                    <AvatarImage src={app.owner?.avatar} />
                    <AvatarFallback className="text-xs">{app.owner?.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-blue-600 font-medium">{app.owner?.name}</span>
                </div>
                <Badge variant="secondary" className="text-xs px-2 py-1">
                  {app.category}
                </Badge>
              </div>
            </div>

            {/* Rating and Stats */}
            <div className="flex items-center justify-between mb-6 px-4 py-3 bg-gray-50 rounded-2xl">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-lg font-bold text-gray-900">{rating}</span>
                </div>
                <span className="text-xs text-gray-600">{app.stars} reviews</span>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Download className="w-4 h-4 text-gray-600 mr-1" />
                  <span className="text-lg font-bold text-gray-900">{downloads}</span>
                </div>
                <span className="text-xs text-gray-600">Downloads</span>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <span className="text-lg font-bold text-gray-900">4+</span>
                </div>
                <span className="text-xs text-gray-600">Age rating</span>
              </div>
            </div>

            {/* Install Button */}
            <Button asChild size="lg" className="w-full h-12 bg-blue-600 hover:bg-blue-700 rounded-full text-base font-semibold shadow-lg">
              <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
                Install
              </a>
            </Button>
          </div>

          {/* Screenshots/Preview Section */}
          <div className="mb-8">
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-md">
              {app.image_url ? (
                <img src={app.image_url} alt={`${app.name} preview`} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <ExternalLink className="w-12 h-12" />
                </div>
              )}
            </div>
          </div>

          {/* About Section */}
          <Card className="mb-6 shadow-sm border-0 bg-white">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">About this app</h3>
              <p className="text-gray-700 leading-relaxed mb-4">{app.description}</p>
              
              {/* App Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Updated</span>
                  <span className="text-sm text-gray-900">{new Date(app.created_at).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Version</span>
                  <span className="text-sm text-gray-900">1.0.0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Size</span>
                  <span className="text-sm text-gray-900">2.4 MB</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technologies Section */}
          <Card className="mb-6 shadow-sm border-0 bg-white">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Built with</h3>
              <div className="flex flex-wrap gap-2">
                {app.technologies.map(tech => (
                  <Badge key={tech} variant="outline" className="px-3 py-1 text-sm bg-blue-50 border-blue-200 text-blue-700">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Developer Section */}
          <Card className="mb-6 shadow-sm border-0 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={app.owner?.avatar} />
                    <AvatarFallback>{app.owner?.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-900">{app.owner?.name}</h4>
                    <p className="text-sm text-gray-600">Developer</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          {/* Data Safety Section */}
          <Card className="shadow-sm border-0 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <Shield className="w-6 h-6 text-green-600" />
                <h3 className="text-lg font-semibold text-gray-900">Data safety</h3>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Safety starts with understanding how developers collect and share your data.
              </p>
              <div className="flex items-center text-sm text-blue-600">
                <Info className="w-4 h-4 mr-1" />
                <span>Learn more</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AppListing;
