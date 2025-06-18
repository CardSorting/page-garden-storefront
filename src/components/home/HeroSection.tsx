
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
    <div className="bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-500 text-white py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
          🚀 Discover Mind-Blowing Indie Web Apps & Games
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-orange-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
          Welcome to the ultimate playground for creative developers! 🎮 Explore cutting-edge indie web applications, interactive experiences, and innovative games built by passionate creators. Join the thriving #startuplife and #buildinginpublic community where innovation meets execution. {!user ? '✨ Ready to showcase your masterpiece? Sign in and let the world discover your creation!' : '🔥 Time to share your next breakthrough with fellow innovators!'}
        </p>
        
        {/* Search Bar */}
        <div className="max-w-sm sm:max-w-md mx-auto relative px-4 sm:px-0">
          <Search className="absolute left-7 sm:left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          <Input
            type="text"
            placeholder="Search incredible apps & games..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 sm:pl-10 py-2 sm:py-3 text-gray-900 bg-white border-0 shadow-lg text-sm sm:text-base focus:ring-2 focus:ring-orange-300"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
