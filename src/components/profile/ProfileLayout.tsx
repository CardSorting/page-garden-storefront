
import React from 'react';
import ProfileSidebar from './sidebar/ProfileSidebar';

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
      <div className="w-80 p-6 space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">What's happening</h3>
          </div>
          <div className="p-4 text-sm text-gray-600">
            Discover trending apps and connect with developers
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileLayout;
