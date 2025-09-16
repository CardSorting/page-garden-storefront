
import React from 'react';
import ProfileSidebar from './sidebar/ProfileSidebar';
import DiscoverySidebar from './sidebar/DiscoverySidebar';
import MobileBottomNav from './MobileBottomNav';

interface ProfileLayoutProps {
  children: React.ReactNode;
  hideRightSidebar?: boolean;
}

const ProfileLayout = ({ children, hideRightSidebar = false }: ProfileLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar Navigation - Hidden on mobile */}
      <div className="hidden lg:block">
        <ProfileSidebar />
      </div>

      {/* Main Content - Full width on mobile, constrained on desktop */}
      <div className={`flex-1 w-full bg-white lg:border-x border-gray-200 pb-16 lg:pb-0 ${
        hideRightSidebar ? '' : 'lg:max-w-2xl lg:mx-auto'
      }`}>
        {children}
      </div>

      {/* Right Discovery Sidebar - Hidden on mobile and when hideRightSidebar is true */}
      {!hideRightSidebar && (
        <div className="hidden xl:block">
          <DiscoverySidebar />
        </div>
      )}

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <MobileBottomNav />
    </div>
  );
};

export default ProfileLayout;
