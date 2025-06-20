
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
    <div className="w-72 xl:w-80 h-screen sticky top-0 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-r border-slate-200/60">
      <div className="p-6 xl:p-8 h-full flex flex-col">
        {/* Brand Header with unique styling */}
        <div className="mb-8 xl:mb-10">
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative">
              <div className="w-12 h-12 xl:w-14 xl:h-14 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-xl transform rotate-3">
                <Egg className="w-6 h-6 xl:w-7 xl:h-7 text-white transform -rotate-3" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-pink-400 to-red-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl xl:text-3xl font-black bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                EggPlays
              </h1>
              <p className="text-xs text-slate-500 font-medium">Developer Hub</p>
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <nav className="space-y-3 flex-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href || 
              (item.href.includes('?') && location.pathname + location.search === item.href);
            
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`group relative block p-4 xl:p-5 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                  isActive
                    ? 'bg-white shadow-lg border border-slate-200/60'
                    : 'hover:bg-white/70 hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 xl:w-12 xl:h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 ${isActive ? 'scale-110' : ''}`}>
                    <item.icon className="w-5 xl:w-6 h-5 xl:h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className={`text-base xl:text-lg font-semibold transition-colors ${
                      isActive ? 'text-slate-800' : 'text-slate-600 group-hover:text-slate-800'
                    }`}>
                      {item.label}
                    </span>
                    {isActive && (
                      <div className="w-8 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full mt-1"></div>
                    )}
                  </div>
                </div>
                
                {/* Subtle background pattern for active state */}
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-50/30 to-amber-50/30 rounded-2xl -z-10"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Submit App Button with unique design */}
        <div className="mt-8 xl:mt-10 pt-8 border-t border-slate-200/60">
          <Link
            to="/submit-app"
            className="group relative w-full bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-600 hover:via-amber-600 hover:to-yellow-600 text-white font-bold py-4 xl:py-5 px-6 xl:px-8 rounded-2xl text-center block transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden"
          >
            <div className="flex items-center justify-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Plus className="w-5 h-5" />
              </div>
              <span className="text-base xl:text-lg">Submit App</span>
            </div>
            
            {/* Animated background shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </Link>
        </div>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-slate-200/40">
          <p className="text-xs text-slate-400 text-center font-medium">
            Discover • Create • Share
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
