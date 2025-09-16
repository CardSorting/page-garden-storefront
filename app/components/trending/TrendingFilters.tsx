
import React from 'react';
import { TimeFilter, SortFilter } from '@/types/trending';
import TimeFilterCard from './filters/TimeFilterCard';
import SortFilterCard from './filters/SortFilterCard';
import CategoryFilterCard from './filters/CategoryFilterCard';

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
  return (
    <div className="space-y-6">
      <TimeFilterCard 
        timeFilter={timeFilter} 
        onTimeFilterChange={onTimeFilterChange} 
      />
      <SortFilterCard 
        sortFilter={sortFilter} 
        onSortFilterChange={onSortFilterChange} 
      />
      <CategoryFilterCard 
        selectedCategory={selectedCategory} 
        onCategoryChange={onCategoryChange} 
      />
    </div>
  );
};

export default TrendingFilters;
