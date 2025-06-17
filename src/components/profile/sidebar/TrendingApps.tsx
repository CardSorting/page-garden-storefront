
import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Star, ExternalLink, ArrowRight } from 'lucide-react';

const TrendingApps = () => {
  const { data: trendingApps = [] } = useQuery({
    queryKey: ['trending-apps'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('apps')
        .select(`
          id,
          name,
          category,
          like_count,
          view_count
        `)
        .order('like_count', { ascending: false })
        .limit(5);

      if (error) throw error;
      return data || [];
    }
  });

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-orange-500" />
          <span>Trending Apps</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {trendingApps.map((app, index) => (
          <div key={app.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <ExternalLink className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{app.name}</p>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span className="flex items-center space-x-1">
                  <Star className="w-3 h-3" />
                  <span>{app.like_count || 0}</span>
                </span>
                <span>•</span>
                <span>{app.view_count || 0} views</span>
              </div>
            </div>
            <span className="text-xs font-medium text-gray-400">#{index + 1}</span>
          </div>
        ))}
        <Link to="/" className="flex items-center justify-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium p-2">
          <span>View all trending</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </CardContent>
    </Card>
  );
};

export default TrendingApps;
