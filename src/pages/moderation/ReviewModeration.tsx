import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, ArrowLeft, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdminRoles } from '@/hooks/useAdminRoles';
import { useModerationData } from '@/hooks/useModerationData';
import { useReviewModeration } from '@/hooks/useReviewModeration';
import ReviewModerationTab from '@/components/admin/moderation/ReviewModerationTab';

const ReviewModeration = () => {
  const { isAdmin } = useAdminRoles();
  const { reviews, isLoading } = useModerationData();
  const { approveReview, rejectReview, deleteReview, isUpdating } = useReviewModeration();

  const flaggedReviews = reviews.filter(r => r.is_flagged);
  const pendingReviews = reviews.filter(r => r.status === 'pending');

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8 text-red-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Access Denied</h2>
              <p className="text-gray-600">You don't have permission to access review moderation.</p>
            </div>
            <Button asChild className="w-full">
              <Link to="/">Return Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Button asChild variant="ghost" size="sm">
                <Link to="/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Review Moderation</h1>
                <p className="text-sm text-gray-500 hidden sm:block">Review and moderate user reviews</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-600">
                {flaggedReviews.length} flagged, {pendingReviews.length} pending
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ReviewModerationTab
          reviews={reviews}
          onApprove={approveReview}
          onReject={rejectReview}
          onDelete={deleteReview}
          isUpdating={isUpdating}
        />
      </div>
    </div>
  );
};

export default ReviewModeration;