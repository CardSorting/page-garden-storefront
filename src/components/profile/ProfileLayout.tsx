
import React from 'react';
import ProfileSidebar from './sidebar/ProfileSidebar';
import DiscoverySidebar from './sidebar/DiscoverySidebar';

interface ProfileLayoutProps {
  children: React.ReactNode;
}

const ProfileLayout = ({ children }: ProfileLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar Navigation */}
      <ProfileSidebar />

      {/* Main Content */}
      <div className="flex-1 max-w-2xl mx-auto bg-white border-x border-gray-200">
        {children}
      </div>

      {/* Right Discovery Sidebar */}
      <DiscoverySidebar />
    </div>
  );
};

export default ProfileLayout;
