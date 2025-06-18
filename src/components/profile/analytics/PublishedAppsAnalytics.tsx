
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Heart, Bookmark, Star, Calendar, TrendingUp, BarChart3 } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface PublishedAppsAnalyticsProps {
  publishedApps: App[];
}

const PublishedAppsAnalytics: React.FC<PublishedAppsAnalyticsProps> = ({ publishedApps }) => {
  if (publishedApps.length === 0) {
    return (
      <Card className="border-0 shadow-lg">
        <CardContent className="text-center py-12">
          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <BarChart3 className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Apps Published Yet</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            Start building and publishing your apps to see detailed analytics and performance metrics here.
          </p>
          <Badge variant="secondary" className="px-4 py-2">
            0 Apps Published
          </Badge>
        </CardContent>
      </Card>
    );
  }

  const totalViews = publishedApps.reduce((sum, app) => sum + (app.view_count || 0), 0);
  const totalLikes = publishedApps.reduce((sum, app) => sum + (app.like_count || 0), 0);
  const totalBookmarks = publishedApps.reduce((sum, app) => sum + (app.bookmark_count || 0), 0);
  const avgRating = publishedApps.reduce((sum, app) => sum + (app.stars || 0), 0) / publishedApps.length;

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span>Published Apps Overview</span>
            <Badge variant="secondary" className="ml-auto">
              {publishedApps.length} Apps
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-blue-600">{totalViews.toLocaleString()}</div>
              <div className="text-xs text-blue-700 font-medium">Total Views</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-red-600">{totalLikes.toLocaleString()}</div>
              <div className="text-xs text-red-700 font-medium">Total Likes</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Bookmark className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-green-600">{totalBookmarks.toLocaleString()}</div>
              <div className="text-xs text-green-700 font-medium">Total Bookmarks</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl">
              <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-yellow-600">{avgRating.toFixed(1)}</div>
              <div className="text-xs text-yellow-700 font-medium">Avg Rating</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual App Analytics */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <span>Individual App Performance</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {publishedApps.map((app) => (
              <div key={app.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                    {app.icon_url ? (
                      <img src={app.icon_url} alt={app.name} className="w-12 h-12 rounded-lg object-cover" />
                    ) : (
                      <BarChart3 className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 truncate">{app.name}</h3>
                        <p className="text-sm text-gray-600 line-clamp-2">{app.description}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {app.category}
                          </Badge>
                          <div className="flex items-center space-x-1 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(app.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="flex items-center space-x-2 text-sm">
                        <Eye className="w-4 h-4 text-blue-500" />
                        <span className="font-medium">{(app.view_count || 0).toLocaleString()}</span>
                        <span className="text-gray-500">views</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span className="font-medium">{(app.like_count || 0).toLocaleString()}</span>
                        <span className="text-gray-500">likes</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Bookmark className="w-4 h-4 text-green-500" />
                        <span className="font-medium">{(app.bookmark_count || 0).toLocaleString()}</span>
                        <span className="text-gray-500">bookmarks</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="font-medium">{app.stars || 0}</span>
                        <span className="text-gray-500">rating</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PublishedAppsAnalytics;
