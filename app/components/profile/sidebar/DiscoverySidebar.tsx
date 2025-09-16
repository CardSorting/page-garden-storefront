
import React from 'react';
import TrendingApps from './TrendingApps';
import PopularCategories from './PopularCategories';
import FeaturedDevelopers from './FeaturedDevelopers';
import CommunityStats from './CommunityStats';

const DiscoverySidebar = () => {
  return (
    <div className="w-80 p-6 space-y-6">
      <TrendingApps />
      <PopularCategories />
      <FeaturedDevelopers />
      <CommunityStats />
    </div>
  );
};

export default DiscoverySidebar;
