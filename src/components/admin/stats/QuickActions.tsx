
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, MessageSquare, Star, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

interface QuickActionsProps {
  flaggedComments: number;
  pendingReviews: number;
  newApps: number;
}

const QuickActions = ({ flaggedComments, pendingReviews, newApps }: QuickActionsProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="w-5 h-5" />
          Quick Moderation Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link 
            to="/dashboard" 
            onClick={() => {
              // Switch to moderation tab
              const moderationTab = document.querySelector('[value="moderation"]') as HTMLButtonElement;
              if (moderationTab) moderationTab.click();
            }}
            className="block"
          >
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-2">
                <MessageSquare className="w-8 h-8 text-blue-600" />
                <Badge variant={flaggedComments > 0 ? "destructive" : "secondary"}>
                  {flaggedComments}
                </Badge>
              </div>
              <h3 className="font-medium">Review Flagged Comments</h3>
              <p className="text-sm text-gray-600">
                {flaggedComments > 0 ? 'Handle reported content quickly' : 'No flagged comments'}
              </p>
            </div>
          </Link>
          
          <Link 
            to="/dashboard" 
            onClick={() => {
              // Switch to moderation tab
              const moderationTab = document.querySelector('[value="moderation"]') as HTMLButtonElement;
              if (moderationTab) moderationTab.click();
            }}
            className="block"
          >
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-2">
                <Star className="w-8 h-8 text-yellow-600" />
                <Badge variant={pendingReviews > 0 ? "secondary" : "outline"}>
                  {pendingReviews}
                </Badge>
              </div>
              <h3 className="font-medium">Approve Pending Reviews</h3>
              <p className="text-sm text-gray-600">
                {pendingReviews > 0 ? 'Batch approve quality reviews' : 'No pending reviews'}
              </p>
            </div>
          </Link>
          
          <Link 
            to="/dashboard" 
            onClick={() => {
              // Switch to moderation tab
              const moderationTab = document.querySelector('[value="moderation"]') as HTMLButtonElement;
              if (moderationTab) moderationTab.click();
            }}
            className="block"
          >
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-2">
                <Upload className="w-8 h-8 text-green-600" />
                <Badge variant={newApps > 0 ? "outline" : "secondary"}>
                  {newApps}
                </Badge>
              </div>
              <h3 className="font-medium">Review App Submissions</h3>
              <p className="text-sm text-gray-600">
                {newApps > 0 ? 'Evaluate new app submissions' : 'No new submissions'}
              </p>
            </div>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;
