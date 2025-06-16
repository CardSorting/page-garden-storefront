
import React from 'react';
import { useParams } from 'react-router-dom';
import { useApps } from '@/hooks/useApps';

const AppIframe = () => {
  const { id } = useParams<{ id: string }>();
  const { apps, isLoading } = useApps();

  const app = apps.find(app => app.id === id);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!app || !app.demo_url) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">App Not Available</h1>
          <p className="text-gray-600">This app doesn't have a demo URL available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen">
      <iframe
        src={app.demo_url}
        className="w-full h-full border-0"
        title={`${app.name} - Live Demo`}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
        loading="lazy"
      />
    </div>
  );
};

export default AppIframe;
