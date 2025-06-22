import React, { useState } from 'react';
import { toast } from "@/hooks/use-toast";
import { useAuth } from '@/contexts/AuthContext';
import { useApps } from '@/hooks/useApps';
import Header from '@/components/home/Header';
import EnhancedHeroSection from '@/components/home/EnhancedHeroSection';
import FeaturedAppsSection from '@/components/home/FeaturedAppsSection';
import CategorySections from '@/components/home/CategorySections';
import SearchResults from '@/components/home/SearchResults';
import SEO from '@/components/SEO';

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

  // Generate structured data for the homepage
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "EggPlays",
    "url": window.location.origin,
    "description": "Discover amazing web games and interactive applications. Showcase your creations and explore innovative projects from talented developers.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${window.location.origin}/?search={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EggPlays",
      "url": window.location.origin
    }
  };

  return (
    <>
      <SEO
        title="EggPlays - Discover Amazing Web Games & Interactive Apps"
        description="Explore hundreds of innovative web games and interactive applications created by talented indie developers. Submit your own projects and join our growing community."
        keywords="web games, indie games, interactive apps, web development, portfolio showcase, browser games, HTML5 games, developer community"
        url="/"
        type="website"
        structuredData={structuredData}
      />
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
    </>
  );
};

export default Index;
