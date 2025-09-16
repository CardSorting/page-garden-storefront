
import React from 'react';
import { Trophy, Crown, Award, Star } from 'lucide-react';

interface RankBadgeProps {
  rank: number;
}

const RankBadge: React.FC<RankBadgeProps> = ({ rank }) => {
  const getBadgeData = () => {
    if (rank === 1) {
      return { 
        bg: 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-500', 
        icon: Crown, 
        text: '#1',
        glow: 'shadow-2xl shadow-yellow-400/50',
        ring: 'ring-4 ring-yellow-300/30'
      };
    }
    if (rank === 2) {
      return { 
        bg: 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500', 
        icon: Trophy, 
        text: '#2',
        glow: 'shadow-xl shadow-gray-400/40',
        ring: 'ring-3 ring-gray-300/30'
      };
    }
    if (rank === 3) {
      return { 
        bg: 'bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600', 
        icon: Award, 
        text: '#3',
        glow: 'shadow-xl shadow-orange-400/40',
        ring: 'ring-3 ring-orange-300/30'
      };
    }
    if (rank <= 10) {
      return { 
        bg: 'bg-gradient-to-br from-purple-500 to-purple-600', 
        icon: Star, 
        text: `#${rank}`,
        glow: 'shadow-lg shadow-purple-400/30',
        ring: 'ring-2 ring-purple-300/20'
      };
    }
    return { 
      bg: 'bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 text-gray-700', 
      icon: null, 
      text: `#${rank}`,
      glow: 'shadow-md',
      ring: 'ring-1 ring-gray-200'
    };
  };

  const { bg, icon: IconComponent, text, glow, ring } = getBadgeData();

  return (
    <div className={`relative flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-2xl ${bg} ${glow} ${ring} text-white font-bold text-sm lg:text-base flex-shrink-0 transform hover:scale-110 transition-all duration-300 cursor-pointer`}>
      {/* Animated background for top 3 */}
      {rank <= 3 && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      )}
      
      {IconComponent ? (
        <div className="relative z-10">
          <IconComponent className="w-6 h-6 lg:w-7 lg:h-7 drop-shadow-lg" />
        </div>
      ) : (
        <span className="relative z-10 font-black drop-shadow-sm">{text}</span>
      )}
      
      {/* Floating animation for #1 */}
      {rank === 1 && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full animate-ping opacity-60"></div>
      )}
    </div>
  );
};

export default RankBadge;
