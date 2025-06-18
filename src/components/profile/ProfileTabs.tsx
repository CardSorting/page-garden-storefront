
import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, Bookmark, Code, Award } from 'lucide-react';

interface ProfileTabsProps {
  likedCount: number;
  bookmarkedCount: number;
  publishedCount: number;
  badgeCount: number;
}

const ProfileTabs = ({ likedCount, bookmarkedCount, publishedCount, badgeCount }: ProfileTabsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'published';

  const handleTabChange = (tab: string) => {
    if (tab === 'published') {
      setSearchParams({});
    } else {
      setSearchParams({ tab });
    }
  };

  const tabs = [
    {
      id: 'published',
      label: 'My Apps',
      icon: Code,
      count: publishedCount,
    },
    {
      id: 'badges',
      label: 'Badges',
      icon: Award,
      count: badgeCount,
    },
    {
      id: 'likes',
      label: 'Likes',
      icon: Heart,
      count: likedCount,
    },
    {
      id: 'bookmarks',
      label: 'Bookmarks',
      icon: Bookmark,
      count: bookmarkedCount,
    },
  ];

  return (
    <div className="border-b border-gray-200">
      <nav className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 sm:py-4 px-3 sm:px-6 font-medium text-xs sm:text-sm transition-colors relative ${
              activeTab === tab.id
                ? 'text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>{tab.label}</span>
            <span className="text-xs bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
              {tab.count}
            </span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default ProfileTabs;
