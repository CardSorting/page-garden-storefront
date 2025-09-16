
import React, { useState, useEffect } from 'react';
import { MessageCircle, ChevronDown, ChevronUp, Trash2, Send, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useComments } from '@/hooks/useComments';
import { useAuth } from '@/contexts/AuthContext';
import { formatDate } from '@/utils/formatUtils';
import { cn } from '@/lib/utils';
import { CommentVoting } from './CommentVoting';
import FlagCommentDialog from './FlagCommentDialog';

interface CommentThreadProps {
  appId: string;
  initialCommentsCount?: number;
  className?: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export const CommentThread: React.FC<CommentThreadProps> = ({ 
  appId, 
  initialCommentsCount = 0,
  className = "",
  isExpanded,
  onToggle
}) => {
  const { user } = useAuth();
  const { comments, createComment, deleteComment, isSubmitting, isLoading } = useComments(appId);
  const [content, setContent] = useState('');
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [focusTextarea, setFocusTextarea] = useState(false);

  // Auto-show comment form when expanded and user is authenticated
  useEffect(() => {
    if (isExpanded && user && comments.length === 0) {
      setShowCommentForm(true);
    }
  }, [isExpanded, user, comments.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    createComment({ content: content.trim() });
    setContent('');
    setShowCommentForm(false);
    setFocusTextarea(false);
  };

  const handleDelete = (commentId: string) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      deleteComment(commentId);
    }
  };

  const handleAddComment = () => {
    if (!user) return;
    setShowCommentForm(true);
    setFocusTextarea(true);
  };

  const commentsCount = comments.length || initialCommentsCount;

  return (
    <div className={cn("border-t border-gray-100 bg-gray-50/50", className)}>
      {/* Enhanced Comments Header */}
      <div className="p-4 pb-2">
        <Button 
          variant="ghost" 
          className="w-full justify-between p-0 h-auto hover:bg-transparent group"
          onClick={onToggle}
        >
          <div className="flex items-center space-x-3">
            <div className={cn(
              "p-2 rounded-full transition-colors",
              isExpanded ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-500"
            )}>
              <MessageCircle className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-sm font-medium text-gray-900 block">
                {commentsCount === 0 ? 'No comments yet' : 
                 commentsCount === 1 ? '1 comment' : 
                 `${commentsCount} comments`}
              </span>
              {commentsCount > 0 && (
                <span className="text-xs text-gray-500">
                  {isExpanded ? 'Tap to collapse' : 'Tap to view all'}
                </span>
              )}
            </div>
          </div>
          <div className={cn(
            "p-1 rounded-full transition-all",
            isExpanded ? "bg-blue-100 text-blue-600 rotate-180" : "text-gray-400"
          )}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </Button>

        {/* Quick comment prompt when collapsed */}
        {!isExpanded && user && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              onToggle();
              setShowCommentForm(true);
            }}
            className="mt-3 w-full text-left text-xs text-gray-500 hover:text-gray-700 p-2 h-auto justify-start bg-gray-100/50 hover:bg-gray-100 rounded-lg"
          >
            Write a comment...
          </Button>
        )}
      </div>

      {/* Expandable Content with enhanced mobile UX */}
      {isExpanded && (
        <div className="px-4 pb-4">
          <div className="space-y-4">
            {/* Enhanced Comment Form */}
            {user && showCommentForm && (
              <Card className="border-0 shadow-sm bg-white">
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
                          placeholder="Share your thoughts..."
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          className={cn(
                            "min-h-[80px] text-sm resize-none border-gray-200 focus:border-blue-300 rounded-lg",
                            focusTextarea && "ring-2 ring-blue-100"
                          )}
                          maxLength={500}
                          autoFocus={focusTextarea}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between pl-11">
                      <span className="text-xs text-gray-500">
                        {content.length}/500 characters
                      </span>
                      <div className="flex items-center space-x-2">
                        <Button 
                          type="button"
                          variant="ghost" 
                          size="sm" 
                          onClick={() => {
                            setShowCommentForm(false);
                            setFocusTextarea(false);
                            setContent('');
                          }}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit" 
                          size="sm" 
                          disabled={!content.trim() || isSubmitting}
                          className="bg-blue-600 hover:bg-blue-700 flex items-center space-x-1"
                        >
                          <Send className="w-3 h-3" />
                          <span>{isSubmitting ? 'Posting...' : 'Post'}</span>
                        </Button>
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Enhanced sign in prompt */}
            {!user && (
              <div className="text-center py-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <MessageCircle className="w-8 h-8 mx-auto mb-3 text-blue-500" />
                <p className="text-sm font-medium text-gray-900 mb-1">Join the conversation</p>
                <p className="text-xs text-gray-600 mb-4">Sign in to share your thoughts and connect with the community</p>
                <Button variant="outline" size="sm" className="bg-white hover:bg-gray-50">
                  Sign In
                </Button>
              </div>
            )}

            {/* Enhanced Comments List */}
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="animate-pulse bg-white rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : comments.length === 0 && !showCommentForm ? (
              <div className="text-center py-8 text-gray-500">
                <MessageCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm font-medium mb-1">No comments yet</p>
                <p className="text-xs text-gray-400 mb-4">Be the first to share your thoughts!</p>
                {user && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAddComment}
                    className="bg-white hover:bg-gray-50"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Add a comment
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {comments.map((comment) => (
                  <Card key={comment.id} className="border-0 shadow-sm bg-white hover:shadow-md transition-shadow group">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <img
                          src={comment.commenter?.avatarUrl}
                          alt={comment.commenter?.fullName}
                          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm text-gray-900">
                                {comment.commenter?.fullName}
                              </span>
                              <span className="text-xs text-gray-500">
                                {formatDate(comment.createdAt.toString())}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {user && user.id !== comment.userId && (
                                <FlagCommentDialog commentId={comment.id}>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-gray-400 hover:text-red-500 p-1 h-auto"
                                  >
                                    <Flag className="w-3 h-3" />
                                  </Button>
                                </FlagCommentDialog>
                              )}
                              {user?.id === comment.userId && (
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
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {comment.content}
                          </p>
                        </div>
                        <CommentVoting
                          commentId={comment.id}
                          upvoteCount={comment.upvoteCount}
                          downvoteCount={comment.downvoteCount}
                          className="flex-shrink-0"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {/* Enhanced add comment button */}
                {user && !showCommentForm && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAddComment}
                    className="w-full py-3 bg-white hover:bg-gray-50 border-dashed border-gray-300 hover:border-blue-300 text-gray-600 hover:text-blue-600 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Add a comment
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
