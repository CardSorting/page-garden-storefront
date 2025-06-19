
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

  const filteredApps = categoryApps.filter(app =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryDescription = (cat: string) => {
    const descriptions = {
      'portfolio': 'Personal projects and professional work showcases',
      'productivity': 'Tools designed to help you get things done efficiently',
      'utility': 'Handy utilities and helper applications for everyday tasks',
      'game': 'Fun games and interactive entertainment experiences',
      'education': 'Learning tools and educational resources for growth'
    };
    return descriptions[cat.toLowerCase() as keyof typeof descriptions] || 'Discover amazing apps in this category';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      {/* Category Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/20 mr-4">
              <Link to="/categories">
                <ArrowLeft className="w-4 h-4 mr-2" />
                All Categories
              </Link>
            </Button>
          </div>
          
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              {categoryName} Apps
            </h1>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              {getCategoryDescription(category || '')}
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder={`Search ${categoryName.toLowerCase()} apps...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-3 text-gray-900 bg-white border-0 shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Apps Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            {filteredApps.length} {filteredApps.length === 1 ? 'App' : 'Apps'} Found
          </h2>
          {searchQuery && (
            <p className="text-gray-600">
              Showing results for "{searchQuery}" in {categoryName}
            </p>
          )}
        </div>
        
        <AppsGrid 
          apps={categoryApps} 
          isLoading={isLoading} 
          filteredApps={filteredApps} 
        />
      </div>
    </div>
  );
};

export default Category;
