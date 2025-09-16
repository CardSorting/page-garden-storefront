'use client'

import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, ExternalLink, Play, Download, Share2, Heart, Bookmark } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useApps } from '@/hooks/useApps'
import { useReviews } from '@/hooks/useReviews'
import { AppHero } from '@/components/app-listing/AppHero'
import { AppStats } from '@/components/app-listing/AppStats'
import { AppInfoCard } from '@/components/app-listing/AppInfoCard'
import { TechnologiesCard } from '@/components/app-listing/TechnologiesCard'
import { DeveloperCard } from '@/components/app-listing/DeveloperCard'
import { DataSafetyCard } from '@/components/app-listing/DataSafetyCard'
import { AppActions } from '@/components/app-listing/AppActions'
import { ReviewForm } from '@/components/app-listing/ReviewForm'
import { ReviewsList } from '@/components/app-listing/ReviewsList'
import { ReviewsSummary } from '@/components/app-listing/ReviewsSummary'
import { AppPreview } from '@/components/app-listing/AppPreview'
import { FlagAppDialog } from '@/components/app-listing/FlagAppDialog'
import { findAppBySlug, generateSlug } from '@/utils/slugUtils'
import { GitHubCard } from '@/components/app-listing/GitHubCard'

export default function AppListingPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params?.slug as string
  const { apps, isLoading, trackView } = useApps()
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [activeSection, setActiveSection] = useState('overview')

  const app = findAppBySlug(apps, slug)

  useEffect(() => {
    if (app) {
      trackView(app.id)
    }
  }, [app, trackView])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-32 bg-gray-200 rounded"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-4">
                <div className="h-32 bg-gray-200 rounded"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">App Not Found</h1>
            <p className="text-gray-600 mb-8">The app you're looking for doesn't exist or has been removed.</p>
            <Button onClick={() => router.push('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* App Hero Section */}
        <AppHero app={app} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Navigation Tabs */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {['overview', 'reviews', 'preview'].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                    activeSection === section
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>

            {/* Content based on active section */}
            {activeSection === 'overview' && (
              <div className="space-y-8">
                <AppInfoCard app={app} />
                <TechnologiesCard app={app} />
                <DataSafetyCard />
              </div>
            )}

            {activeSection === 'reviews' && (
              <div className="space-y-8">
                <ReviewsSummary 
                  averageRating={4.5}
                  totalReviews={app.reviews_count || 0}
                  reviews={[]}
                />
                <ReviewsList 
                  reviews={[]}
                  userReview={null}
                  onDeleteReview={() => {}}
                  isDeleting={false}
                />
                <ReviewForm 
                  onSubmit={(reviewData) => {
                    console.log('Review submitted:', reviewData)
                  }}
                  isSubmitting={false}
                  existingReview={null}
                />
              </div>
            )}

            {activeSection === 'preview' && (
              <AppPreview app={app} />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AppActions 
              appId={app.id}
              appName={app.name}
              compact={false}
            />
            <AppStats app={app} />
            <DeveloperCard app={app} />
            {app.github_url && <GitHubCard app={app} />}
          </div>
        </div>

        {/* Flag App Dialog */}
        <FlagAppDialog 
          appId={app.id}
          appName={app.name}
        />
      </div>
    </div>
  )
}
