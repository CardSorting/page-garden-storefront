
import React from 'react';
import { Trophy, LucideIcon } from 'lucide-react';

interface RankBadgeProps {
  rank: number;
}

const RankBadge: React.FC<RankBadgeProps> = ({ rank }) => {
  const getBadgeData = (): { color: string; icon: LucideIcon | null; text: string } => {
    if (rank === 1) return { color: 'bg-yellow-500', icon: Trophy, text: '#1' };
    if (rank === 2) return { color: 'bg-gray-400', icon: Trophy, text: '#2' };
    if (rank === 3) return { color: 'bg-orange-600', icon: Trophy, text: '#3' };
    return { color: 'bg-gray-200 text-gray-600', icon: null, text: `#${rank}` };
  };

  const { color, icon: IconComponent, text } = getBadgeData();

  return (
    <div className={`flex items-center justify-center w-12 h-12 rounded-full ${color} text-white font-bold text-sm flex-shrink-0`}>
      {IconComponent && <IconComponent className="w-5 h-5" />}
      {!IconComponent && text}
    </div>
  );
};

export default RankBadge;
