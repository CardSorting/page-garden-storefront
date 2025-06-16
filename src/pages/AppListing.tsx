
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Share, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApps } from '@/hooks/useApps';
import { AppHero } from '@/components/app-listing/AppHero';
import { AppStats } from '@/components/app-listing/AppStats';
import { AppPreview } from '@/components/app-listing/AppPreview';
import { AppInfoCard } from '@/components/app-listing/AppInfoCard';
import { TechnologiesCard } from '@/components/app-listing/TechnologiesCard';
import { DeveloperCard } from '@/components/app-listing/DeveloperCard';
import { DataSafetyCard } from '@/components/app-listing/DataSafetyCard';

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
              <AppHero app={app} />
              
              {/* Rating and Stats - Desktop */}
              <AppStats app={app} />

              {/* Screenshots/Preview Section - Desktop */}
              <AppPreview app={app} />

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
              <AppInfoCard app={app} />
              <TechnologiesCard app={app} />
              <DeveloperCard app={app} />
              <DataSafetyCard />
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* App Hero Section */}
          <div className="py-6">
            <AppHero app={app} isMobile />
            <AppStats app={app} isMobile />

            {/* Install Button */}
            <Button asChild size="lg" className="w-full h-12 bg-blue-600 hover:bg-blue-700 rounded-full text-base font-semibold shadow-lg">
              <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
                Install
              </a>
            </Button>
          </div>

          {/* Screenshots/Preview Section */}
          <div className="mb-8">
            <AppPreview app={app} isMobile />
          </div>

          {/* About Section */}
          <div className="mb-6">
            <AppInfoCard app={app} showDescription />
          </div>

          {/* Technologies Section */}
          <div className="mb-6">
            <TechnologiesCard app={app} />
          </div>

          {/* Developer Section */}
          <div className="mb-6">
            <DeveloperCard app={app} />
          </div>

          {/* Data Safety Section */}
          <DataSafetyCard />
        </div>
      </div>
    </div>
  );
};

export default AppListing;
