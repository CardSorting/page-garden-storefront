
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Heart, Bookmark, Star, Calendar, BarChart3, Package } from 'lucide-react';
import { App } from '@/hooks/useApps';
import AnalyticsOverview from './AnalyticsOverview';

interface PublishedAppsAnalyticsProps {
  publishedApps: App[];
}

const PublishedAppsAnalytics: React.FC<PublishedAppsAnalyticsProps> = ({ publishedApps }) => {
  if (publishedApps.length === 0) {
    return (
      <Card className="border-0 shadow-lg">
        <CardContent className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-3">No Apps Published Yet</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6 text-lg">
            Start building and publishing your apps to see detailed analytics and performance metrics.
          </p>
          <Badge variant="secondary" className="px-6 py-3 text-sm">
            Ready to publish your first app?
          </Badge>
        </CardContent>
      </Card>
    );
  }

  const totalViews = publishedApps.reduce((sum, app) => sum + (app.view_count || 0), 0);
  const totalLikes = publishedApps.reduce((sum, app) => sum + (app.like_count || 0), 0);
  const totalBookmarks = publishedApps.reduce((sum, app) => sum + (app.bookmark_count || 0), 0);
  const avgRating = publishedApps.reduce((sum, app) => sum + (app.stars || 0), 0) / publishedApps.length;

  const overviewStats = {
    apps_published: publishedApps.length,
    total_likes: totalLikes,
    total_views: totalViews,
    followers: 0, // This would come from user stats
    reviews_received: publishedApps.reduce((sum, app) => sum + (app.review_count || 0), 0)
  };

  return (
    <div className="space-y-8">
      {/* Overview Analytics */}
      <AnalyticsOverview userStats={overviewStats} />

      {/* Quick Stats Summary */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span>Apps Performance Summary</span>
            <Badge variant="secondary" className="ml-auto">
              {publishedApps.length} Apps
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">{totalViews.toLocaleString()}</div>
              <div className="text-sm text-blue-700 font-medium flex items-center justify-center">
                <Eye className="w-4 h-4 mr-1" />
                Total Views
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-1">{totalLikes.toLocaleString()}</div>
              <div className="text-sm text-red-700 font-medium flex items-center justify-center">
                <Heart className="w-4 h-4 mr-1" />
                Total Likes
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">{totalBookmarks.toLocaleString()}</div>
              <div className="text-sm text-green-700 font-medium flex items-center justify-center">
                <Bookmark className="w-4 h-4 mr-1" />
                Total Bookmarks
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-1">{avgRating.toFixed(1)}</div>
              <div className="text-sm text-yellow-700 font-medium flex items-center justify-center">
                <Star className="w-4 h-4 mr-1" />
                Avg Rating
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Apps */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Package className="w-5 h-5 text-gray-700" />
            <span>Individual App Performance</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {publishedApps.map((app) => (
              <div key={app.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200 bg-white">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                    {app.icon_url ? (
                      <img src={app.icon_url} alt={app.name} className="w-12 h-12 rounded-lg object-cover" />
                    ) : (
                      <Package className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg mb-1">{app.name}</h3>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">{app.description}</p>
                        <div className="flex items-center space-x-3">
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
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                      <div className="flex items-center space-x-2 text-sm bg-blue-50 rounded-lg p-3">
                        <Eye className="w-4 h-4 text-blue-500" />
                        <div>
                          <div className="font-medium text-blue-700">{(app.view_count || 0).toLocaleString()}</div>
                          <div className="text-xs text-blue-600">views</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-sm bg-red-50 rounded-lg p-3">
                        <Heart className="w-4 h-4 text-red-500" />
                        <div>
                          <div className="font-medium text-red-700">{(app.like_count || 0).toLocaleString()}</div>
                          <div className="text-xs text-red-600">likes</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-sm bg-green-50 rounded-lg p-3">
                        <Bookmark className="w-4 h-4 text-green-500" />
                        <div>
                          <div className="font-medium text-green-700">{(app.bookmark_count || 0).toLocaleString()}</div>
                          <div className="text-xs text-green-600">bookmarks</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-sm bg-yellow-50 rounded-lg p-3">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <div>
                          <div className="font-medium text-yellow-700">{app.stars || 0}</div>
                          <div className="text-xs text-yellow-600">rating</div>
                        </div>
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
