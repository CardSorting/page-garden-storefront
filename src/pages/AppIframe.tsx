
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Egg, Share, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';
import { AppActions } from '@/components/app-listing/AppActions';

const AppIframe = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { data: app, isLoading } = useQuery<App | null>({
    queryKey: ['app-by-slug', slug],
    queryFn: async () => {
      if (!slug) return null;
      const { data, error } = await supabase.functions.invoke('get-app-by-slug', {
        body: { slug },
      });

      if (error) {
        throw new Error(`Error fetching app by slug: ${error.message}`);
      }
      
      return data.app;
    },
    enabled: !!slug,
  });

  const appSlug = app ? generateSlug(app.name) : '';

  // Navigate back to app details page
  const handleBackNavigation = () => {
    if (appSlug) {
      navigate(`/app/${appSlug}/details`);
    } else {
      navigate('/'); // Fallback to home if no app found
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Mobile-first loading header */}
        <header className="bg-white shadow-sm border-b sticky top-0 z-50">
          <div className="px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Egg className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  EggPlays
                </h1>
              </div>
              <Button variant="ghost" size="icon" onClick={handleBackNavigation} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full hover:bg-gray-100 transition-colors">
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>
        </header>

        <div className="flex items-center justify-center h-[calc(100vh-64px)] sm:h-96">
          <div className="animate-spin rounded-full h-16 w-16 sm:h-32 sm:w-32 border-b-2 border-orange-600"></div>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Mobile-first error header */}
        <header className="bg-white shadow-sm border-b sticky top-0 z-50">
          <div className="px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Egg className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  EggPlays
                </h1>
              </div>
              <Button variant="ghost" size="icon" onClick={handleBackNavigation} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full hover:bg-gray-100 transition-colors">
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>
        </header>

        <div className="flex items-center justify-center h-[calc(100vh-64px)] px-4">
          <div className="text-center">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">App Not Found</h1>
            <p className="text-gray-600">The app with slug "{slug}" was not found.</p>
          </div>
        </div>
      </div>
    );
  }

  // Use demo_url if available, otherwise use github_url, otherwise show placeholder
  const iframeUrl = app.demo_url || app.github_url;
  
  if (!iframeUrl) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Mobile-first no demo header */}
        <header className="bg-white shadow-sm border-b sticky top-0 z-50">
          <div className="px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Egg className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                    EggPlays
                  </h1>
                </div>
                <div className="sm:hidden">
                  <h1 className="text-lg font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                    EggPlays
                  </h1>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
                  <Link to={`/app/${appSlug}/details`}>
                    App Details
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={handleBackNavigation} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full hover:bg-gray-100 transition-colors">
                  <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex items-center justify-center h-[calc(100vh-64px)] px-4">
          <div className="text-center">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">No Demo Available</h1>
            <p className="text-gray-600 mb-2">This app doesn't have a demo URL available.</p>
            <p className="text-sm text-gray-500">App: {app.name}</p>
            <div className="mt-6 sm:hidden">
              <Button asChild variant="outline" className="w-full">
                <Link to={`/app/${appSlug}/details`}>
                  View App Details
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Mobile-optimized header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left side - Logo and app info */}
            <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                <Egg className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              
              {/* Desktop view */}
              <div className="hidden sm:flex items-center space-x-3 min-w-0">
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  EggPlays
                </h1>
                <span className="text-gray-500 text-sm truncate">- {app.name} by {app.owner?.full_name}</span>
              </div>
              
              {/* Mobile view */}
              <div className="sm:hidden min-w-0 flex-1">
                <h1 className="text-lg font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  EggPlays
                </h1>
                <p className="text-xs text-gray-500 truncate">{app.name}</p>
              </div>
            </div>
            
            {/* Right side - Actions */}
            <div className="flex items-center space-x-2 flex-shrink-0">
              {/* Mobile actions */}
              <div className="sm:hidden flex items-center space-x-1">
                <AppActions appId={app.id} appName={app.name} compact={true} />
                <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              
              {/* Desktop actions */}
              <div className="hidden sm:flex items-center space-x-4">
                <AppActions appId={app.id} appName={app.name} compact={true} />
                <Button asChild variant="outline" size="sm">
                  <Link to={`/app/${appSlug}/details`}>
                    App Details
                  </Link>
                </Button>
              </div>
              
              <Button variant="ghost" size="icon" onClick={handleBackNavigation} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full hover:bg-gray-100 transition-colors">
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation for app details (mobile only) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-40">
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link to={`/app/${appSlug}/details`}>
            View App Details
          </Link>
        </Button>
      </div>

      {/* Iframe Container - responsive height */}
      <div className="h-[calc(100vh-64px)] sm:h-[calc(100vh-80px)] bg-white border-t-2 border-gray-100 pb-16 sm:pb-0">
        <iframe
          src={iframeUrl}
          className="w-full h-full border-0"
          title={`${app.name} - Live Demo`}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-top-navigation"
          loading="lazy"
          onLoad={() => { /* Iframe loaded */ }}
          onError={(e) => console.error('Iframe loading error:', e)}
        />
      </div>
    </div>
  );
};

export default AppIframe;
