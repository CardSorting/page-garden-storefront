
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Egg, Github } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "@/hooks/use-toast";

const Auth = () => {
  const { signInWithGitHub, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleGitHubSignIn = async () => {
    try {
      const { error } = await signInWithGitHub();
      
      if (error) {
        toast({
          title: "Sign In Failed",
          description: error.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl border-0">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Egg className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
            EggPlays
          </CardTitle>
          <CardDescription className="text-gray-600">
            Discover and showcase amazing indie web apps and games. Join the #BuildInPublic community!
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Button 
            onClick={handleGitHubSignIn} 
            className="w-full bg-gray-900 hover:bg-gray-800 text-white shadow-lg"
            size="lg"
          >
            <Github className="w-5 h-5 mr-2" />
            Continue with GitHub
          </Button>
          
          <p className="text-xs text-gray-500 text-center">
            By signing in, you agree to our terms of service and privacy policy.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
