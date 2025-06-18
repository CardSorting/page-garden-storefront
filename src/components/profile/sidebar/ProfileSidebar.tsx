
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Settings, Bell, Mail, Bookmark, Egg, Award } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { BadgeDisplay } from '@/components/profile/BadgeDisplay';
import { useBadges } from '@/hooks/useBadges';

const ProfileSidebar = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { earnedBadges } = useBadges(user?.id);

  const navigationItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Bell, label: 'Notifications', href: '/notifications' },
    { icon: Mail, label: 'Messages', href: '/messages' },
    { icon: Bookmark, label: 'Bookmarks', href: '/profile?tab=bookmarks' },
    { icon: User, label: 'Profile', href: '/profile' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ];

  return (
    <div className="w-64 xl:w-80 h-screen sticky top-0 border-r border-gray-200 bg-white">
      <div className="p-4 xl:p-6">
        {/* Logo/Brand */}
        <div className="mb-6 xl:mb-8 flex items-center space-x-3">
          <div className="w-8 h-8 xl:w-10 xl:h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
            <Egg className="w-4 h-4 xl:w-5 xl:h-5 text-white" />
          </div>
          <h1 className="text-xl xl:text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">EggPlays</h1>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href || 
              (item.href.includes('?') && location.pathname + location.search === item.href);
            
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`flex items-center space-x-3 px-3 xl:px-4 py-2 xl:py-3 rounded-full transition-colors ${
                  isActive
                    ? 'bg-orange-50 text-orange-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-5 xl:w-6 h-5 xl:h-6" />
                <span className="text-base xl:text-lg">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Badges Section */}
        {user && earnedBadges.length > 0 && (
          <div className="mt-6 xl:mt-8 p-3 xl:p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg border border-orange-200">
            <div className="flex items-center space-x-2 mb-3">
              <Award className="w-4 h-4 xl:w-5 xl:h-5 text-orange-600" />
              <h3 className="font-semibold text-orange-800 text-sm xl:text-base">Your Badges</h3>
            </div>
            <div className="flex items-center justify-between">
              <BadgeDisplay userId={user.id} size="sm" maxVisible={3} />
              <span className="text-xs xl:text-sm text-orange-600 font-medium">
                {earnedBadges.length} earned
              </span>
            </div>
          </div>
        )}

        {/* Submit App Button */}
        <div className="mt-6 xl:mt-8">
          <Link
            to="/submit-app"
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium py-2 xl:py-3 px-4 xl:px-6 rounded-full text-center block transition-colors text-sm xl:text-base shadow-lg"
          >
            Submit App
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
