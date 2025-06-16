
import React from 'react';
import { ExternalLink } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppPreviewProps {
  app: App;
  isMobile?: boolean;
}

export const AppPreview: React.FC<AppPreviewProps> = ({ app, isMobile = false }) => {
  const containerClass = isMobile 
    ? "aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-md"
    : "aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden shadow-lg";

  return (
    <div className={containerClass}>
      {app.image_url ? (
        <img src={app.image_url} alt={`${app.name} preview`} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <ExternalLink className={`w-${isMobile ? '12' : '16'} h-${isMobile ? '12' : '16'}`} />
        </div>
      )}
    </div>
  );
};
