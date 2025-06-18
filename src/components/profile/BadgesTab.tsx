
import React from 'react';
import { ProfileBadge } from '@/components/ui/profile-badge';
import { useBadges } from '@/hooks/useBadges';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Trophy, TrendingUp, Eye, Heart, Star, Users, Calendar, Target } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { MILESTONE_BADGES } from '@/config/badges';

interface BadgesTabProps {
  userId?: string;
}

const BadgesTab: React.FC<BadgesTabProps> = ({ userId }) => {
  const { earnedBadges, userStats, isLoading } = useBadges(userId);

  // Mock analytics data for visualization
  const monthlyData = [
    { month: 'Jan', views: 1200, likes: 45, apps: 1 },
    { month: 'Feb', views: 1800, likes: 67, apps: 2 },
    { month: 'Mar', views: 2400, likes: 89, apps: 2 },
    { month: 'Apr', views: 3200, likes: 123, apps: 3 },
    { month: 'May', views: 4100, likes: 156, apps: 4 },
    { month: 'Jun', views: 5200, likes: 234, apps: 5 },
  ];

  const categoryData = [
    { name: 'Web Apps', value: 40, color: '#8B5CF6' },
    { name: 'Mobile Apps', value: 30, color: '#06B6D4' },
    { name: 'Games', value: 20, color: '#F59E0B' },
    { name: 'Tools', value: 10, color: '#EF4444' },
  ];

  const nextBadge = MILESTONE_BADGES.find(badge => {
    if (!userStats) return null;
    const userValue = userStats[badge.requirement.type];
    return userValue < badge.requirement.threshold;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading your achievements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative px-6 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Trophy className="w-5 h-5" />
              <span className="font-medium">Achievement Center</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Your Developer Journey</h1>
            <p className="text-xl text-blue-100 mb-8">Track your progress and celebrate your milestones</p>
            
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold">{earnedBadges.length}</div>
                <div className="text-blue-100">Badges Earned</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold">{userStats?.apps_published || 0}</div>
                <div className="text-blue-100">Apps Published</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold">{userStats?.total_views || 0}</div>
                <div className="text-blue-100">Total Views</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold">{userStats?.total_likes || 0}</div>
                <div className="text-blue-100">Total Likes</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Next Goal Section */}
        {nextBadge && userStats && (
          <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-50 to-amber-50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-orange-800">
                <Target className="w-5 h-5" />
                <span>Next Achievement Goal</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 ${nextBadge.bgColor} ${nextBadge.color} rounded-full flex items-center justify-center`}>
                  <nextBadge.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{nextBadge.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{nextBadge.description}</p>
                  <div className="flex items-center space-x-4">
                    <Progress 
                      value={(userStats[nextBadge.requirement.type] / nextBadge.requirement.threshold) * 100} 
                      className="flex-1"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      {userStats[nextBadge.requirement.type]} / {nextBadge.requirement.threshold}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Analytics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Growth Chart */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span>Growth Analytics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="views" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="likes" stackId="1" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* App Categories */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-600" />
                <span>App Categories</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Earned Badges Section */}
        {earnedBadges.length > 0 && (
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-yellow-600" />
                <span>Earned Achievements</span>
                <Badge variant="secondary" className="ml-auto">
                  {earnedBadges.length} Badges
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {earnedBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className="group relative bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <ProfileBadge badge={badge} size="lg" showTooltip={false} />
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{badge.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{badge.description}</p>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-500">Earned recently</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="text-xs text-gray-500">
                        {badge.requirement.type === 'apps_published' && `${userStats?.apps_published || 0} apps published`}
                        {badge.requirement.type === 'total_likes' && `${userStats?.total_likes || 0} total likes`}
                        {badge.requirement.type === 'total_views' && `${userStats?.total_views || 0} total views`}
                        {badge.requirement.type === 'followers' && `${userStats?.followers || 0} followers`}
                        {badge.requirement.type === 'reviews_received' && `${userStats?.reviews_received || 0} reviews received`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detailed Metrics */}
        {userStats && (
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span>Detailed Metrics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600">{userStats.apps_published}</div>
                  <div className="text-xs text-blue-700 font-medium">Apps Published</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-red-600">{userStats.total_likes}</div>
                  <div className="text-xs text-red-700 font-medium">Total Likes</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-green-600">{userStats.total_views}</div>
                  <div className="text-xs text-green-700 font-medium">Total Views</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-purple-600">{userStats.followers}</div>
                  <div className="text-xs text-purple-700 font-medium">Followers</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
                  <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-orange-600">{userStats.reviews_received}</div>
                  <div className="text-xs text-orange-700 font-medium">Reviews</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {earnedBadges.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Your Journey</h3>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                Create and publish your first app to begin earning badges and tracking your developer progress!
              </p>
              <Badge variant="secondary" className="px-4 py-2">
                No badges yet
              </Badge>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default BadgesTab;
