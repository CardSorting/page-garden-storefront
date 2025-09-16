
import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, SlidersHorizontal, Grid3X3, List, Menu } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApps } from '@/hooks/useApps';
import Header from '@/components/home/Header';
import AppsGrid from '@/components/home/AppsGrid';
import CategorySidebar from '@/components/category/CategorySidebar';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "@/hooks/use-toast";

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const { user, signOut } = useAuth();
  const { apps, isLoading } = useApps();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  // Extract unique technologies from all apps in this category
  const availableTags = useMemo(() => {
    const allTags = categoryApps.flatMap(app => app.technologies || []);
    return [...new Set(allTags)].sort();
  }, [categoryApps]);

  // Filter and sort apps with enhanced search capabilities
  const filteredApps = useMemo(() => {
    let filtered = categoryApps.filter(app => {
      // Enhance search to include technologies
      const matchesSearch = !searchQuery || 
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (app.technologies && app.technologies.some(tech => 
          tech.toLowerCase().includes(searchQuery.toLowerCase())
        ));

      // Tags filter
      const matchesTags = selectedTags.length === 0 ||
        selectedTags.some(tag => app.technologies?.includes(tag));

      return matchesSearch && matchesTags;
    });

    // Sort apps
    switch (sortBy) {
      case 'newest':
        filtered = filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'oldest':
        filtered = filtered.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
        break;
      case 'popular':
        filtered = filtered.sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
        break;
      case 'name':
        filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [categoryApps, searchQuery, selectedTags, sortBy]);

  const getCategoryDescription = (cat: string) => {
    const descriptions = {
      'portfolio': 'Showcase your creativity with stunning personal projects and professional work',
      'productivity': 'Supercharge your workflow with powerful tools designed for maximum efficiency',
      'utility': 'Essential helper applications and utilities for your everyday digital tasks',
      'game': 'Immerse yourself in fun, interactive entertainment and gaming experiences',
      'education': 'Expand your knowledge with cutting-edge learning tools and educational resources',
      'ai-and-ml': 'Explore the future with artificial intelligence and machine learning applications',
      'bots-and-more': 'Discover AI bots, automation tools, and experimental projects'
    };
    return descriptions[cat.toLowerCase() as keyof typeof descriptions] || 'Discover amazing apps in this category';
  };

  const getCategoryIcon = (cat: string) => {
    const icons = {
      'portfolio': '🎨',
      'productivity': '⚡',
      'utility': '🛠️',
      'game': '🎮',
      'education': '📚',
      'ai-and-ml': '🧠',
      'bots-and-more': '🤖'
    };
    return icons[cat.toLowerCase() as keyof typeof icons] || '📱';
  };

  const getCategoryGradient = (cat: string) => {
    const gradients = {
      'portfolio': 'from-purple-600 via-pink-600 to-blue-600',
      'productivity': 'from-green-600 via-teal-600 to-blue-600',
      'utility': 'from-orange-600 via-red-600 to-pink-600',
      'game': 'from-indigo-600 via-purple-600 to-pink-600',
      'education': 'from-blue-600 via-indigo-600 to-purple-600',
      'ai-and-ml': 'from-cyan-600 via-blue-600 to-indigo-600',
      'bots-and-more': 'from-emerald-600 via-teal-600 to-cyan-600'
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-12">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/20 p-2">
                <Link href="/">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getCategoryIcon(category || '')}</span>
                <div>
                  <h1 className="text-xl lg:text-2xl font-bold">{categoryName}</h1>
                  <p className="text-sm text-white/80">
                    {filteredApps.length} {filteredApps.length === 1 ? 'app' : 'apps'}
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Filter Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
          
          <div className="text-center lg:text-left max-w-2xl">
            <p className="text-sm lg:text-base text-white/90 mb-4 leading-relaxed">
              {getCategoryDescription(category || '')}
            </p>
            
            {/* Active Filters Summary */}
            {(searchQuery || selectedTags.length > 0) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {searchQuery && (
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Search: "{searchQuery}"
                  </Badge>
                )}
                {selectedTags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-white/20 text-white border-white/30">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content with Sidebar Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block flex-shrink-0">
            <div className="sticky top-6">
              <CategorySidebar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sortBy={sortBy}
                setSortBy={setSortBy}
                selectedTags={selectedTags}
                setSelectedTags={setSelectedTags}
                availableTags={availableTags}
                filteredCount={filteredApps.length}
                totalCount={categoryApps.length}
                isOpen={true}
                onClose={() => {}}
                apps={categoryApps}
              />
            </div>
          </div>

          {/* Mobile Sidebar */}
          <CategorySidebar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
            availableTags={availableTags}
            filteredCount={filteredApps.length}
            totalCount={categoryApps.length}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            apps={categoryApps}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Mobile Controls Bar */}
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="text-lg font-semibold text-gray-900">
                {filteredApps.length} Results
              </h2>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSidebarOpen(true)}
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Desktop View Mode Toggle */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  {filteredApps.length} Apps Found
                </h2>
                {(searchQuery || selectedTags.length > 0) && (
                  <Badge variant="outline" className="text-sm">
                    Filtered results
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center border rounded-lg p-1 bg-gray-50">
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
            
            {/* Apps Grid */}
            <AppsGrid 
              apps={categoryApps} 
              isLoading={isLoading} 
              filteredApps={filteredApps} 
            />
            
            {/* Enhanced Empty States */}
            {!isLoading && filteredApps.length === 0 && (searchQuery || selectedTags.length > 0) && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No Results Found
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedTags([]);
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}

            {!isLoading && filteredApps.length === 0 && !searchQuery && selectedTags.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">{getCategoryIcon(category || '')}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No {categoryName} Apps Yet
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Be the first to contribute a {categoryName.toLowerCase()} app to our growing community!
                </p>
                <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Link href="/submit-app">Submit Your App</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
