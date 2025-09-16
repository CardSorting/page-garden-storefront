'use client'

import React from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useApps } from '@/hooks/useApps'
import Header from '@/components/home/Header'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from "@/hooks/use-toast"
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
} from 'lucide-react'

const categoryIcons: { [key: string]: React.ComponentType<any> } = {
  'Portfolio': Briefcase,
  'Tool': Wrench,
  'Game': Gamepad2,
  'Education': GraduationCap,
  'Dashboard': Grid3X3,
  'AI': Bot,
  'Productivity': Brain,
  'Utility': Settings,
  'Social': MessageCircle,
  'Entertainment': Music,
  'Design': Palette,
  'Other': FolderOpen
}

export default function CategoriesPage() {
  const { user, signOut } = useAuth()
  const { apps } = useApps()

  const handleSignOut = async () => {
    await signOut()
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out."
    })
  }

  // Group apps by category
  const categoryStats = apps.reduce((acc, app) => {
    const category = app.category || 'Other'
    if (!acc[category]) {
      acc[category] = {
        count: 0,
        totalVotes: 0,
        totalViews: 0
      }
    }
    acc[category].count++
    acc[category].totalVotes += app.likeCount || 0
    acc[category].totalViews += app.viewCount || 0
    return acc
  }, {} as { [key: string]: { count: number; totalVotes: number; totalViews: number } })

  // Sort categories by app count
  const sortedCategories = Object.entries(categoryStats).sort(([, a], [, b]) => (b as { count: number; totalVotes: number; totalViews: number }).count - (a as { count: number; totalVotes: number; totalViews: number }).count)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Browse Categories</h1>
          <p className="text-muted-foreground">
            Discover amazing applications organized by category
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedCategories.map(([category, stats]) => {
            const Icon = categoryIcons[category] || FolderOpen
            const typedStats = stats as { count: number; totalVotes: number; totalViews: number }
            const avgRating = typedStats.totalVotes / typedStats.count || 0
            
            return (
              <Link key={category} href={`/category/${category.toLowerCase()}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{category}</CardTitle>
                        <CardDescription>
                          {typedStats.count} app{typedStats.count !== 1 ? 's' : ''}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Total Views</span>
                        <Badge variant="secondary">{typedStats.totalViews.toLocaleString()}</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Total Votes</span>
                        <Badge variant="secondary">{typedStats.totalVotes.toLocaleString()}</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Avg. Rating</span>
                        <Badge variant="outline">
                          {avgRating > 0 ? avgRating.toFixed(1) : 'N/A'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* All Apps Link */}
        <div className="mt-12 text-center">
          <Link href="/">
            <Button variant="outline" size="lg">
              View All Apps
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
