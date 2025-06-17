
import React from 'react';
import ProfileHeader from './ProfileHeader';
import DiscoverySidebar from './sidebar/DiscoverySidebar';

interface ProfileLayoutProps {
  children: React.ReactNode;
}

const ProfileLayout = ({ children }: ProfileLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Content */}
      <div className="flex-1 max-w-2xl mx-auto bg-white border-x border-gray-200">
        <ProfileHeader />
        {children}
      </div>

      {/* Discovery Sidebar */}
      <DiscoverySidebar />
    </div>
  );
};

export default ProfileLayout;
