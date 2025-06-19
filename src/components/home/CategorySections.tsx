
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { App } from '@/hooks/useApps';
import AppCard from './AppCard';

interface CategorySectionsProps {
  apps: App[];
  isLoading: boolean;
}

const CategorySections: React.FC<CategorySectionsProps> = ({ apps, isLoading }) => {
  const categories = [
    { name: 'Portfolio', description: 'Showcase your work and skills' },
    { name: 'Productivity', description: 'Tools to boost your efficiency' },
    { name: 'Game', description: 'Fun and interactive experiences' },
    { name: 'AI & ML', description: 'Artificial intelligence applications' },
    { name: 'Tools', description: 'Utilities and helpful resources' },
    { name: 'Communication', description: 'Connect and collaborate' }
  ];

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {categories.slice(0, 3).map((category) => (
          <CategorySectionSkeleton key={category.name} category={category} />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {categories.map((category) => {
        const categoryApps = apps
          .filter(app => app.category === category.name)
          .slice(0, 4);

        if (categoryApps.length === 0) return null;

        return (
          <CategorySection
            key={category.name}
            category={category}
            apps={categoryApps}
          />
        );
      })}
    </div>
  );
};

interface CategorySectionProps {
  category: { name: string; description: string };
  apps: App[];
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, apps }) => {
  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {category.name}
          </h2>
          <p className="text-gray-600 text-lg">
            {category.description}
          </p>
        </div>
        <Button asChild variant="ghost" className="group">
          <Link to={`/category/${category.name.toLowerCase()}`}>
            View All
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {apps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>
    </section>
  );
};

const CategorySectionSkeleton: React.FC<{ category: { name: string; description: string } }> = ({ category }) => {
  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {category.name}
          </h2>
          <p className="text-gray-600 text-lg">
            {category.description}
          </p>
        </div>
        <div className="w-20 h-10 bg-gray-200 rounded animate-pulse" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-80 bg-gray-200 rounded-lg animate-pulse" />
        ))}
      </div>
    </section>
  );
};

export default CategorySections;
