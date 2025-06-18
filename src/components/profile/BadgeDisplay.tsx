
import React from 'react';
import { ProfileBadge } from '@/components/ui/profile-badge';
import { useBadges } from '@/hooks/useBadges';

interface BadgeDisplayProps {
  userId?: string;
  maxVisible?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const BadgeDisplay: React.FC<BadgeDisplayProps> = ({ 
  userId, 
  maxVisible = 3,
  size = 'md' 
}) => {
  const { earnedBadges, isLoading } = useBadges(userId);

  if (isLoading || earnedBadges.length === 0) {
    return null;
  }

  const visibleBadges = earnedBadges.slice(0, maxVisible);
  const remainingCount = earnedBadges.length - maxVisible;

  return (
    <div className="flex items-center space-x-1">
      {visibleBadges.map((badge) => (
        <ProfileBadge 
          key={badge.id} 
          badge={badge} 
          size={size}
        />
      ))}
      {remainingCount > 0 && (
        <div className="text-xs text-gray-500 ml-1">
          +{remainingCount}
        </div>
      )}
    </div>
  );
};
