
import React from 'react';
import { Search } from 'lucide-react';
import { Input } from "@/components/ui/input";

interface HeroSectionProps {
  user: any;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ user, searchQuery, onSearchChange }) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Discover Amazing Static Web Apps</h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Explore and share beautiful static websites hosted on GitHub Pages. {!user ? 'Sign in to showcase your own creations.' : 'Start showcasing your creations today!'}
        </p>
        
        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Search apps..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 py-3 text-gray-900 bg-white border-0 shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
