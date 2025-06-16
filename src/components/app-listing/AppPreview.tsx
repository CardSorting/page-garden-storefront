
import React, { useState } from 'react';
import { ExternalLink, Monitor, Smartphone, Tablet, Maximize2, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';

interface AppPreviewProps {
  app: App;
}

export const AppPreview: React.FC<AppPreviewProps> = ({ app }) => {
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const appSlug = generateSlug(app.name);

  const deviceClasses = {
    desktop: 'aspect-video',
    tablet: 'aspect-[4/3]',
    mobile: 'aspect-[9/16] max-w-sm mx-auto'
  };

  const devices = [
    { id: 'desktop' as const, icon: Monitor, label: 'Desktop' },
    { id: 'tablet' as const, icon: Tablet, label: 'Tablet' },
    { id: 'mobile' as const, icon: Smartphone, label: 'Mobile' }
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Device Selector */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
        <div className="flex items-center space-x-1 bg-gray-100 rounded-xl p-1">
          {devices.map((device) => {
            const Icon = device.icon;
            return (
              <button
                key={device.id}
                onClick={() => setSelectedDevice(device.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedDevice === device.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{device.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview Container */}
      <div className="relative">
        <div className={`${deviceClasses[selectedDevice]} bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl border border-gray-200/50 ring-1 ring-black/5 transition-all duration-300`}>
          {app.demo_url ? (
            <div className="relative w-full h-full group">
              {/* Preview overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Button 
                  onClick={() => window.open(`/app-iframe/${appSlug}`, '_blank')}
                  size="lg"
                  className="bg-white/90 hover:bg-white text-gray-900 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Play className="w-6 h-6 mr-2" />
                  Launch App
                </Button>
              </div>
              
              {/* Preview content */}
              <div 
                className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 cursor-pointer"
                onClick={() => window.open(`/app-iframe/${appSlug}`, '_blank')}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <ExternalLink className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium text-lg">Interactive Preview</p>
                  <p className="text-gray-500 text-sm mt-1">Click to open full app</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium">Preview not available</p>
                <Button asChild variant="outline" className="mt-4 rounded-xl">
                  <a href={app.github_url} target="_blank" rel="noopener noreferrer">
                    View Source Code
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>
        
        {/* Floating expand button */}
        <Button 
          onClick={() => window.open(`/app-iframe/${appSlug}`, '_blank')}
          size="icon" 
          className="absolute top-4 right-4 rounded-full bg-white/90 hover:bg-white text-gray-700 hover:text-gray-900 shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Quick stats */}
      <div className="flex items-center justify-between text-sm text-gray-600 pt-2 border-t border-gray-100">
        <span>Updated {new Date(app.updated_at || app.created_at).toLocaleDateString()}</span>
        <span>{app.category}</span>
      </div>
    </div>
  );
};
