
import React, { useState } from 'react';
import { useApps } from '@/hooks/useApps';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/home/Header';
import TrendingHeader from '@/components/trending/TrendingHeader';
import TrendingFilters from '@/components/trending/TrendingFilters';
import LeaderboardList from '@/components/trending/LeaderboardList';
import TrendingStats from '@/components/trending/TrendingStats';
import { supabase } from '@/integrations/supabase/client';

export type TimeFilter = 'today' | 'week' | 'month' | 'all';
export type SortFilter = 'trending' | 'likes' | 'views' | 'recent';

const Trending = () => {
  const { user, signOut } = useAuth();
  const { apps, isLoading } = useApps();
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('today');
  const [sortFilter, setSortFilter] = useState<SortFilter>('trending');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    signOut();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onSignOut={handleSignOut} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TrendingHeader />
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <TrendingFilters
              timeFilter={timeFilter}
              sortFilter={sortFilter}
              selectedCategory={selectedCategory}
              onTimeFilterChange={setTimeFilter}
              onSortFilterChange={setSortFilter}
              onCategoryChange={setSelectedCategory}
            />
            <div className="mt-6">
              <TrendingStats apps={apps} />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <LeaderboardList
              apps={apps}
              isLoading={isLoading}
              timeFilter={timeFilter}
              sortFilter={sortFilter}
              selectedCategory={selectedCategory}
              user={user}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trending;
