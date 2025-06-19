
import React, { useMemo } from 'react';
import { Search } from 'lucide-react';
import { App } from '@/hooks/useApps';
import AppsGrid from './AppsGrid';

interface SearchResultsProps {
  searchQuery: string;
  apps: App[];
  isLoading: boolean;
}

const SearchResults: React.FC<SearchResultsProps> = ({ searchQuery, apps, isLoading }) => {
  const filteredApps = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return apps.filter(app => 
      app.name.toLowerCase().includes(query) ||
      app.description.toLowerCase().includes(query) ||
      app.category.toLowerCase().includes(query) ||
      (app.technologies && app.technologies.some(tech => 
        tech.toLowerCase().includes(query)
      ))
    );
  }, [searchQuery, apps]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Search className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Search Results
          </h1>
        </div>
        <p className="text-gray-600">
          {isLoading ? (
            "Searching..."
          ) : (
            `${filteredApps.length} result${filteredApps.length !== 1 ? 's' : ''} found for "${searchQuery}"`
          )}
        </p>
      </div>

      <AppsGrid 
        apps={apps} 
        isLoading={isLoading} 
        filteredApps={filteredApps} 
      />
    </div>
  );
};

export default SearchResults;
