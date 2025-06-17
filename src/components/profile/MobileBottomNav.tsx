
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Settings, Bell, Mail, Bookmark } from 'lucide-react';

const MobileBottomNav = () => {
  const location = useLocation();

  const navigationItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Bell, label: 'Notifications', href: '/notifications' },
    { icon: Mail, label: 'Messages', href: '/messages' },
    { icon: Bookmark, label: 'Bookmarks', href: '/profile?tab=bookmarks' },
    { icon: User, label: 'Profile', href: '/profile' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 lg:hidden z-50">
      <nav className="flex">
        {navigationItems.map((item) => {
          const isActive = location.pathname === item.href || 
            (item.href.includes('?') && location.pathname + location.search === item.href);
          
          return (
            <Link
              key={item.label}
              to={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-2 px-1 transition-colors ${
                isActive
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default MobileBottomNav;
