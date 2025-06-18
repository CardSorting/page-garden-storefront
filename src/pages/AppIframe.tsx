
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Egg } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApps } from '@/hooks/useApps';
import { findAppBySlug, generateSlug } from '@/utils/slugUtils';
import { AppActions } from '@/components/app-listing/AppActions';

const AppIframe = () => {
  const { slug } = useParams<{ slug: string }>();
  const { apps, isLoading } = useApps();

  console.log('AppIframe - App slug:', slug);
  console.log('AppIframe - All apps:', apps);

  const app = slug ? findAppBySlug(apps, slug) : null;
  console.log('AppIframe - Found app:', app);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Egg className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  EggPlays
                </h1>
              </div>
              <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 transition-colors">
                <Link to="/">
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </header>

        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-600"></div>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Egg className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  EggPlays
                </h1>
              </div>
              <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 transition-colors">
                <Link to="/">
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </header>

        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">App Not Found</h1>
            <p className="text-gray-600">The app with slug "{slug}" was not found.</p>
          </div>
        </div>
      </div>
    );
  }

  // Use demo_url if available, otherwise use github_url, otherwise show placeholder
  const iframeUrl = app.demo_url || app.github_url;
  const appSlug = generateSlug(app.name);
  
  if (!iframeUrl) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Egg className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  EggPlays
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <Button asChild variant="outline">
                  <Link to={`/app/${appSlug}`}>
                    Back to App
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 transition-colors">
                  <Link to="/">
                    <ArrowLeft className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">No Demo Available</h1>
            <p className="text-gray-600">This app doesn't have a demo URL available.</p>
            <p className="text-sm text-gray-500 mt-2">App: {app.name}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                <Egg className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                EggPlays
              </h1>
              <span className="text-gray-500">- {app.name} by {app.owner?.name}</span>
            </div>
            <div className="flex items-center space-x-4">
              <AppActions appId={app.id} appName={app.name} compact={true} />
              <Button asChild variant="outline">
                <Link to={`/app/${appSlug}`}>
                  Back to App
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 transition-colors">
                <Link to="/">
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Iframe Container */}
      <div className="h-[calc(100vh-80px)] bg-white border-t-2 border-gray-100">
        <iframe
          src={iframeUrl}
          className="w-full h-full border-0"
          title={`${app.name} - Live Demo`}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-top-navigation"
          loading="lazy"
          onLoad={() => console.log('Iframe loaded successfully')}
          onError={(e) => console.error('Iframe error:', e)}
        />
      </div>
    </div>
  );
};

export default AppIframe;
