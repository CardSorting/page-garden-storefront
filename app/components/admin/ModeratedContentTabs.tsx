
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, Star, Upload, Flag } from 'lucide-react';
import { useApps } from '@/hooks/useApps';
import { useAdminActions } from '@/hooks/useAdminActions';
import { useModerationData } from '@/hooks/useModerationData';
import { useReviewModeration } from '@/hooks/useReviewModeration';
import { useAppModeration } from '@/hooks/useAppModeration';
import { useRouter } from 'next/navigation';
import ModerationFilters from './moderation/ModerationFilters';
import CommentModerationTab from './moderation/CommentModerationTab';
import ReviewModerationTab from './moderation/ReviewModerationTab';
import AppSubmissionTab from './moderation/AppSubmissionTab';
import FlaggedAppsTab from './moderation/FlaggedAppsTab';

interface ModeratedContentTabsProps {
  onContentAction: (type: string, id: string, action: string) => void;
}

const ModeratedContentTabs = ({ onContentAction }: ModeratedContentTabsProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const router = useRouter();

  // Include hidden apps for admin moderation view
  const { apps } = useApps(true);
  const { deleteComment } = useAdminActions();
  const { comments, reviews, flaggedApps, isLoading } = useModerationData();
  const { approveReview, rejectReview, deleteReview } = useReviewModeration();
  const { featureApp, hideApp, isUpdatingApp } = useAppModeration();

  // Filter comments based on search and status
  const filteredComments = comments.filter(comment => {
    const matchesSearch = searchTerm === '' || 
      comment.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.author_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.app_name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'flagged' && comment.is_flagged) ||
      (statusFilter === 'approved' && comment.status === 'approved') ||
      (statusFilter === 'pending' && !comment.is_flagged && comment.status !== 'approved');
    
    return matchesSearch && matchesStatus;
  });

  // Filter reviews based on search and status
  const filteredReviews = reviews.filter(review => {
    const matchesSearch = searchTerm === '' || 
      review.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.author_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.app_name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'flagged' && review.is_flagged) ||
      (statusFilter === 'approved' && review.status === 'approved') ||
      (statusFilter === 'rejected' && review.status === 'rejected') ||
      (statusFilter === 'pending' && review.status === 'pending');
    
    return matchesSearch && matchesStatus;
  });

  // Filter flagged apps based on search
  const filteredFlaggedApps = flaggedApps.filter(app => {
    const matchesSearch = searchTerm === '' || 
      app.app_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.flagger_name.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const handleCommentAction = (action: 'approve' | 'reject' | 'delete', itemId: string) => {
    onContentAction('comment', itemId, action);
    
    if (action === 'delete') {
      deleteComment({ commentId: itemId });
    }
    // Note: Comment approve/reject functionality can be added to useCommentModeration hook if needed
  };

  const handleReviewAction = (action: 'approve' | 'reject' | 'delete', itemId: string) => {
    onContentAction('review', itemId, action);
    
    switch (action) {
      case 'approve':
        approveReview({ reviewId: itemId });
        break;
      case 'reject':
        rejectReview({ reviewId: itemId });
        break;
      case 'delete':
        deleteReview({ reviewId: itemId });
        break;
    }
  };

  const handleFeatureApp = (appId: string, featured: boolean) => {
    onContentAction('app', appId, featured ? 'feature' : 'unfeature');
    featureApp({ appId, featured });
  };

  const handleHideApp = (appId: string, hidden: boolean) => {
    onContentAction('app', appId, hidden ? 'hide' : 'unhide');
    hideApp({ appId, hidden });
  };

  const handleFlaggedAppAction = (action: 'dismiss' | 'investigate', flagId: string) => {
    onContentAction('flagged_app', flagId, action);
    
    if (action === 'investigate') {
      // The navigate logic is now handled in FlaggedAppsTab component
      return;
    }
    // TODO: Implement actual flag dismissal logic
  };

  return (
    <div className="space-y-6">
      <ModerationFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <Tabs defaultValue="flagged-apps" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="flagged-apps" className="flex items-center gap-2">
            <Flag className="w-4 h-4" />
            Flagged Apps ({filteredFlaggedApps.length})
          </TabsTrigger>
          <TabsTrigger value="comments" className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Comments ({filteredComments.length})
          </TabsTrigger>
          <TabsTrigger value="reviews" className="flex items-center gap-2">
            <Star className="w-4 h-4" />
            Reviews ({filteredReviews.length})
          </TabsTrigger>
          <TabsTrigger value="apps" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            App Submissions ({apps.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flagged-apps" className="space-y-4">
          <FlaggedAppsTab 
            flaggedApps={filteredFlaggedApps}
            onAction={handleFlaggedAppAction}
            isLoading={isLoading}
          />
        </TabsContent>

        <TabsContent value="comments" className="space-y-4">
          <CommentModerationTab 
            comments={filteredComments}
            onAction={handleCommentAction}
            isLoading={isLoading}
          />
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          <ReviewModerationTab 
            reviews={filteredReviews}
            onAction={handleReviewAction}
            isLoading={isLoading}
          />
        </TabsContent>

        <TabsContent value="apps" className="space-y-4">
          <AppSubmissionTab 
            apps={apps}
            onFeatureApp={handleFeatureApp}
            onHideApp={handleHideApp}
            onApproveApp={handleFeatureApp}
            isUpdating={isUpdatingApp}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ModeratedContentTabs;
