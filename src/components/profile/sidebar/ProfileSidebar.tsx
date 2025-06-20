
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Bell, Mail, Bookmark, Egg, Award, Shield, Plus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAdminRoles } from '@/hooks/useAdminRoles';

const ProfileSidebar = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { isAdmin } = useAdminRoles();

  const navigationItems = [
    { icon: Home, label: 'Home', href: '/', color: 'from-blue-500 to-cyan-500' },
    { icon: Bell, label: 'Notifications', href: '/notifications', color: 'from-amber-500 to-yellow-500' },
    { icon: Mail, label: 'Messages', href: '/messages', color: 'from-green-500 to-emerald-500' },
    { icon: Bookmark, label: 'Bookmarks', href: '/profile?tab=bookmarks', color: 'from-purple-500 to-violet-500' },
    { icon: Award, label: 'Badges', href: '/badges', color: 'from-pink-500 to-rose-500' },
    { icon: User, label: 'Profile', href: '/profile', color: 'from-indigo-500 to-blue-500' },
    ...(isAdmin ? [{ icon: Shield, label: 'Dashboard', href: '/dashboard', color: 'from-red-500 to-orange-500' }] : []),
  ];

  return (
    <div className="w-64 h-screen sticky top-0 bg-white border-r border-gray-200">
      <div className="p-4 h-full flex flex-col">
        {/* Brand Header - more compact */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-md transform rotate-2">
                <Egg className="w-5 h-5 text-white transform -rotate-2" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-pink-400 to-red-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                EggPlays
              </h1>
              <p className="text-xs text-gray-500 font-medium">Developer Hub</p>
            </div>
          </div>
        </div>

        {/* Navigation Cards - more compact */}
        <nav className="space-y-2 flex-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href || 
              (item.href.includes('?') && location.pathname + location.search === item.href);
            
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`group relative block p-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-gray-50 shadow-sm border border-gray-100'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200 ${isActive ? 'scale-105' : ''}`}>
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className={`text-sm font-medium transition-colors ${
                      isActive ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'
                    }`}>
                      {item.label}
                    </span>
                    {isActive && (
                      <div className="w-6 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full mt-1"></div>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Submit App Button - more compact */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <Link
            to="/submit-app"
            className="group relative w-full bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-600 hover:via-amber-600 hover:to-yellow-600 text-white font-semibold py-3 px-4 rounded-xl text-center block transition-all duration-200 shadow-md hover:shadow-lg overflow-hidden"
          >
            <div className="flex items-center justify-center space-x-2">
              <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </div>
              <span className="text-sm">Submit App</span>
            </div>
            
            {/* Animated background shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
          </Link>
        </div>

        {/* Footer info - more compact */}
        <div className="mt-4 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center font-medium">
            Discover • Create • Share
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
