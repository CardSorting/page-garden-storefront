
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { User, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BadgesTab from '@/components/profile/BadgesTab';

const Badges = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <User className="w-16 h-16 text-blue-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sign In Required</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">Please sign in to view your badges and analytics.</p>
          <Button asChild size="lg" className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg">
            <Link to="/auth">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Sign In
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Back Button - Fixed Position */}
      <div className="fixed top-4 left-4 z-50">
        <Link 
          to="/profile" 
          className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm text-gray-600 hover:text-gray-900 px-3 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </Link>
      </div>
      
      <BadgesTab userId={user.id} />
    </div>
  );
};

export default Badges;
