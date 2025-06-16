
import React from 'react';
import { useParams } from 'react-router-dom';
import { useApps } from '@/hooks/useApps';

const AppIframe = () => {
  const { id } = useParams<{ id: string }>();
  const { apps, isLoading } = useApps();

  console.log('AppIframe - App ID:', id);
  console.log('AppIframe - All apps:', apps);

  const app = apps.find(app => app.id === id);
  console.log('AppIframe - Found app:', app);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">App Not Found</h1>
          <p className="text-gray-600">The app with ID "{id}" was not found.</p>
        </div>
      </div>
    );
  }

  // Use demo_url if available, otherwise use github_url, otherwise show placeholder
  const iframeUrl = app.demo_url || app.github_url;
  
  if (!iframeUrl) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Demo Available</h1>
          <p className="text-gray-600">This app doesn't have a demo URL available.</p>
          <p className="text-sm text-gray-500 mt-2">App: {app.name}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-white">
      <div className="h-full w-full border-2 border-gray-200">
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
