
import React from 'react';
import { Egg, User, Plus, LogOut, Menu } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';

interface HeaderProps {
  user: any;
  onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onSignOut }) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
              <Egg className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
            </div>
            <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
              <span className="hidden sm:inline">EggPlays</span>
              <span className="sm:hidden">EggPlays</span>
            </h1>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            {!user ? (
              <Button asChild className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-sm px-3 py-2 shadow-lg">
                <Link to="/auth" className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
              </Button>
            ) : (
              <>
                <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Welcome, {user.email}</span>
                </div>
                <Button asChild variant="outline" className="text-sm px-2 sm:px-3 py-2 border-orange-200 hover:bg-orange-50">
                  <Link to="/profile" className="flex items-center space-x-1 sm:space-x-2">
                    <User className="w-4 h-4" />
                    <span className="text-xs sm:text-sm">Profile</span>
                  </Link>
                </Button>
                <Button asChild className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-sm px-2 sm:px-3 py-2 shadow-lg">
                  <Link to="/submit-app" className="flex items-center space-x-1 sm:space-x-2">
                    <Plus className="w-4 h-4" />
                    <span className="text-xs sm:text-sm">Submit</span>
                  </Link>
                </Button>
                <Button variant="outline" onClick={onSignOut} className="text-sm px-2 sm:px-3 py-2 border-gray-200 hover:bg-gray-50">
                  <LogOut className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Sign Out</span>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
