'use client'

import React, { useState } from 'react'
import { useApps } from '@/hooks/useApps'
import { useAuth } from '@/contexts/AuthContext'
import Header from '@/components/home/Header'
import TrendingHeader from '@/components/trending/TrendingHeader'
import TrendingFilters from '@/components/trending/TrendingFilters'
import LeaderboardList from '@/components/trending/LeaderboardList'
import TrendingStats from '@/components/trending/TrendingStats'
import MobileFiltersSheet from '@/components/trending/MobileFiltersSheet'
import { supabase } from '@/integrations/supabase/client'
import { Button } from '@/components/ui/button'
import { Filter, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

export type TimeFilter = 'today' | 'week' | 'month' | 'all'
export type SortFilter = 'trending' | 'likes' | 'views' | 'recent'

export default function TrendingPage() {
  const { user, signOut } = useAuth()
  const { apps, isLoading } = useApps()
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('today')
  const [sortFilter, setSortFilter] = useState<SortFilter>('trending')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    signOut()
  }

  // Filter apps based on current filters
  const filteredApps = apps.filter(app => {
    const matchesCategory = selectedCategory === 'all' || app.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesSearch = !searchQuery || 
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesCategory && matchesSearch
  })

  // Sort apps based on selected filter
  const sortedApps = [...filteredApps].sort((a, b) => {
    switch (sortFilter) {
      case 'likes':
        return (b.votes_count || 0) - (a.votes_count || 0)
      case 'views':
        return (b.views_count || 0) - (a.views_count || 0)
      case 'recent':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      case 'trending':
      default:
        // Calculate trending score (combination of likes, views, and recency)
        const aScore = (a.votes_count || 0) * 2 + (a.views_count || 0) + 
          Math.max(0, 30 - Math.floor((Date.now() - new Date(a.created_at).getTime()) / (1000 * 60 * 60 * 24)))
        const bScore = (b.votes_count || 0) * 2 + (b.views_count || 0) + 
          Math.max(0, 30 - Math.floor((Date.now() - new Date(b.created_at).getTime()) / (1000 * 60 * 60 * 24)))
        return bScore - aScore
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      <div className="container mx-auto px-4 py-8">
        <TrendingHeader />
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Search and Mobile Filters */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search trending apps..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:block mb-8">
              <TrendingFilters
                timeFilter={timeFilter}
                sortFilter={sortFilter}
                selectedCategory={selectedCategory}
                onTimeFilterChange={setTimeFilter}
                onSortFilterChange={setSortFilter}
                onCategoryChange={setSelectedCategory}
              />
            </div>

            {/* Leaderboard */}
            <LeaderboardList 
              apps={sortedApps} 
              isLoading={isLoading}
              timeFilter={timeFilter}
              sortFilter={sortFilter}
            />
          </div>

          {/* Sidebar Stats */}
          <div className="lg:w-80">
            <TrendingStats apps={apps} timeFilter={timeFilter} />
          </div>
        </div>
      </div>

      {/* Mobile Filters Sheet */}
      <MobileFiltersSheet
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        timeFilter={timeFilter}
        sortFilter={sortFilter}
        selectedCategory={selectedCategory}
        onTimeFilterChange={setTimeFilter}
        onSortFilterChange={setSortFilter}
        onCategoryChange={setSelectedCategory}
      />
    </div>
  )
}
