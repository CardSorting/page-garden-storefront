
import React, { useState } from 'react';
import { useApps } from '@/hooks/useApps';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/home/Header';
import TrendingHeader from '@/components/trending/TrendingHeader';
import TrendingFilters from '@/components/trending/TrendingFilters';
import LeaderboardList from '@/components/trending/LeaderboardList';
import TrendingStats from '@/components/trending/TrendingStats';
import MobileFiltersSheet from '@/components/trending/MobileFiltersSheet';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Filter, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export type TimeFilter = 'today' | 'week' | 'month' | 'all';
export type SortFilter = 'trending' | 'likes' | 'views' | 'recent';

const Trending = () => {
  const { user, signOut } = useAuth();
  const { apps, isLoading } = useApps();
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('today');
  const [sortFilter, setSortFilter] = useState<SortFilter>('trending');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    signOut();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <TrendingHeader />
        
        {/* Mobile Search and Filter Bar */}
        <div className="lg:hidden mt-6 mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search trending apps..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileFiltersOpen(true)}
              className="px-3 py-2 bg-white border-gray-200"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {/* Desktop Search */}
        <div className="hidden lg:block mt-8 mb-6">
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search trending apps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500 text-center"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 mt-6 lg:mt-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              <TrendingFilters
                timeFilter={timeFilter}
                sortFilter={sortFilter}
                selectedCategory={selectedCategory}
                onTimeFilterChange={setTimeFilter}
                onSortFilterChange={setSortFilter}
                onCategoryChange={setSelectedCategory}
              />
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
              searchQuery={searchQuery}
              user={user}
            />
          </div>
        </div>

        {/* Mobile Filters Sheet */}
        <MobileFiltersSheet
          open={mobileFiltersOpen}
          onOpenChange={setMobileFiltersOpen}
          timeFilter={timeFilter}
          sortFilter={sortFilter}
          selectedCategory={selectedCategory}
          onTimeFilterChange={setTimeFilter}
          onSortFilterChange={setSortFilter}
          onCategoryChange={setSelectedCategory}
          apps={apps}
        />
      </div>
    </div>
  );
};

export default Trending;
