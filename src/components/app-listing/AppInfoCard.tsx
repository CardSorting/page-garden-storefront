
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Package, Gauge, Users } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppInfoCardProps {
  app: App;
  showDescription?: boolean;
}

export const AppInfoCard: React.FC<AppInfoCardProps> = ({ app, showDescription = false }) => {
  // Format the date to be more readable
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Calculate app size based on technologies (mock calculation)
  const calculateSize = (technologies: string[]) => {
    const baseSize = 1.2; // Base size in MB
    const techMultiplier = technologies?.length || 1;
    return `${(baseSize + (techMultiplier * 0.3)).toFixed(1)} MB`;
  };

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
            <span className="text-sm font-semibold text-gray-900">{formatDate(app.updated_at || app.created_at)}</span>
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
            <span className="text-sm font-semibold text-gray-900">{calculateSize(app.technologies || [])}</span>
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
