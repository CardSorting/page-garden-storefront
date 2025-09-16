
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import { TimeFilter } from '@/pages/Trending';

interface TimeFilterCardProps {
  timeFilter: TimeFilter;
  onTimeFilterChange: (filter: TimeFilter) => void;
}

const TimeFilterCard: React.FC<TimeFilterCardProps> = ({
  timeFilter,
  onTimeFilterChange
}) => {
  const timeFilters: { value: TimeFilter; label: string }[] = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'all', label: 'All Time' }
  ];

  return (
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
  );
};

export default TimeFilterCard;
