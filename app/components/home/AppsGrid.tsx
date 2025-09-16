
import React from 'react';
import { Github, Search } from 'lucide-react';
import { App } from '@/hooks/useApps';
import AppCard from './AppCard';

interface AppsGridProps {
  apps: App[];
  isLoading: boolean;
  filteredApps: App[];
}

const AppsGrid: React.FC<AppsGridProps> = ({ apps, isLoading, filteredApps }) => {
  if (isLoading) {
    return (
      <div className="text-center py-12 sm:py-16">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <Github className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
        </div>
        <p className="text-gray-600 text-sm sm:text-base">Loading apps...</p>
      </div>
    );
  }

  if (filteredApps.length === 0) {
    return (
      <div className="text-center py-12 sm:py-16">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
          <Search className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
        </div>
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">No apps found</h3>
        <p className="text-gray-600 text-sm sm:text-base">Try adjusting your search or category filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {filteredApps.map(app => (
        <AppCard key={app.id} app={app} />
      ))}
    </div>
  );
};

export default AppsGrid;
