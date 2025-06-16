
import React from 'react';
import { ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { App } from '@/hooks/useApps';

interface AppPreviewProps {
  app: App;
  isMobile?: boolean;
}

export const AppPreview: React.FC<AppPreviewProps> = ({ app, isMobile = false }) => {
  const iframeUrl = `/app-iframe/${app.id}`;

  if (isMobile) {
    return (
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-md">
        {app.demo_url ? (
          <iframe
            src={iframeUrl}
            className="w-full h-full border-0"
            title={`${app.name} preview`}
            sandbox="allow-scripts allow-same-origin allow-forms"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ExternalLink className="w-12 h-12" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Device Selector */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" className="rounded-full">
          <Monitor className="w-4 h-4 mr-2" />
          Desktop
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full">
          <Tablet className="w-4 h-4 mr-2" />
          Tablet
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full">
          <Smartphone className="w-4 h-4 mr-2" />
          Mobile
        </Button>
      </div>

      {/* Enhanced Preview Container */}
      <div className="relative">
        <div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl overflow-hidden shadow-2xl border border-gray-200/50 ring-1 ring-black/5">
          {app.demo_url ? (
            <iframe
              src={iframeUrl}
              className="w-full h-full border-0"
              title={`${app.name} preview`}
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <ExternalLink className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Preview not available</p>
                <Button asChild variant="outline" className="mt-4">
                  <a href={app.github_url} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>
        
        {/* Floating Action Button */}
        <Button 
          asChild 
          size="icon" 
          className="absolute top-4 right-4 rounded-full bg-white/90 hover:bg-white text-gray-700 hover:text-gray-900 shadow-lg"
        >
          <a href={iframeUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4" />
          </a>
        </Button>
      </div>
    </div>
  );
};
