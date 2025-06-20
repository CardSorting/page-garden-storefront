
import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { TimeFilter, SortFilter } from '@/pages/Trending';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Filter, Tag, TrendingUp, Sparkles, X } from 'lucide-react';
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
  const timeFilters: { value: TimeFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'today', label: '🔥 Today', icon: <Sparkles className="w-4 h-4" /> },
    { value: 'week', label: '📅 This Week', icon: <Calendar className="w-4 h-4" /> },
    { value: 'month', label: '📊 This Month', icon: <TrendingUp className="w-4 h-4" /> },
    { value: 'all', label: '🌟 All Time', icon: <Filter className="w-4 h-4" /> }
  ];

  const sortFilters: { value: SortFilter; label: string; description: string; emoji: string }[] = [
    { value: 'trending', label: 'Trending', description: 'Most activity right now', emoji: '🚀' },
    { value: 'likes', label: 'Most Liked', description: 'Community favorites', emoji: '❤️' },
    { value: 'views', label: 'Most Viewed', description: 'Popular choices', emoji: '👀' },
    { value: 'recent', label: 'Recently Added', description: 'Fresh submissions', emoji: '✨' }
  ];

  const categories = [
    { key: 'all', label: 'All Categories', emoji: '🎯' },
    { key: 'productivity', label: 'Productivity', emoji: '⚡' },
    { key: 'tools', label: 'Tools', emoji: '🔧' },
    { key: 'ai-ml', label: 'AI & ML', emoji: '🤖' },
    { key: 'communication', label: 'Communication', emoji: '💬' },
    { key: 'portfolio', label: 'Portfolio', emoji: '🎨' },
    { key: 'education', label: 'Education', emoji: '📚' },
    { key: 'finance', label: 'Finance', emoji: '💰' }
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="bottom" 
        className="h-[90vh] rounded-t-3xl border-0 bg-gradient-to-b from-white to-gray-50/50 backdrop-blur-xl"
      >
        <SheetHeader className="pb-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              <Filter className="w-6 h-6 mr-3 text-blue-500" />
              Filters & Stats
            </SheetTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mt-2"></div>
        </SheetHeader>
        
        <div className="space-y-8 overflow-y-auto h-full pb-24 pt-6">
          {/* Time Period */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center">
              <Calendar className="w-5 h-5 mr-3 text-orange-500" />
              Time Period
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {timeFilters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={timeFilter === filter.value ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => onTimeFilterChange(filter.value)}
                  className={`justify-start h-14 text-left transition-all duration-300 ${
                    timeFilter === filter.value 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg hover:shadow-xl' 
                      : 'hover:bg-gray-50 hover:border-blue-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-semibold">{filter.label}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Sort By */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center">
              <TrendingUp className="w-5 h-5 mr-3 text-green-500" />
              Sort By
            </h3>
            <div className="space-y-3">
              {sortFilters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={sortFilter === filter.value ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => onSortFilterChange(filter.value)}
                  className={`w-full justify-start h-16 text-left transition-all duration-300 ${
                    sortFilter === filter.value 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover:shadow-xl' 
                      : 'hover:bg-gray-50 hover:border-green-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-xl">{filter.emoji}</span>
                    <div className="flex flex-col items-start">
                      <span className="font-semibold text-base">{filter.label}</span>
                      <span className="text-xs opacity-75">{filter.description}</span>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center">
              <Tag className="w-5 h-5 mr-3 text-purple-500" />
              Categories
            </h3>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <Badge
                  key={category.key}
                  variant={selectedCategory === category.key ? 'default' : 'secondary'}
                  className={`cursor-pointer text-sm px-4 py-2 h-10 transition-all duration-300 hover:scale-105 ${
                    selectedCategory === category.key 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : 'bg-white border-2 border-gray-200 hover:border-purple-300 hover:shadow-md'
                  }`}
                  onClick={() => onCategoryChange(category.key)}
                >
                  <span className="mr-2">{category.emoji}</span>
                  {category.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center">
              <Sparkles className="w-5 h-5 mr-3 text-blue-500" />
              Community Stats
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-lg">
              <TrendingStats apps={apps} />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileFiltersSheet;
