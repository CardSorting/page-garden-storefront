
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Trash2, Flag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Comment {
  id: string;
  content: string;
  author: string;
  app: string;
  flagCount: number;
  status: string;
  createdAt: Date;
  avatar: string;
}

interface CommentModerationTabProps {
  comments: Comment[];
  onAction: (action: 'approve' | 'reject' | 'delete', itemId: string) => void;
}

const CommentModerationTab = ({ comments, onAction }: CommentModerationTabProps) => {
  const getStatusBadge = (status: string, flagCount: number) => {
    if (flagCount > 0) {
      return <Badge variant="destructive" className="flex items-center gap-1"><Flag className="w-3 h-3" /> Flagged ({flagCount})</Badge>;
    }
    
    switch (status) {
      case 'approved':
        return <Badge variant="default" className="flex items-center gap-1 bg-green-500"><CheckCircle className="w-3 h-3" /> Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive" className="flex items-center gap-1"><XCircle className="w-3 h-3" /> Rejected</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Comment Moderation</span>
          <Badge variant="secondary">{comments.length} items</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={comment.avatar}
                    alt={comment.author}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-sm">{comment.author}</p>
                    <p className="text-xs text-gray-500">on {comment.app}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(comment.status, comment.flagCount)}
                  <span className="text-xs text-gray-500">
                    {formatDistanceToNow(comment.createdAt, { addSuffix: true })}
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-gray-800 bg-gray-50 p-3 rounded-md">
                {comment.content}
              </p>
              
              <div className="flex justify-end space-x-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onAction('approve', comment.id)}
                  className="text-green-600 hover:text-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Approve
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onAction('reject', comment.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <XCircle className="w-4 h-4 mr-1" />
                  Reject
                </Button>
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => onAction('delete', comment.id)}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CommentModerationTab;
