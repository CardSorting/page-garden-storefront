
import React from 'react';
import { Star, Download, Users, Shield } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppStatsProps {
  app: App;
  isMobile?: boolean;
}

export const AppStats: React.FC<AppStatsProps> = ({ app, isMobile = false }) => {
  const rating = (app.stars / 20).toFixed(1);
  const downloads = `${app.forks * 1000}+`;

  if (isMobile) {
    return (
      <div className="flex items-center justify-between mb-6 px-4 py-3 bg-gray-50 rounded-2xl">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-lg font-bold text-gray-900">{rating}</span>
          </div>
          <span className="text-xs text-gray-600">{app.stars} reviews</span>
        </div>
        <div className="w-px h-8 bg-gray-200"></div>
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Download className="w-4 h-4 text-gray-600 mr-1" />
            <span className="text-lg font-bold text-gray-900">{downloads}</span>
          </div>
          <span className="text-xs text-gray-600">Downloads</span>
        </div>
        <div className="w-px h-8 bg-gray-200"></div>
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <span className="text-lg font-bold text-gray-900">4+</span>
          </div>
          <span className="text-xs text-gray-600">Age rating</span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-8 py-8 border-y border-gray-100">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Star className="w-6 h-6 text-yellow-400 fill-current" />
          <span className="text-3xl font-bold text-gray-900">{rating}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">{app.stars.toLocaleString()} reviews</p>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Download className="w-6 h-6 text-blue-600" />
          <span className="text-3xl font-bold text-gray-900">{downloads}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Downloads</p>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Users className="w-6 h-6 text-green-600" />
          <span className="text-3xl font-bold text-gray-900">{app.forks}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Active users</p>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Shield className="w-6 h-6 text-purple-600" />
          <span className="text-3xl font-bold text-gray-900">4+</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Age rating</p>
      </div>
    </div>
  );
};
