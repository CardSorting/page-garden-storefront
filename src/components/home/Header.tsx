
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Plus, LogOut, User, Grid3X3, Egg } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center">
              <Egg className="text-white font-bold text-sm w-4 h-4" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent hidden sm:block">EggPlays</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              All Apps
            </Link>
            <Link to="/category/portfolio" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Portfolio
            </Link>
            <Link to="/category/productivity" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Productivity
            </Link>
            <Link to="/category/utility" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Utility
            </Link>
            <Link to="/category/game" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Game
            </Link>
            <Link to="/category/education" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Education
            </Link>
            <Link to="/category/ai-and-ml" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              AI & ML
            </Link>
            <Link to="/category/bots-and-more" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Bots & More
            </Link>
            <Link to="/category/tools" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Tools
            </Link>
            <Link to="/category/communication" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Communication
            </Link>
            <Link to="/category/entertainment" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Entertainment
            </Link>
            <Link to="/category/art-and-design" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Art & Design
            </Link>
            <Link to="/profile" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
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

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                All Apps
              </Link>
              <Link 
                to="/category/portfolio" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Portfolio
              </Link>
              <Link 
                to="/category/productivity" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Productivity
              </Link>
              <Link 
                to="/category/utility" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Utility
              </Link>
              <Link 
                to="/category/game" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Game
              </Link>
              <Link 
                to="/category/education" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Education
              </Link>
              <Link 
                to="/category/ai-and-ml" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                AI & ML
              </Link>
              <Link 
                to="/category/bots-and-more" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Bots & More
              </Link>
              <Link 
                to="/category/tools" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Tools
              </Link>
              <Link 
                to="/category/communication" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Communication
              </Link>
              <Link 
                to="/category/entertainment" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Entertainment
              </Link>
              <Link 
                to="/category/art-and-design" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Art & Design
              </Link>
              <Link 
                to="/profile" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                My Profile
              </Link>
              {user ? (
                <>
                  <Link to="/submit-app" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="default" size="sm" className="w-full justify-start">
                      <Plus className="w-4 h-4 mr-2" />
                      Submit App
                    </Button>
                  </Link>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full justify-start">
                      <User className="w-4 h-4 mr-2" />
                      Profile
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
                </>
              ) : (
                <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="default" size="sm" className="w-full">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
