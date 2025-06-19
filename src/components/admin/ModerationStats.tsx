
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

const ModerationStats = () => {
  const { comments, reviews, isLoading } = useModerationData();

  // Calculate real stats from the data
  const pendingComments = comments.filter(c => !c.is_flagged && c.status !== 'approved').length;
  const flaggedContent = comments.filter(c => c.is_flagged).length + reviews.filter(r => r.is_flagged).length;
  const approvedComments = comments.filter(c => c.status === 'approved').length;
  const approvedReviews = reviews.filter(r => r.status === 'approved').length;
  const totalApproved = approvedComments + approvedReviews;

  const stats = [
    {
      title: 'Pending Reviews',
      value: isLoading ? '...' : pendingComments + reviews.filter(r => r.status === 'pending').length,
      change: '+3 today',
      trend: 'up' as const,
      icon: <Clock className="w-5 h-5" />,
      color: 'text-yellow-600'
    },
    {
      title: 'Flagged Content',
      value: isLoading ? '...' : flaggedContent,
      change: '-2 resolved',
      trend: 'down' as const,
      icon: <Flag className="w-5 h-5" />,
      color: 'text-red-600'
    },
    {
      title: 'Auto-Approved',
      value: isLoading ? '...' : totalApproved,
      change: '+15 today',
      trend: 'up' as const,
      icon: <CheckCircle className="w-5 h-5" />,
      color: 'text-green-600'
    },
    {
      title: 'Response Time',
      value: '2.3h',
      change: '-30min avg',
      trend: 'down' as const,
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
      pending: reviews.filter(r => r.status === 'pending').length, 
      approved: approvedReviews, 
      rejected: reviews.filter(r => r.status === 'rejected').length, 
      total: reviews.length 
    },
    { 
      type: 'Apps', 
      pending: 2, 
      approved: 45, 
      rejected: 3, 
      total: 50 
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
        <ModerationAlerts />
      </div>

      {/* Quick Actions */}
      <QuickActions />
    </div>
  );
};

export default ModerationStats;
