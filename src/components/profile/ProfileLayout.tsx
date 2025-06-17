
import React from 'react';
import ProfileSidebar from './sidebar/ProfileSidebar';
import DiscoverySidebar from './sidebar/DiscoverySidebar';
import MobileBottomNav from './MobileBottomNav';

interface ProfileLayoutProps {
  children: React.ReactNode;
}

const ProfileLayout = ({ children }: ProfileLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar Navigation - Hidden on mobile */}
      <div className="hidden lg:block">
        <ProfileSidebar />
      </div>

      {/* Main Content - Full width on mobile, constrained on desktop */}
      <div className="flex-1 w-full lg:max-w-2xl lg:mx-auto bg-white lg:border-x border-gray-200 pb-16 lg:pb-0">
        {children}
      </div>

      {/* Right Discovery Sidebar - Hidden on mobile */}
      <div className="hidden xl:block">
        <DiscoverySidebar />
      </div>

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <MobileBottomNav />
    </div>
  );
};

export default ProfileLayout;
