
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { BadgeConfig } from '@/config/badges';

interface ProfileBadgeProps {
  badge: BadgeConfig;
  size?: 'sm' | 'md' | 'lg';
  showTooltip?: boolean;
}

export const ProfileBadge: React.FC<ProfileBadgeProps> = ({ 
  badge, 
  size = 'md',
  showTooltip = true 
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4', 
    lg: 'w-5 h-5'
  };

  return (
    <div 
      className={`${sizeClasses[size]} ${badge.bgColor} ${badge.color} rounded-full flex items-center justify-center shadow-sm ring-2 ring-white`}
      title={showTooltip ? `${badge.name}: ${badge.description}` : undefined}
    >
      <badge.icon className={iconSizes[size]} />
    </div>
  );
};
