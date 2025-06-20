import React from 'react';
import { Search, Sparkles, TrendingUp, Users, Heart } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from 'react-router-dom';

interface EnhancedHeroSectionProps {
  user: any;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalApps: number;
}

const EnhancedHeroSection: React.FC<EnhancedHeroSectionProps> = ({
  user,
  searchQuery,
  onSearchChange,
  totalApps
}) => {
  const popularSearches = ['Portfolio', 'Productivity', 'React', 'Game', 'AI & ML'];

  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-48 translate-x-48" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main heading */}
          <div className="flex items-center justify-center mb-6">
            <Users className="w-8 h-8 mr-3 text-yellow-300" />
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/25">
              {totalApps}+ Indie Creations
            </Badge>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Build in Public.
            <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Ship for the Fun of it.
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            The home for indie developers who build in the open. Share your journey, 
            get real feedback, and connect with makers who actually ship.
          </p>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Discover indie projects, creators, ideas..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg bg-white/95 backdrop-blur border-0 rounded-xl shadow-lg focus:shadow-xl transition-all duration-300 text-gray-900 placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Popular searches */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <span className="text-blue-200 text-sm mr-2">Trending:</span>
            {popularSearches.map((search) => (
              <Button
                key={search}
                variant="ghost"
                size="sm"
                onClick={() => onSearchChange(search)}
                className="text-blue-100 hover:text-white hover:bg-white/20 border border-white/30 rounded-full text-xs px-3 py-1"
              >
                {search}
              </Button>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {user ? (
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <Link to="/submit-app">
                  <Heart className="w-5 h-5 mr-2" />
                  Share Your Work
                </Link>
              </Button>
            ) : (
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <Link to="/auth">
                  Join the Community
                </Link>
              </Button>
            )}
            
            <Button asChild variant="ghost" size="lg" className="text-white border-white/30 hover:bg-white/20 font-semibold px-8 py-3 rounded-xl transition-all duration-300">
              <Link to="/trending">
                <TrendingUp className="w-5 h-5 mr-2" />
                Explore Trending
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedHeroSection;
