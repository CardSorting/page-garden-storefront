import React, { useState } from 'react';
import { MessageCircle, X, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useReviews } from '@/hooks/useReviews';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { formatDate } from '@/utils/formatUtils';

interface CommentSectionProps {
  appId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const CommentSection: React.FC<CommentSectionProps> = ({ appId, isOpen, onClose }) => {
  const { user } = useAuth();
  const { reviews, userReview, createReview, isSubmitting } = useReviews(appId);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    
    createReview({ rating, title: title.trim(), content: content.trim() });
    setTitle('');
    setContent('');
  };

  const renderStars = (currentRating: number, interactive = false) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "w-4 h-4 cursor-pointer transition-colors",
              star <= currentRating 
                ? "text-yellow-400 fill-current" 
                : "text-gray-300 hover:text-yellow-300"
            )}
            onClick={interactive ? () => setRating(star) : undefined}
          />
        ))}
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="border-t border-gray-100 bg-gray-50">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Comments & Reviews</h3>
            <span className="text-sm text-gray-500">({reviews.length})</span>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Comment Form */}
        {user && !userReview && (
          <Card className="mb-4 border-0 shadow-sm">
            <CardContent className="p-4">
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">Rating:</span>
                  {renderStars(rating, true)}
                </div>
                <input
                  type="text"
                  placeholder="Review title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  maxLength={100}
                />
                <Textarea
                  placeholder="Share your thoughts about this app..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[80px] text-sm resize-none"
                  maxLength={500}
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {content.length}/500 characters
                  </span>
                  <Button 
                    type="submit" 
                    size="sm" 
                    disabled={!title.trim() || !content.trim() || isSubmitting}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {isSubmitting ? 'Posting...' : 'Post Review'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Existing Reviews */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {reviews.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageCircle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No reviews yet. Be the first to share your thoughts!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <Card key={review.id} className="border-0 shadow-sm">
                <CardContent className="p-3">
                  <div className="flex items-start space-x-3">
                    <img
                      src={review.reviewer?.avatar}
                      alt={review.reviewer?.name}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-sm text-gray-900">
                          {review.reviewer?.name}
                        </span>
                        {renderStars(review.rating)}
                        <span className="text-xs text-gray-500">
                          {formatDate(review.created_at)}
                        </span>
                      </div>
                      <h4 className="font-medium text-sm text-gray-900 mb-1">
                        {review.title}
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {review.content}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
