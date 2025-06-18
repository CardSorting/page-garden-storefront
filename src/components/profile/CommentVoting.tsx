
import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCommentVotes } from '@/hooks/useCommentVotes';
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
  className = ""
}) => {
  const { userVote, vote, isVoting } = useCommentVotes(commentId);

  const netScore = upvoteCount - downvoteCount;
  const hasUpvoted = userVote?.vote_type === 'upvote';
  const hasDownvoted = userVote?.vote_type === 'downvote';

  return (
    <div className={cn("flex flex-col items-center space-y-1", className)}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => vote('upvote')}
        disabled={isVoting}
        className={cn(
          "p-1 h-auto hover:bg-green-50 transition-colors",
          hasUpvoted && "text-green-600 bg-green-50"
        )}
      >
        <ChevronUp className="w-4 h-4" />
      </Button>
      
      <span className={cn(
        "text-sm font-medium px-2 py-1 rounded-full min-w-[28px] text-center",
        netScore > 0 && "text-green-600 bg-green-50",
        netScore < 0 && "text-red-600 bg-red-50",
        netScore === 0 && "text-gray-600 bg-gray-50"
      )}>
        {netScore > 0 ? `+${netScore}` : netScore}
      </span>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={() => vote('downvote')}
        disabled={isVoting}
        className={cn(
          "p-1 h-auto hover:bg-red-50 transition-colors",
          hasDownvoted && "text-red-600 bg-red-50"
        )}
      >
        <ChevronDown className="w-4 h-4" />
      </Button>
    </div>
  );
};
