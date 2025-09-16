'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Github } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from "@/hooks/use-toast"

export default function AuthPage() {
  const { signInWithGitHub, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push('/')
    }
  }, [user, router])

  const handleGitHubSignIn = async () => {
    try {
      const { error } = await signInWithGitHub()
      
      if (error) {
        toast({
          title: "Sign In Failed",
          description: error.message,
          variant: "destructive"
        })
      } else {
        toast({
          title: "Welcome to DreamBeesApps!",
          description: "You've been successfully signed in.",
        })
      }
    } catch (error) {
      toast({
        title: "Sign In Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Zap className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Welcome to DreamBeesApps</CardTitle>
          <CardDescription>
            Sign in to discover amazing applications, submit your own creations, and join our community of developers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={handleGitHubSignIn}
            className="w-full"
            size="lg"
          >
            <Github className="h-5 w-5 mr-2" />
            Continue with GitHub
          </Button>
          
          <div className="text-center text-sm text-muted-foreground">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
