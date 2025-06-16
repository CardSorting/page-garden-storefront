
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApps } from '@/hooks/useApps';
import { useReviews } from '@/hooks/useReviews';
import { AppHero } from '@/components/app-listing/AppHero';
import { AppStats } from '@/components/app-listing/AppStats';
import { AppInfoCard } from '@/components/app-listing/AppInfoCard';
import { TechnologiesCard } from '@/components/app-listing/TechnologiesCard';
import { DeveloperCard } from '@/components/app-listing/DeveloperCard';
import { DataSafetyCard } from '@/components/app-listing/DataSafetyCard';
import { AppActions } from '@/components/app-listing/AppActions';
import { ReviewForm } from '@/components/app-listing/ReviewForm';
import { ReviewsList } from '@/components/app-listing/ReviewsList';
import { ReviewsSummary } from '@/components/app-listing/ReviewsSummary';
import { findAppBySlug, generateSlug } from '@/utils/slugUtils';

const AppListing = () => {
  const { slug } = useParams<{ slug: string }>();
  const { apps, isLoading, trackView } = useApps();
  const [showReviewForm, setShowReviewForm] = useState(false);

  const app = slug ? findAppBySlug(apps, slug) : null;
  
  const { 
    reviews, 
    userReview, 
    isLoading: reviewsLoading,
    averageRating,
    totalReviews,
    createReview, 
    deleteReview,
    isSubmitting
  } = useReviews(app?.id || '');

  // Track view when app is loaded
  useEffect(() => {
    if (app) {
      trackView(app.id);
    }
  }, [app, trackView]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
        <div className="animate-pulse">
          <div className="h-20 bg-gray-200 mb-6"></div>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div className="h-40 bg-gray-200 rounded-3xl mb-6"></div>
                <div className="h-8 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 bg-gray-200 rounded mb-6"></div>
              </div>
              <div className="space-y-6">
                <div className="h-32 bg-gray-200 rounded-2xl"></div>
                <div className="h-24 bg-gray-200 rounded-2xl"></div>
                <div className="h-20 bg-gray-200 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg">
            <ExternalLink className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">App Not Found</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">The app you're looking for doesn't exist or has been removed from the store.</p>
          <Button asChild size="lg" className="px-8 py-3 rounded-full shadow-lg">
            <Link to="/">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Store
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const appSlug = generateSlug(app.name);

  const handleReviewSubmit = (reviewData: { rating: number; title: string; content: string }) => {
    createReview(reviewData);
    setShowReviewForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Enhanced Header */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100/80 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 transition-colors">
            <Link to="/">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <AppActions appId={app.id} appName={app.name} compact />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 py-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* App Hero Section */}
              <AppHero app={app} />
              
              {/* App Stats */}
              <AppStats app={app} />

              {/* App Actions */}
              <div className="flex justify-center">
                <AppActions appId={app.id} appName={app.name} />
              </div>

              {/* About Section */}
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-10">
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">About this app</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">{app.description}</p>
                </CardContent>
              </Card>

              {/* Reviews Section */}
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-bold text-gray-900">Reviews</h3>
                  {!userReview && (
                    <Button
                      onClick={() => setShowReviewForm(!showReviewForm)}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Write a Review
                    </Button>
                  )}
                </div>

                {showReviewForm && (
                  <ReviewForm
                    onSubmit={handleReviewSubmit}
                    isSubmitting={isSubmitting}
                    existingReview={userReview}
                  />
                )}

                {!reviewsLoading && (
                  <ReviewsList
                    reviews={reviews}
                    userReview={userReview}
                    onDeleteReview={deleteReview}
                    isDeleting={isSubmitting}
                  />
                )}
              </div>
            </div>

            {/* Right Column - Enhanced Sidebar */}
            <div className="space-y-8">
              <div className="sticky top-32 space-y-6">
                <AppInfoCard app={app} />
                <ReviewsSummary 
                  averageRating={averageRating}
                  totalReviews={totalReviews}
                  reviews={reviews}
                />
                <TechnologiesCard app={app} />
                <DeveloperCard app={app} />
                <DataSafetyCard />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* App Hero Section */}
          <div className="py-6">
            <AppHero app={app} isMobile />
            <AppStats app={app} isMobile />

            {/* App Actions Mobile */}
            <div className="flex justify-center mb-6">
              <AppActions appId={app.id} appName={app.name} />
            </div>

            {/* Launch App Button */}
            <Button 
              onClick={() => window.location.href = `/app-iframe/${appSlug}`}
              size="lg" 
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 rounded-full text-base font-semibold shadow-lg mb-6"
            >
              <Play className="w-5 h-5 mr-2" />
              Launch App
            </Button>
          </div>

          {/* About Section */}
          <div className="mb-6">
            <AppInfoCard app={app} showDescription />
          </div>

          {/* Reviews Summary */}
          <div className="mb-6">
            <ReviewsSummary 
              averageRating={averageRating}
              totalReviews={totalReviews}
              reviews={reviews}
            />
          </div>

          {/* Reviews Section */}
          <div className="mb-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">Reviews</h3>
              {!userReview && (
                <Button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Write Review
                </Button>
              )}
            </div>

            {showReviewForm && (
              <ReviewForm
                onSubmit={handleReviewSubmit}
                isSubmitting={isSubmitting}
                existingReview={userReview}
              />
            )}

            {!reviewsLoading && (
              <ReviewsList
                reviews={reviews}
                userReview={userReview}
                onDeleteReview={deleteReview}
                isDeleting={isSubmitting}
              />
            )}
          </div>

          {/* Technologies Section */}
          <div className="mb-6">
            <TechnologiesCard app={app} />
          </div>

          {/* Developer Section */}
          <div className="mb-6">
            <DeveloperCard app={app} />
          </div>

          {/* Data Safety Section */}
          <DataSafetyCard />
        </div>
      </div>
    </div>
  );
};

export default AppListing;
