
import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { TimeFilter, SortFilter } from '@/pages/Trending';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Filter, Tag, TrendingUp } from 'lucide-react';
import { App } from '@/hooks/useApps';
import TrendingStats from './TrendingStats';

interface MobileFiltersSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  timeFilter: TimeFilter;
  sortFilter: SortFilter;
  selectedCategory: string;
  onTimeFilterChange: (filter: TimeFilter) => void;
  onSortFilterChange: (filter: SortFilter) => void;
  onCategoryChange: (category: string) => void;
  apps: App[];
}

const MobileFiltersSheet: React.FC<MobileFiltersSheetProps> = ({
  open,
  onOpenChange,
  timeFilter,
  sortFilter,
  selectedCategory,
  onTimeFilterChange,
  onSortFilterChange,
  onCategoryChange,
  apps
}) => {
  const timeFilters: { value: TimeFilter; label: string }[] = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'all', label: 'All Time' }
  ];

  const sortFilters: { value: SortFilter; label: string; description: string }[] = [
    { value: 'trending', label: 'Trending', description: 'Most activity' },
    { value: 'likes', label: 'Most Liked', description: 'Highest likes' },
    { value: 'views', label: 'Most Viewed', description: 'Most popular' },
    { value: 'recent', label: 'Recently Added', description: 'Latest apps' }
  ];

  const categories = [
    'all', 'productivity', 'tools', 'game', 'ai-ml', 
    'communication', 'portfolio', 'education', 'finance'
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl">
        <SheetHeader className="pb-4">
          <SheetTitle className="flex items-center text-lg font-semibold">
            <Filter className="w-5 h-5 mr-2" />
            Filters & Stats
          </SheetTitle>
        </SheetHeader>
        
        <div className="space-y-6 overflow-y-auto h-full pb-20">
          {/* Time Period */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Time Period
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {timeFilters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={timeFilter === filter.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onTimeFilterChange(filter.value)}
                  className="justify-start"
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Sort By */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Sort By
            </h3>
            <div className="space-y-2">
              {sortFilters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={sortFilter === filter.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onSortFilterChange(filter.value)}
                  className="w-full justify-start flex-col items-start h-auto py-3"
                >
                  <span className="font-medium">{filter.label}</span>
                  <span className="text-xs text-muted-foreground">{filter.description}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <Tag className="w-4 h-4 mr-2" />
              Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'secondary'}
                  className="cursor-pointer capitalize text-xs px-3 py-1"
                  onClick={() => onCategoryChange(category)}
                >
                  {category === 'all' ? 'All' : category.replace('-', ' & ')}
                </Badge>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Stats</h3>
            <TrendingStats apps={apps} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileFiltersSheet;
