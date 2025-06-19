
import React, { useState } from 'react';
import { toast } from "@/hooks/use-toast";
import { useAuth } from '@/contexts/AuthContext';
import { useApps } from '@/hooks/useApps';
import Header from '@/components/home/Header';
import HeroSection from '@/components/home/HeroSection';
import AppsGrid from '@/components/home/AppsGrid';
import HomeSidebar from '@/components/home/HomeSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

const Index = () => {
  const { user, signOut } = useAuth();
  const { apps, isLoading } = useApps();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('newest');

  const categories = ['All', 'Portfolio', 'Productivity', 'Utility', 'Game', 'Education', 'AI & ML', 'Bots & More', 'Tools', 'Communication', 'Entertainment', 'Art & Design'];

  // Get all unique technologies for filtering
  const availableTags = Array.from(
    new Set(apps.flatMap(app => app.technologies || []))
  ).sort();

  // Filter and sort apps
  const filteredApps = apps
    .filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           (app.technologies && app.technologies.some(tech => 
                             tech.toLowerCase().includes(searchQuery.toLowerCase())
                           ));
      const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
      const matchesTags = selectedTags.length === 0 || 
                         (app.technologies && selectedTags.every(tag => 
                           app.technologies.includes(tag)
                         ));
      return matchesSearch && matchesCategory && matchesTags;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case 'oldest':
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case 'popular':
          return (b.like_count + b.view_count) - (a.like_count + a.view_count);
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out."
    });
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex w-full">
        <HomeSidebar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          selectedTags={selectedTags}
          setSelectedTags={setSelectedTags}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          availableTags={availableTags}
          categories={categories}
          filteredCount={filteredApps.length}
          totalCount={apps.length}
          apps={apps}
        />
        
        <div className="flex-1 flex flex-col">
          <Header user={user} onSignOut={handleSignOut} />
          <HeroSection 
            user={user} 
            searchQuery={searchQuery} 
            onSearchChange={setSearchQuery}
            apps={apps}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 flex-1">
            <AppsGrid apps={apps} isLoading={isLoading} filteredApps={filteredApps} />
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
