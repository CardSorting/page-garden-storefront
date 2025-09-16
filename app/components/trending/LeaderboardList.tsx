
import React, { useMemo } from 'react';
import LeaderboardCard from './LeaderboardCard';
import LeaderboardSkeleton from './LeaderboardSkeleton';
import { App } from '@/hooks/useApps';
import { TimeFilter, SortFilter } from '@/pages/Trending';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Trophy, Search } from 'lucide-react';

interface LeaderboardListProps {
  apps: App[];
  isLoading: boolean;
  timeFilter: TimeFilter;
  sortFilter: SortFilter;
  selectedCategory: string;
  searchQuery?: string;
  user: any;
}

const LeaderboardList: React.FC<LeaderboardListProps> = ({
  apps,
  isLoading,
  timeFilter,
  sortFilter,
  selectedCategory,
  searchQuery = '',
  user
}) => {
  const filteredAndSortedApps = useMemo(() => {
    let filtered = apps;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(app => 
        app.name.toLowerCase().includes(query) ||
        app.description.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query) ||
        app.owner?.name?.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(app => 
        app.category.toLowerCase() === selectedCategory.replace('-', ' ').replace('&', 'ml')
      );
    }

    // Calculate trending score based on time filter
    const now = new Date();
    const getTimeThreshold = () => {
      switch (timeFilter) {
        case 'today':
          return new Date(now.getTime() - 24 * 60 * 60 * 1000);
        case 'week':
          return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        case 'month':
          return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        default:
          return new Date(0);
      }
    };

    const threshold = getTimeThreshold();

    // Sort based on filter
    const sorted = [...filtered].sort((a, b) => {
      switch (sortFilter) {
        case 'trending':
          // Calculate trending score: likes + views + reviews with time decay
          const aCreated = new Date(a.created_at);
          const bCreated = new Date(b.created_at);
          const aRecent = aCreated > threshold ? 1.5 : 1;
          const bRecent = bCreated > threshold ? 1.5 : 1;
          
          const aScore = (a.like_count + a.view_count + a.review_count * 2) * aRecent;
          const bScore = (b.like_count + b.view_count + b.review_count * 2) * bRecent;
          return bScore - aScore;
        
        case 'likes':
          return b.like_count - a.like_count;
        
        case 'views':
          return b.view_count - a.view_count;
        
        case 'recent':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        
        default:
          return 0;
      }
    });

    return sorted;
  }, [apps, timeFilter, sortFilter, selectedCategory, searchQuery]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(10)].map((_, i) => (
          <LeaderboardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (filteredAndSortedApps.length === 0) {
    const hasSearchQuery = searchQuery.trim().length > 0;
    
    return (
      <Alert className="border-amber-200 bg-amber-50">
        {hasSearchQuery ? <Search className="h-4 w-4" /> : <Trophy className="h-4 w-4" />}
        <AlertDescription className="text-amber-800">
          {hasSearchQuery 
            ? `No apps found matching "${searchQuery}". Try adjusting your search or filters.`
            : 'No apps found for the selected filters. Try adjusting your criteria.'
          }
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-3 lg:space-y-4">
      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">
          Showing {filteredAndSortedApps.length} app{filteredAndSortedApps.length !== 1 ? 's' : ''}
          {searchQuery && ` for "${searchQuery}"`}
        </p>
      </div>

      {filteredAndSortedApps.map((app, index) => (
        <LeaderboardCard
          key={app.id}
          app={app}
          rank={index + 1}
          user={user}
          showTrendingBadge={sortFilter === 'trending' && index < 3}
        />
      ))}
    </div>
  );
};

export default LeaderboardList;
