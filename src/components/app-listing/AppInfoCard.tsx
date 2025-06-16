
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Package, Gauge, Users } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppInfoCardProps {
  app: App;
  showDescription?: boolean;
}

export const AppInfoCard: React.FC<AppInfoCardProps> = ({ app, showDescription = false }) => {
  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-200">
      <CardContent className="p-8">
        {showDescription && (
          <>
            <h3 className="text-xl font-bold text-gray-900 mb-4">About this app</h3>
            <p className="text-gray-700 leading-relaxed mb-6">{app.description}</p>
          </>
        )}
        
        {!showDescription && (
          <h3 className="text-xl font-bold text-gray-900 mb-6">App Info</h3>
        )}
        
        <div className="space-y-5">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600">Updated</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">{new Date(app.created_at).toLocaleDateString()}</span>
          </div>
          
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <Package className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-600">Version</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">1.0.0</span>
          </div>
          
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <Gauge className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-gray-600">Size</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">2.4 MB</span>
          </div>
          
          {!showDescription && (
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-600">Age rating</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">4+</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
