
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, Star, Upload } from 'lucide-react';
import { useApps } from '@/hooks/useApps';
import { useAdminActions } from '@/hooks/useAdminActions';
import ModerationFilters from './moderation/ModerationFilters';
import CommentModerationTab from './moderation/CommentModerationTab';
import ReviewModerationTab from './moderation/ReviewModerationTab';
import AppSubmissionTab from './moderation/AppSubmissionTab';

interface ModeratedContentTabsProps {
  onContentAction: (type: string, id: string, action: string) => void;
}

const ModeratedContentTabs = ({ onContentAction }: ModeratedContentTabsProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const { apps } = useApps();
  const { featureApp, hideApp, deleteComment } = useAdminActions();

  // Mock data for demonstration
  const pendingComments = [
    {
      id: '1',
      content: 'This app is amazing! Really helped me with my workflow.',
      author: 'John Doe',
      app: 'Task Manager Pro',
      flagCount: 0,
      status: 'approved',
      createdAt: new Date('2024-01-15'),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: '2',
      content: 'Not sure about this one, seems buggy to me.',
      author: 'Jane Smith',
      app: 'Weather App',
      flagCount: 2,
      status: 'flagged',
      createdAt: new Date('2024-01-14'),
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b993?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const pendingReviews = [
    {
      id: '1',
      title: 'Excellent productivity tool',
      content: 'This app has revolutionized how I manage my daily tasks.',
      rating: 5,
      author: 'Mike Johnson',
      app: 'Task Manager Pro',
      flagCount: 0,
      status: 'approved',
      createdAt: new Date('2024-01-15'),
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const handleQuickAction = (type: 'approve' | 'reject' | 'delete', itemId: string, contentType: 'comment' | 'review' | 'app') => {
    onContentAction(contentType, itemId, type);
    
    if (contentType === 'comment' && type === 'delete') {
      deleteComment({ commentId: itemId });
    }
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

      <Tabs defaultValue="comments" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comments" className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Comments
          </TabsTrigger>
          <TabsTrigger value="reviews" className="flex items-center gap-2">
            <Star className="w-4 h-4" />
            Reviews
          </TabsTrigger>
          <TabsTrigger value="apps" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            App Submissions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="comments" className="space-y-4">
          <CommentModerationTab 
            comments={pendingComments}
            onAction={(action, itemId) => handleQuickAction(action, itemId, 'comment')}
          />
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          <ReviewModerationTab 
            reviews={pendingReviews}
            onAction={(action, itemId) => handleQuickAction(action, itemId, 'review')}
          />
        </TabsContent>

        <TabsContent value="apps" className="space-y-4">
          <AppSubmissionTab 
            apps={apps}
            onFeatureApp={(appId, featured) => featureApp({ appId, featured })}
            onHideApp={(appId, hidden) => hideApp({ appId, hidden })}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ModeratedContentTabs;
