import React from 'react';
import { useSearchParams } from 'react-router-dom';
import AppCard from '@/components/home/AppCard';
import BadgesTab from './BadgesTab';

interface AppWithProfile {
  id: string;
  name: string;
  description: string;
  category: string;
  image_url: string | null;
  like_count: number | null;
  view_count: number | null;
  created_at: string;
  user_id: string;
  profiles: {
    full_name: string | null;
    username: string | null;
    avatar_url: string | null;
  } | null;
}

interface AppsListProps {
  likedApps: AppWithProfile[];
  bookmarkedApps: AppWithProfile[];
  publishedApps: AppWithProfile[];
  isLoading: boolean;
  userId?: string;
}

const AppsList = ({ likedApps, bookmarkedApps, publishedApps, isLoading, userId }: AppsListProps) => {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'published';

  if (activeTab === 'badges') {
    return <BadgesTab userId={userId} />;
  }

  let apps: AppWithProfile[] = [];
  let emptyMessage = '';

  switch (activeTab) {
    case 'likes':
      apps = likedApps;
      emptyMessage = "You haven't liked any apps yet.";
      break;
    case 'bookmarks':
      apps = bookmarkedApps;
      emptyMessage = "You haven't bookmarked any apps yet.";
      break;
    default:
      apps = publishedApps;
      emptyMessage = "You haven't published any apps yet.";
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (apps.length === 0) {
    return (
      <div className="text-center py-12 px-6">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2M4 13h2m0 0V9a2 2 0 012-2h2m0 0V6a2 2 0 012-2h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V9a2 2 0 01-2 2h-2m-6 0a2 2 0 01-2-2V7a2 2 0 01-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2h2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No apps found</h3>
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {apps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
};

export default AppsList;
