
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApps } from '@/hooks/useApps';
import Header from '@/components/home/Header';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "@/hooks/use-toast";
import { 
  FolderOpen, 
  Briefcase, 
  Wrench, 
  Gamepad2, 
  GraduationCap,
  Grid3X3,
  Bot,
  Brain,
  Settings,
  MessageCircle,
  Music,
  Palette
} from 'lucide-react';

const Categories = () => {
  const { user, signOut } = useAuth();
  const { apps } = useApps();

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out."
    });
  };

  const categoryIcons = {
    'All': Grid3X3,
    'Portfolio': FolderOpen,
    'Productivity': Briefcase,
    'Utility': Wrench,
    'Game': Gamepad2,
    'Education': GraduationCap,
    'AI & ML': Brain,
    'Bots & More': Bot,
    'Tools': Settings,
    'Communication': MessageCircle,
    'Entertainment': Music,
    'Art & Design': Palette
  };

  const categories = ['Portfolio', 'Productivity', 'Utility', 'Game', 'Education', 'AI & ML', 'Bots & More', 'Tools', 'Communication', 'Entertainment', 'Art & Design'];

  const getCategoryCount = (category: string) => {
    return apps.filter(app => app.category === category).length;
  };

  const getCategoryDescription = (category: string) => {
    const descriptions = {
      'Portfolio': 'Showcase personal projects and professional work',
      'Productivity': 'Tools to help you get things done efficiently',
      'Utility': 'Handy utilities and helper applications',
      'Game': 'Fun games and interactive entertainment',
      'Education': 'Learning tools and educational resources',
      'AI & ML': 'Artificial intelligence and machine learning applications',
      'Bots & More': 'AI bots, automation tools, and experimental projects',
      'Tools': 'Essential development and utility tools',
      'Communication': 'Chat, messaging, and collaboration platforms',
      'Entertainment': 'Media, streaming, and entertainment applications',
      'Art & Design': 'Creative tools for artists and designers'
    };
    return descriptions[category as keyof typeof descriptions] || '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover apps organized by their purpose and functionality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(category => {
            const IconComponent = categoryIcons[category as keyof typeof categoryIcons];
            const count = getCategoryCount(category);
            
            return (
              <Link key={category} to={`/category/${category.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md cursor-pointer h-full">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold group-hover:text-blue-600 transition-colors">
                      {category}
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600">
                      {getCategoryDescription(category)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <Badge variant="secondary" className="px-3 py-1">
                      {count} {count === 1 ? 'app' : 'apps'}
                    </Badge>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/" 
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Grid3X3 className="w-5 h-5 mr-2" />
            View All Apps
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Categories;
