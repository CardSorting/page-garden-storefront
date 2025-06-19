
import React from 'react';
import { 
  Clock, 
  Flag, 
  CheckCircle, 
  TrendingUp
} from 'lucide-react';
import StatsCard from './stats/StatsCard';
import ContentBreakdown from './stats/ContentBreakdown';
import ModerationAlerts from './stats/ModerationAlerts';
import QuickActions from './stats/QuickActions';
import { useModerationData } from '@/hooks/useModerationData';
import { useApps } from '@/hooks/useApps';

const ModerationStats = () => {
  const { comments, reviews, isLoading } = useModerationData();
  const { apps } = useApps(true); // Include hidden apps for admin view

  // Calculate real stats from the data
  const pendingComments = comments.filter(c => !c.is_flagged && c.status !== 'approved').length;
  const pendingReviews = reviews.filter(r => r.status === 'pending').length;
  const flaggedContent = comments.filter(c => c.is_flagged).length + reviews.filter(r => r.is_flagged).length;
  const approvedComments = comments.filter(c => c.status === 'approved').length;
  const approvedReviews = reviews.filter(r => r.status === 'approved').length;
  const totalApproved = approvedComments + approvedReviews;
  const totalPending = pendingComments + pendingReviews;

  const stats = [
    {
      title: 'Pending Reviews',
      value: isLoading ? '...' : totalPending,
      change: totalPending > 0 ? `+${totalPending} total` : 'All clear',
      trend: totalPending > 0 ? 'up' as const : 'down' as const,
      icon: <Clock className="w-5 h-5" />,
      color: 'text-yellow-600'
    },
    {
      title: 'Flagged Content',
      value: isLoading ? '...' : flaggedContent,
      change: flaggedContent > 0 ? 'Needs attention' : 'None flagged',
      trend: flaggedContent > 0 ? 'up' as const : 'down' as const,
      icon: <Flag className="w-5 h-5" />,
      color: 'text-red-600'
    },
    {
      title: 'Approved Today',
      value: isLoading ? '...' : totalApproved,
      change: `${totalApproved} total`,
      trend: 'up' as const,
      icon: <CheckCircle className="w-5 h-5" />,
      color: 'text-green-600'
    },
    {
      title: 'Response Time',
      value: totalPending > 0 ? '< 1h' : '0h',
      change: totalPending > 0 ? 'Active queue' : 'No queue',
      trend: totalPending > 0 ? 'up' as const : 'down' as const,
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-blue-600'
    }
  ];

  const contentBreakdown = [
    { 
      type: 'Comments', 
      pending: pendingComments, 
      approved: approvedComments, 
      rejected: comments.filter(c => c.status === 'rejected').length, 
      total: comments.length 
    },
    { 
      type: 'Reviews', 
      pending: pendingReviews, 
      approved: approvedReviews, 
      rejected: reviews.filter(r => r.status === 'rejected').length, 
      total: reviews.length 
    },
    { 
      type: 'Apps', 
      pending: apps.filter(a => !a.is_featured && !a.is_hidden).length, 
      approved: apps.filter(a => !a.is_hidden).length, 
      rejected: apps.filter(a => a.is_hidden).length, 
      total: apps.length 
    }
  ];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Content Breakdown and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ContentBreakdown contentBreakdown={contentBreakdown} />
        <ModerationAlerts 
          flaggedComments={comments.filter(c => c.is_flagged).length}
          flaggedReviews={reviews.filter(r => r.is_flagged).length}
          pendingItems={totalPending}
        />
      </div>

      {/* Quick Actions */}
      <QuickActions 
        flaggedComments={comments.filter(c => c.is_flagged).length}
        pendingReviews={pendingReviews}
        newApps={apps.filter(a => !a.is_featured && !a.is_hidden).length}
      />
    </div>
  );
};

export default ModerationStats;
