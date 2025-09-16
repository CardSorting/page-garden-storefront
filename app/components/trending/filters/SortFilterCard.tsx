
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';
import { SortFilter } from '@/types/trending';

interface SortFilterCardProps {
  sortFilter: SortFilter;
  onSortFilterChange: (filter: SortFilter) => void;
}

const SortFilterCard: React.FC<SortFilterCardProps> = ({
  sortFilter,
  onSortFilterChange
}) => {
  const sortFilters: { value: SortFilter; label: string; description: string }[] = [
    { value: 'trending', label: 'Trending', description: 'Most activity' },
    { value: 'likes', label: 'Most Liked', description: 'Highest likes' },
    { value: 'views', label: 'Most Viewed', description: 'Most popular' },
    { value: 'recent', label: 'Recently Added', description: 'Latest apps' }
  ];

  return (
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
  );
};

export default SortFilterCard;
