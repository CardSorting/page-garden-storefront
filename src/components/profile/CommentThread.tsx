
import React, { useState } from 'react';
import { MessageCircle, X, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useComments } from '@/hooks/useComments';
import { useAuth } from '@/contexts/AuthContext';
import { formatDate } from '@/utils/formatUtils';

interface CommentThreadProps {
  appId: string;
  initialCommentsCount?: number;
  className?: string;
}

export const CommentThread: React.FC<CommentThreadProps> = ({ 
  appId, 
  initialCommentsCount = 0,
  className = ""
}) => {
  const { user } = useAuth();
  const { comments, createComment, deleteComment, isSubmitting, isLoading } = useComments(appId);
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    createComment({ content: content.trim() });
    setContent('');
    setShowCommentForm(false);
  };

  const handleDelete = (commentId: string) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      deleteComment(commentId);
    }
  };

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded && comments.length === 0 && user) {
      setShowCommentForm(true);
    }
  };

  const handleCommentClick = () => {
    if (!user) return;
    
    if (!isExpanded) {
      setIsExpanded(true);
    }
    setShowCommentForm(true);
  };

  const commentsCount = comments.length || initialCommentsCount;

  return (
    <div className={`border-t border-gray-100 bg-gray-50/50 ${className}`}>
      <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
        {/* Comments Header - Always Visible */}
        <div className="p-4 pb-2">
          <CollapsibleTrigger asChild>
            <Button 
              variant="ghost" 
              className="w-full justify-between p-0 h-auto hover:bg-transparent"
              onClick={handleToggleExpand}
            >
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">
                  {commentsCount === 0 ? 'No comments' : 
                   commentsCount === 1 ? '1 comment' : 
                   `${commentsCount} comments`}
                </span>
              </div>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </Button>
          </CollapsibleTrigger>

          {/* Quick comment button when collapsed */}
          {!isExpanded && user && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleCommentClick}
              className="mt-2 text-xs text-gray-500 hover:text-gray-700 p-0 h-auto"
            >
              Add a comment...
            </Button>
          )}
        </div>

        {/* Expandable Content */}
        <CollapsibleContent className="px-4 pb-4">
          <div className="space-y-4">
            {/* Comment Form */}
            {user && (showCommentForm || comments.length === 0) && (
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <img
                        src={user.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'}
                        alt="Your avatar"
                        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <Textarea
                          placeholder="Write a comment..."
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          className="min-h-[80px] text-sm resize-none border-gray-200 focus:border-blue-300"
                          maxLength={500}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between pl-11">
                      <span className="text-xs text-gray-500">
                        {content.length}/500 characters
                      </span>
                      <div className="flex items-center space-x-2">
                        {showCommentForm && comments.length > 0 && (
                          <Button 
                            type="button"
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setShowCommentForm(false)}
                            className="text-gray-500"
                          >
                            Cancel
                          </Button>
                        )}
                        <Button 
                          type="submit" 
                          size="sm" 
                          disabled={!content.trim() || isSubmitting}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          {isSubmitting ? 'Posting...' : 'Post'}
                        </Button>
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Sign in prompt for non-authenticated users */}
            {!user && (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500 mb-2">Sign in to join the conversation</p>
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </div>
            )}

            {/* Comments List */}
            {isLoading ? (
              <div className="text-center py-4">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto"></div>
                </div>
              </div>
            ) : comments.length === 0 ? (
              <div className="text-center py-6 text-gray-500">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No comments yet. Be the first to share your thoughts!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {comments.map((comment) => (
                  <Card key={comment.id} className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <img
                          src={comment.commenter?.avatar}
                          alt={comment.commenter?.name}
                          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm text-gray-900">
                                {comment.commenter?.name}
                              </span>
                              <span className="text-xs text-gray-500">
                                {formatDate(comment.created_at)}
                              </span>
                            </div>
                            {user?.id === comment.user_id && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(comment.id)}
                                className="text-gray-400 hover:text-red-500 p-1 h-auto"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            )}
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {comment.content}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {/* Add comment button when there are existing comments */}
                {user && !showCommentForm && comments.length > 0 && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setShowCommentForm(true)}
                    className="w-full"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Add a comment
                  </Button>
                )}
              </div>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};
