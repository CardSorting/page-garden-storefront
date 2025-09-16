
import { Badge, BadgeCheck, BadgeDollarSign, BadgePercent, BadgePlus } from 'lucide-react';

export interface BadgeConfig {
  id: string;
  name: string;
  description: string;
  icon: typeof Badge;
  color: string;
  bgColor: string;
  requirement: {
    type: 'apps_published' | 'total_likes' | 'total_views' | 'followers' | 'reviews_received';
    threshold: number;
  };
}

export const MILESTONE_BADGES: BadgeConfig[] = [
  {
    id: 'first_app',
    name: 'First Steps',
    description: 'Published your first app',
    icon: Badge,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    requirement: {
      type: 'apps_published',
      threshold: 1
    }
  },
  {
    id: 'verified_developer',
    name: 'Verified Developer',
    description: 'Published 5 apps',
    icon: BadgeCheck,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    requirement: {
      type: 'apps_published',
      threshold: 5
    }
  },
  {
    id: 'popular_creator',
    name: 'Popular Creator',
    description: 'Received 100 total likes',
    icon: BadgePercent,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    requirement: {
      type: 'total_likes',
      threshold: 100
    }
  },
  {
    id: 'rising_star',
    name: 'Rising Star',
    description: 'Gained 50 followers',
    icon: BadgePlus,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    requirement: {
      type: 'followers',
      threshold: 50
    }
  },
  {
    id: 'viral_creator',
    name: 'Viral Creator',
    description: 'Reached 10,000 total views',
    icon: BadgeDollarSign,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    requirement: {
      type: 'total_views',
      threshold: 10000
    }
  }
];
