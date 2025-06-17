
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Search, Settings, Bell, Mail, Bookmark, Users } from 'lucide-react';

const ProfileSidebar = () => {
  const location = useLocation();

  const navigationItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Explore', href: '/explore' },
    { icon: Bell, label: 'Notifications', href: '/notifications' },
    { icon: Mail, label: 'Messages', href: '/messages' },
    { icon: Bookmark, label: 'Bookmarks', href: '/profile?tab=bookmarks' },
    { icon: Users, label: 'Communities', href: '/communities' },
    { icon: User, label: 'Profile', href: '/profile' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ];

  return (
    <div className="w-64 h-screen sticky top-0 border-r border-gray-200 bg-white">
      <div className="p-6">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">AppStore</h1>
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
                className={`flex items-center space-x-3 px-4 py-3 rounded-full transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-lg">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Tweet Button */}
        <div className="mt-8">
          <Link
            to="/submit-app"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-full text-center block transition-colors"
          >
            Submit App
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
