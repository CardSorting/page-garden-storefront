
import React from 'react';
import PredictiveSearch from '@/components/ui/predictive-search';

interface HeroSectionProps {
  user: any;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  apps?: Array<{
    name: string;
    description: string;
    category: string;
    technologies?: string[];
  }>;
}

const HeroSection: React.FC<HeroSectionProps> = ({ 
  user, 
  searchQuery, 
  onSearchChange,
  apps = []
}) => {
  return (
    <div className="bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-500 text-white py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
          Discover Amazing Indie Web Apps & Games
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-orange-100 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
          Explore innovative web applications and games built by creative developers. {!user ? 'Sign in to showcase your own creations.' : 'Ready to share your next project?'}
        </p>
        
        {/* Enhanced Search Bar with Predictive Search */}
        <div className="max-w-sm sm:max-w-md mx-auto px-4 sm:px-0">
          <PredictiveSearch
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search apps, technologies, categories..."
            apps={apps}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
