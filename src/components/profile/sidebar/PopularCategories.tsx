
import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

const PopularCategories = () => {
  const { data: popularCategories = [] } = useQuery({
    queryKey: ['popular-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('apps')
        .select('category')
        .order('like_count', { ascending: false })
        .limit(50);

      if (error) throw error;
      
      // Count category frequency
      const categoryCount = (data || []).reduce((acc: Record<string, number>, app) => {
        acc[app.category] = (acc[app.category] || 0) + 1;
        return acc;
      }, {});

      return Object.entries(categoryCount)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 6)
        .map(([category, count]) => ({ category, count }));
    }
  });

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Popular Categories</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {popularCategories.map(({ category, count }) => (
            <Badge 
              key={category} 
              variant="secondary" 
              className="hover:bg-blue-100 hover:text-blue-700 cursor-pointer"
            >
              {category} ({count})
            </Badge>
          ))}
        </div>
        <Link to="/" className="flex items-center justify-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium p-2 mt-3">
          <span>Explore categories</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </CardContent>
    </Card>
  );
};

export default PopularCategories;
