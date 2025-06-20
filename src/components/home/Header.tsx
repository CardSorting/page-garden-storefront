import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Plus, LogOut, User, Grid3X3, Egg, ChevronDown, TrendingUp } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import CategoriesMegaMenu from './CategoriesMegaMenu';

interface HeaderProps {
  user: any;
  onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onSignOut }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Primary categories to show directly in header
  const primaryCategories = [
    { name: 'Tools', path: '/category/tools' },
    { name: 'Communication', path: '/category/communication' },
    { name: 'Game', path: '/category/game' }
  ];

  // Mobile-focused navigation items
  const mobileNavItems = [
    { name: 'Browse All Apps', path: '/', icon: Grid3X3 },
    { name: 'Trending', path: '/trending', icon: TrendingUp },
    { name: 'Categories', path: '/categories', icon: Menu },
    { name: 'My Profile', path: user ? '/profile' : '/auth', icon: User },
  ];

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center">
              <Egg className="text-white font-bold text-sm w-4 h-4" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">EggPlays</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {/* Primary Categories */}
            {primaryCategories.map(category => (
              <Link 
                key={category.name}
                to={category.path} 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {category.name}
              </Link>
            ))}

            {/* Trending Link */}
            <Link 
              to="/trending" 
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Trending
            </Link>

            {/* Categories Mega Menu */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                    More Categories
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <CategoriesMegaMenu />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link to={user ? "/profile" : "/auth"} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              My Profile
            </Link>
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Button asChild variant="default" size="sm">
                  <Link to="/submit-app">
                    <Plus className="w-4 h-4 mr-2" />
                    Submit App
                  </Link>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar_url} alt={user.full_name || user.email} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-xs">
                          {getInitials(user.full_name || user.email || 'U')}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="flex items-center">
                        <User className="mr-2 h-4 w-4" />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onSignOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button asChild variant="default" size="sm">
                <Link to="/auth">Sign In</Link>
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu - Simplified and focused */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t bg-white">
            <div className="flex flex-col space-y-1">
              {/* Main navigation items */}
              {mobileNavItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link 
                    key={item.name}
                    to={item.path} 
                    className="flex items-center space-x-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              
              {/* Divider */}
              <div className="border-t border-gray-200 my-2"></div>
              
              {/* Quick category access */}
              <div className="px-3 py-2">
                <p className="text-sm font-semibold text-gray-500 mb-2">Popular Categories</p>
                <div className="grid grid-cols-2 gap-2">
                  {primaryCategories.map(category => (
                    <Link 
                      key={category.name}
                      to={category.path} 
                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors py-1"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-2"></div>
              
              {/* Auth section */}
              {user ? (
                <div className="px-3 space-y-2">
                  <Link to="/submit-app" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="default" size="sm" className="w-full justify-start">
                      <Plus className="w-4 h-4 mr-2" />
                      Submit App
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-start" 
                    onClick={() => {
                      onSignOut();
                      setMobileMenuOpen(false);
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="px-3">
                  <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="default" size="sm" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
