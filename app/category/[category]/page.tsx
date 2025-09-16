'use client'

import React, { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, SlidersHorizontal, Grid3X3, List, Menu } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useApps } from '@/hooks/useApps'
import Header from '@/components/home/Header'
import AppsGrid from '@/components/home/AppsGrid'
import CategorySidebar from '@/components/category/CategorySidebar'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from "@/hooks/use-toast"

export default function CategoryPage() {
  const params = useParams()
  const category = params?.category as string
  const { user, signOut } = useAuth()
  const { apps, isLoading } = useApps()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out."
    })
  }

  const categoryName = category?.charAt(0).toUpperCase() + category?.slice(1) || ''
  
  const categoryApps = apps.filter(app => 
    app.category.toLowerCase() === category?.toLowerCase()
  )

  // Extract unique technologies from all apps in this category
  const availableTags = useMemo((): string[] => {
    const allTags = categoryApps.flatMap(app => (app.technologies as string[]) || [])
    return [...new Set(allTags)].sort() as string[]
  }, [categoryApps])

  // Filter and sort apps with enhanced search capabilities
  const filteredApps = useMemo(() => {
    let filtered = categoryApps.filter(app => {
      // Enhance search to include technologies
      const technologies = app.technologies as string[] || []
      const matchesSearch = !searchQuery || 
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (technologies.some(tech => 
          tech.toLowerCase().includes(searchQuery.toLowerCase())
        ))

      // Filter by selected tags
      const matchesTags = selectedTags.length === 0 || 
        (selectedTags.every(tag => 
          technologies.includes(tag)
        ))

      return matchesSearch && matchesTags
    })

    // Sort apps
    switch (sortBy) {
      case 'newest':
        return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      case 'oldest':
        return filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      case 'name':
        return filtered.sort((a, b) => a.name.localeCompare(b.name))
      case 'popular':
        return filtered.sort((a, b) => (b.likeCount || 0) - (a.likeCount || 0))
      default:
        return filtered
    }
  }, [categoryApps, searchQuery, selectedTags, sortBy])

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedTags([])
    setSortBy('newest')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header user={user} onSignOut={handleSignOut} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-3xl font-bold text-foreground">
              {categoryName} Apps
            </h1>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex-1 max-w-md">
              <input
                type="text"
                placeholder={`Search ${categoryName.toLowerCase()} apps...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile Sidebar Toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </Button>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name A-Z</option>
                <option value="popular">Most Popular</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex border border-border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <div className={`lg:w-64 ${sidebarOpen ? 'block' : 'hidden lg:block'}`}>
            <CategorySidebar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              selectedTags={selectedTags}
              setSelectedTags={setSelectedTags}
              availableTags={availableTags}
              filteredCount={filteredApps.length}
              totalCount={categoryApps.length}
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              apps={categoryApps}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground">
                  {isLoading ? 'Loading...' : `${filteredApps.length} app${filteredApps.length !== 1 ? 's' : ''} found`}
                </p>
                {(searchQuery || selectedTags.length > 0) && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                )}
              </div>

              {/* Active Filters */}
              {(searchQuery || selectedTags.length > 0) && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {searchQuery && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      Search: "{searchQuery}"
                      <button
                        onClick={() => setSearchQuery('')}
                        className="ml-1 hover:text-destructive"
                      >
                        ×
                      </button>
                    </Badge>
                  )}
                  {selectedTags.map(tag => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      <button
                        onClick={() => handleTagToggle(tag)}
                        className="ml-1 hover:text-destructive"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Apps Grid */}
            <AppsGrid 
              apps={filteredApps as any} 
              isLoading={isLoading}
              filteredApps={filteredApps as any}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
