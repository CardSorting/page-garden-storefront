
import React from 'react';
import { ProfileBadge } from '@/components/ui/profile-badge';
import { useBadges } from '@/hooks/useBadges';

interface BadgesTabProps {
  userId?: string;
}

const BadgesTab: React.FC<BadgesTabProps> = ({ userId }) => {
  const { earnedBadges, userStats, isLoading } = useBadges(userId);

  if (isLoading) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-gray-500">Loading badges...</p>
      </div>
    );
  }

  if (earnedBadges.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No badges yet</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Start creating and publishing apps to earn your first badges!
        </p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Earned Badges</h2>
        <p className="text-gray-600">
          You've earned {earnedBadges.length} badge{earnedBadges.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {earnedBadges.map((badge) => (
          <div
            key={badge.id}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center space-x-3 mb-3">
              <ProfileBadge badge={badge} size="lg" showTooltip={false} />
              <div>
                <h3 className="font-semibold text-gray-900">{badge.name}</h3>
                <p className="text-sm text-gray-600">{badge.description}</p>
              </div>
            </div>
            
            <div className="text-xs text-gray-500">
              {badge.requirement.type === 'apps_published' && `${userStats?.apps_published || 0} apps published`}
              {badge.requirement.type === 'total_likes' && `${userStats?.total_likes || 0} total likes`}
              {badge.requirement.type === 'total_views' && `${userStats?.total_views || 0} total views`}
              {badge.requirement.type === 'followers' && `${userStats?.followers || 0} followers`}
              {badge.requirement.type === 'reviews_received' && `${userStats?.reviews_received || 0} reviews received`}
            </div>
          </div>
        ))}
      </div>

      {userStats && (
        <div className="mt-8 bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Your Stats</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{userStats.apps_published}</div>
              <div className="text-xs text-gray-600">Apps Published</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{userStats.total_likes}</div>
              <div className="text-xs text-gray-600">Total Likes</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{userStats.total_views}</div>
              <div className="text-xs text-gray-600">Total Views</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{userStats.followers}</div>
              <div className="text-xs text-gray-600">Followers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">{userStats.reviews_received}</div>
              <div className="text-xs text-gray-600">Reviews</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BadgesTab;
