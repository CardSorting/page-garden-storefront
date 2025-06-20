
import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Flame } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppHeaderProps {
  app: App;
  showTrendingBadge?: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({ app, showTrendingBadge = false }) => {
  return (
    <div className="flex items-center space-x-2 mb-2">
      <Link
        to={`/app/${app.name.toLowerCase().replace(/\s+/g, '-')}/details`}
        className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
      >
        {app.name}
      </Link>
      {showTrendingBadge && (
        <Badge variant="destructive" className="bg-red-500">
          <Flame className="w-3 h-3 mr-1" />
          Hot
        </Badge>
      )}
      {app.is_featured && (
        <Badge variant="secondary" className="bg-purple-100 text-purple-800">
          Featured
        </Badge>
      )}
    </div>
  );
};

export default AppHeader;
