import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Play, Download, Share2, Heart, Bookmark } from 'lucide-react';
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
import { AppPreview } from '@/components/app-listing/AppPreview';
import { FlagAppDialog } from '@/components/app-listing/FlagAppDialog';
import { findAppBySlug, generateSlug } from '@/utils/slugUtils';
import { GitHubCard } from '@/components/app-listing/GitHubCard';
import SEO from '@/components/SEO';

const AppListing = () => {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { apps, isLoading, trackView } = useApps();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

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
    if (app?.id) {
      trackView(app.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [app?.id]);

  const handleCategoryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (app) {
      router.push(`/category/${app.category.toLowerCase()}`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        <div className="animate-pulse">
          {/* Modern loading skeleton */}
          <div className="h-16 bg-white border-b border-gray-100"></div>
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex space-x-4">
                  <div className="w-24 h-24 bg-gray-200 rounded-3xl"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-8 bg-gray-200 rounded-xl w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
                    <div className="h-6 bg-gray-200 rounded-lg w-1/4"></div>
                  </div>
                </div>
                <div className="h-96 bg-gray-200 rounded-3xl"></div>
              </div>
              <div className="lg:col-span-4 space-y-4">
                <div className="h-32 bg-gray-200 rounded-2xl"></div>
                <div className="h-24 bg-gray-200 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-32 h-32 bg-gradient-to-br from-orange-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <ExternalLink className="w-16 h-16 text-orange-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">App Not Found</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">The app you're looking for doesn't exist or has been removed.</p>
          <Button asChild size="lg" className="px-8 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg">
            <Link href="/">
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

  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'details', label: 'Details' }
  ];

  // Generate structured data for the app
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": app.name,
    "description": app.description,
    "url": app.demo_url || `${window.location.origin}/app/${appSlug}`,
    "applicationCategory": app.category,
    "operatingSystem": "Web Browser",
    "browserRequirements": "HTML5, JavaScript",
    "image": app.image_url || '/og-image.png',
    "author": {
      "@type": "Person",
      "name": app.owner?.name || "EggPlays Developer",
      "url": `${window.location.origin}/profile/${app.owner?.id}`
    },
    "publisher": {
      "@type": "Organization",
      "name": "EggPlays",
      "url": window.location.origin
    },
    "aggregateRating": totalReviews > 0 ? {
      "@type": "AggregateRating",
      "ratingValue": averageRating,
      "reviewCount": totalReviews,
      "bestRating": 5,
      "worstRating": 1
    } : undefined,
    "review": reviews.slice(0, 5).map(review => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": review.reviewer?.name || "Anonymous"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": review.rating,
        "bestRating": 5,
        "worstRating": 1
      },
      "reviewBody": review.content,
      "datePublished": review.created_at
    })),
    "softwareVersion": "1.0",
    "dateCreated": app.created_at,
    "inLanguage": "en",
    "isAccessibleForFree": true
  };

  // Generate optimized meta description
  const metaDescription = `${app.description.slice(0, 120)}${app.description.length > 120 ? '...' : ''} Play this ${app.category.toLowerCase()} app on EggPlays. ${totalReviews > 0 ? `Rated ${averageRating.toFixed(1)}/5 by ${totalReviews} users.` : 'Join our gaming community!'}`;

  return (
    <>
      <SEO
        title={`${app.name} - ${app.category} App | EggPlays`}
        description={metaDescription}
        keywords={`${app.name}, ${app.category.toLowerCase()}, web app, browser game, ${app.technologies?.join(', ') || 'web development'}, interactive app`}
        url={`/app/${appSlug}`}
        type="article"
        image={app.image_url || '/og-image.png'}
        structuredData={structuredData}
      />
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Modern Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100/50 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 transition-all duration-200">
            <Link href="/">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          
          {/* Mobile app name in header */}
          <div className="md:hidden">
            <h1 className="font-semibold text-gray-900 truncate max-w-[200px]">{app.name}</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <AppActions appId={app.id} appName={app.name} compact />
            <FlagAppDialog appId={app.id} appName={app.name} />
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 lg:py-12">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* App Header Section */}
            <div className="flex items-start space-x-4 lg:space-x-6">
              <div className="relative flex-shrink-0">
                <div className="w-20 h-20 lg:w-32 lg:h-32 rounded-3xl lg:rounded-4xl overflow-hidden shadow-xl bg-gradient-to-br from-orange-500 to-amber-600 ring-1 ring-black/5">
                  {app.image_url ? (
                    <img src={app.image_url} alt={app.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white">
                      <ExternalLink className="w-8 h-8 lg:w-12 lg:h-12" />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-2 lg:mb-3 leading-tight">{app.name}</h1>
                <div className="flex items-center space-x-3 mb-3 lg:mb-4">
                  <span className="text-orange-600 font-medium text-sm lg:text-base">{app.owner?.name}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span 
                    className="text-gray-500 text-sm lg:text-base cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={handleCategoryClick}
                  >
                    {app.category}
                  </span>
                </div>
                
                {/* Primary Action Button */}
                <Button 
                  onClick={() => router.push(`/app/${appSlug}`)}
                  size="lg" 
                  className="w-full lg:w-auto px-8 py-3 bg-gradient-to-r from-orange-600 to-amber-700 hover:from-orange-700 hover:to-amber-800 rounded-2xl text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Launch App
                </Button>
              </div>
            </div>

            {/* App Stats */}
            <AppStats app={app} />

            {/* Navigation Tabs */}
            <div className="flex space-x-1 bg-gray-100 rounded-2xl p-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex-1 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 ${
                    activeSection === section.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>

            {/* Dynamic Content Based on Active Section */}
            {activeSection === 'overview' && (
              <div className="space-y-8">
                {/* App Preview */}
                <Card className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-0">
                    <AppPreview app={app} />
                  </CardContent>
                </Card>

                {/* About Section */}
                <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-6 lg:p-8">
                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">About this app</h3>
                    <p className="text-gray-700 leading-relaxed text-base lg:text-lg">{app.description}</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-gray-900">Reviews & Ratings</h3>
                  {!userReview && (
                    <Button
                      onClick={() => setShowReviewForm(!showReviewForm)}
                      className="bg-orange-600 hover:bg-orange-700 rounded-xl"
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
            )}

            {activeSection === 'details' && (
              <div className="space-y-6">
                <GitHubCard app={app} />
                <TechnologiesCard app={app} />
                <DeveloperCard app={app} />
                <DataSafetyCard />
                
                {/* Moderation Section */}
                <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-6 lg:p-8">
                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Report Issues</h3>
                    <p className="text-gray-600 mb-4">
                      If you notice any issues with this app, you can report it to our moderation team.
                    </p>
                    <FlagAppDialog appId={app.id} appName={app.name} />
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <ReviewsSummary 
                averageRating={averageRating}
                totalReviews={totalReviews}
                reviews={reviews}
              />
              <AppInfoCard app={app} />
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default AppListing;
