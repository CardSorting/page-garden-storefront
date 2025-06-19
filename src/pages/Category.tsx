
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Search, Filter, Grid3X3, List, SlidersHorizontal } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useApps } from '@/hooks/useApps';
import Header from '@/components/home/Header';
import AppsGrid from '@/components/home/AppsGrid';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "@/hooks/use-toast";

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const { user, signOut } = useAuth();
  const { apps, isLoading } = useApps();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out."
    });
  };

  const categoryName = category?.charAt(0).toUpperCase() + category?.slice(1) || '';
  
  const categoryApps = apps.filter(app => 
    app.category.toLowerCase() === category?.toLowerCase()
  );

  let filteredApps = categoryApps.filter(app =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort apps based on selected criteria
  switch (sortBy) {
    case 'newest':
      filteredApps = filteredApps.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      break;
    case 'oldest':
      filteredApps = filteredApps.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
      break;
    case 'popular':
      filteredApps = filteredApps.sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
      break;
    case 'name':
      filteredApps = filteredApps.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  const getCategoryDescription = (cat: string) => {
    const descriptions = {
      'portfolio': 'Showcase your creativity with stunning personal projects and professional work',
      'productivity': 'Supercharge your workflow with powerful tools designed for maximum efficiency',
      'utility': 'Essential helper applications and utilities for your everyday digital tasks',
      'game': 'Immerse yourself in fun, interactive entertainment and gaming experiences',
      'education': 'Expand your knowledge with cutting-edge learning tools and educational resources'
    };
    return descriptions[cat.toLowerCase() as keyof typeof descriptions] || 'Discover amazing apps in this category';
  };

  const getCategoryIcon = (cat: string) => {
    const icons = {
      'portfolio': '🎨',
      'productivity': '⚡',
      'utility': '🛠️',
      'game': '🎮',
      'education': '📚'
    };
    return icons[cat.toLowerCase() as keyof typeof icons] || '📱';
  };

  const getCategoryGradient = (cat: string) => {
    const gradients = {
      'portfolio': 'from-purple-600 via-pink-600 to-blue-600',
      'productivity': 'from-green-600 via-teal-600 to-blue-600',
      'utility': 'from-orange-600 via-red-600 to-pink-600',
      'game': 'from-indigo-600 via-purple-600 to-pink-600',
      'education': 'from-blue-600 via-indigo-600 to-purple-600'
    };
    return gradients[cat.toLowerCase() as keyof typeof gradients] || 'from-blue-600 via-purple-600 to-indigo-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      {/* Enhanced Category Hero Section */}
      <div className={`bg-gradient-to-r ${getCategoryGradient(category || '')} text-white relative overflow-hidden`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
          {/* Mobile-First Navigation */}
          <div className="flex items-center mb-6 lg:mb-8">
            <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/20 mr-3 lg:mr-4 p-2">
              <Link to="/">
                <ArrowLeft className="w-4 h-4 lg:w-5 lg:h-5" />
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <span className="text-2xl lg:text-3xl">{getCategoryIcon(category || '')}</span>
              <div>
                <h1 className="text-xl lg:text-3xl font-bold">{categoryName}</h1>
                <p className="text-sm lg:text-base text-white/80 mt-1">
                  {filteredApps.length} {filteredApps.length === 1 ? 'app' : 'apps'} available
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-base lg:text-lg text-white/90 mb-6 lg:mb-8 leading-relaxed">
              {getCategoryDescription(category || '')}
            </p>
            
            {/* Enhanced Mobile-First Search */}
            <div className="relative max-w-lg mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder={`Search ${categoryName.toLowerCase()} apps...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-4 text-gray-900 bg-white/95 backdrop-blur-sm border-0 shadow-xl rounded-2xl text-base placeholder:text-gray-500 focus:ring-2 focus:ring-white/50"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Controls Bar */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Results Summary */}
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-gray-900 hidden sm:block">
                {filteredApps.length} Results
              </h2>
              <Badge variant="secondary" className="bg-gray-100 text-gray-700 px-3 py-1">
                {categoryName}
              </Badge>
              {searchQuery && (
                <Badge variant="outline" className="text-xs">
                  "{searchQuery}"
                </Badge>
              )}
            </div>
            
            {/* Controls */}
            <div className="flex items-center space-x-2">
              {/* Sort Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hidden sm:flex items-center space-x-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Sort</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => setSortBy('newest')}>
                    Newest First
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('oldest')}>
                    Oldest First
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('popular')}>
                    Most Popular
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('name')}>
                    Name (A-Z)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Sort Button */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="sm:hidden">
                    <Filter className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => setSortBy('newest')}>
                    Newest First
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('oldest')}>
                    Oldest First
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('popular')}>
                    Most Popular
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('name')}>
                    Name (A-Z)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* View Mode Toggle */}
              <div className="hidden sm:flex items-center border rounded-lg p-1 bg-gray-50">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="h-8 w-8 p-0"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="h-8 w-8 p-0"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Apps Display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {searchQuery && (
          <div className="mb-6">
            <p className="text-gray-600 text-sm">
              {filteredApps.length > 0 
                ? `Found ${filteredApps.length} result${filteredApps.length === 1 ? '' : 's'} for "${searchQuery}"`
                : `No results found for "${searchQuery}"`
              }
            </p>
            {filteredApps.length === 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSearchQuery('')}
                className="mt-2"
              >
                Clear search
              </Button>
            )}
          </div>
        )}
        
        <AppsGrid 
          apps={categoryApps} 
          isLoading={isLoading} 
          filteredApps={filteredApps} 
        />
        
        {/* Empty State Enhancement */}
        {!isLoading && filteredApps.length === 0 && !searchQuery && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">{getCategoryIcon(category || '')}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No {categoryName} Apps Yet
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Be the first to contribute a {categoryName.toLowerCase()} app to our growing community!
            </p>
            <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Link to="/submit-app">Submit Your App</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;
