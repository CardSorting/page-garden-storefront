
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FolderOpen, 
  Briefcase, 
  Wrench, 
  Gamepad2, 
  GraduationCap,
  Bot,
  Brain,
  Settings,
  MessageCircle,
  Music,
  Palette
} from 'lucide-react';

const CategoriesMegaMenu = () => {
  const categories = [
    {
      name: 'Utility',
      path: '/category/utility',
      icon: Wrench,
      description: 'Handy utilities and helper applications'
    },
    {
      name: 'Education',
      path: '/category/education',
      icon: GraduationCap,
      description: 'Learning tools and educational resources'
    },
    {
      name: 'Bots & More',
      path: '/category/bots-and-more',
      icon: Bot,
      description: 'AI bots, automation tools, and experimental projects'
    },
    {
      name: 'Tools',
      path: '/category/tools',
      icon: Settings,
      description: 'Essential development and utility tools'
    },
    {
      name: 'Communication',
      path: '/category/communication',
      icon: MessageCircle,
      description: 'Chat, messaging, and collaboration platforms'
    },
    {
      name: 'Entertainment',
      path: '/category/entertainment',
      icon: Music,
      description: 'Media, streaming, and entertainment applications'
    },
    {
      name: 'Art & Design',
      path: '/category/art-and-design',
      icon: Palette,
      description: 'Creative tools for artists and designers'
    }
  ];

  return (
    <div className="w-[600px] p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Browse Categories</h3>
        <p className="text-sm text-gray-600">Discover apps organized by their purpose and functionality</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <Link
              key={category.name}
              to={category.path}
              className="group flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <IconComponent className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h4>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {category.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <Link
          to="/categories"
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
        >
          View all categories →
        </Link>
      </div>
    </div>
  );
};

export default CategoriesMegaMenu;
