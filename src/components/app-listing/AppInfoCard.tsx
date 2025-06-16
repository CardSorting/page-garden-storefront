
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { App } from '@/hooks/useApps';

interface AppInfoCardProps {
  app: App;
  showDescription?: boolean;
}

export const AppInfoCard: React.FC<AppInfoCardProps> = ({ app, showDescription = false }) => {
  return (
    <Card className="shadow-sm border-0 bg-white">
      <CardContent className="p-6">
        {showDescription && (
          <>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">About this app</h3>
            <p className="text-gray-700 leading-relaxed mb-4">{app.description}</p>
          </>
        )}
        
        {!showDescription && (
          <h3 className="text-lg font-semibold text-gray-900 mb-4">App Info</h3>
        )}
        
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
          {!showDescription && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Age rating</span>
              <span className="text-sm text-gray-900">4+</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
