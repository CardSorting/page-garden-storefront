
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Filter, Tag } from 'lucide-react';
import { TimeFilter, SortFilter } from '@/pages/Trending';

interface TrendingFiltersProps {
  timeFilter: TimeFilter;
  sortFilter: SortFilter;
  selectedCategory: string;
  onTimeFilterChange: (filter: TimeFilter) => void;
  onSortFilterChange: (filter: SortFilter) => void;
  onCategoryChange: (category: string) => void;
}

const TrendingFilters: React.FC<TrendingFiltersProps> = ({
  timeFilter,
  sortFilter,
  selectedCategory,
  onTimeFilterChange,
  onSortFilterChange,
  onCategoryChange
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
    <div className="space-y-6">
      {/* Time Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            Time Period
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {timeFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={timeFilter === filter.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onTimeFilterChange(filter.value)}
              className="w-full justify-start"
            >
              {filter.label}
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Sort Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <Filter className="w-4 h-4 mr-2" />
            Sort By
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {sortFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={sortFilter === filter.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onSortFilterChange(filter.value)}
              className="w-full justify-start flex-col items-start h-auto py-2"
            >
              <span className="font-medium">{filter.label}</span>
              <span className="text-xs text-muted-foreground">{filter.description}</span>
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Category Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <Tag className="w-4 h-4 mr-2" />
            Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'secondary'}
                className="cursor-pointer capitalize text-xs px-2 py-1"
                onClick={() => onCategoryChange(category)}
              >
                {category === 'all' ? 'All' : category.replace('-', ' & ')}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TrendingFilters;
