
import React, { useState } from 'react';
import { toast } from "@/hooks/use-toast";
import { useAuth } from '@/contexts/AuthContext';
import { useApps } from '@/hooks/useApps';
import Header from '@/components/home/Header';
import EnhancedHeroSection from '@/components/home/EnhancedHeroSection';
import FeaturedAppsSection from '@/components/home/FeaturedAppsSection';
import CategorySections from '@/components/home/CategorySections';
import SearchResults from '@/components/home/SearchResults';

const Index = () => {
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

  // Show search results when user is searching
  const showSearchResults = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      <EnhancedHeroSection 
        user={user} 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery}
        totalApps={apps.length}
      />
      
      {showSearchResults ? (
        <SearchResults 
          searchQuery={searchQuery}
          apps={apps}
          isLoading={isLoading}
        />
      ) : (
        <div className="space-y-12 pb-16">
          <FeaturedAppsSection apps={apps} isLoading={isLoading} />
          <CategorySections apps={apps} isLoading={isLoading} />
        </div>
      )}
    </div>
  );
};

export default Index;
