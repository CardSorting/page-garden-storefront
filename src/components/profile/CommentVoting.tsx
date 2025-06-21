
import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCommentVotes } from '@/hooks/useCommentVotes';
import { useFlagBlock } from '@/contexts/FlagBlockContext';
import { cn } from '@/lib/utils';

interface CommentVotingProps {
  commentId: string;
  upvoteCount: number;
  downvoteCount: number;
  className?: string;
}

export const CommentVoting: React.FC<CommentVotingProps> = ({
  commentId,
  upvoteCount,
  downvoteCount,
  className
}) => {
  const { userVote, vote, isLoading } = useCommentVotes(commentId);

  const handleVote = (voteType: 'upvote' | 'downvote') => {
    vote({ commentId, voteType });
  };

  return (
    <div className={cn("flex flex-col items-center space-y-1", className)}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleVote('upvote')}
        disabled={isLoading}
        className={cn(
          "h-6 w-6 p-0 hover:bg-green-50",
          userVote === 'upvote' && "text-green-600 bg-green-50"
        )}
      >
        <ChevronUp className="w-4 h-4" />
      </Button>
      
      <span className="text-xs font-medium text-gray-600 min-w-[20px] text-center">
        {upvoteCount - downvoteCount}
      </span>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleVote('downvote')}
        disabled={isLoading}
        className={cn(
          "h-6 w-6 p-0 hover:bg-red-50",
          userVote === 'downvote' && "text-red-600 bg-red-50"
        )}
      >
        <ChevronDown className="w-4 h-4" />
      </Button>
    </div>
  );
};
