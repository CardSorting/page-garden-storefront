import React, { useState } from 'react';
import { toast } from "@/hooks/use-toast";
import { useAuth } from '@/contexts/AuthContext';
import { useApps } from '@/hooks/useApps';
import Header from '@/components/home/Header';
import HeroSection from '@/components/home/HeroSection';
import CategoryFilter from '@/components/home/CategoryFilter';
import AppsGrid from '@/components/home/AppsGrid';

const Index = () => {
  const { user, signOut } = useAuth();
  const { apps, isLoading } = useApps();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Portfolio', 'Productivity', 'Utility', 'Game', 'Education', 'AI & ML', 'Bots & More', 'Tools', 'Communication', 'Entertainment', 'Art & Design'];

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (app.technologies && app.technologies.some(tech => 
                           tech.toLowerCase().includes(searchQuery.toLowerCase())
                         ));
    const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out."
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      <HeroSection 
        user={user} 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery}
        apps={apps}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <CategoryFilter 
          categories={categories} 
          selectedCategory={selectedCategory} 
          onCategoryChange={setSelectedCategory} 
        />
        <AppsGrid apps={apps} isLoading={isLoading} filteredApps={filteredApps} />
      </div>
    </div>
  );
};

export default Index;
