
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Flag, Clock, Users } from 'lucide-react';

interface ModerationAlertsProps {
  flaggedComments: number;
  flaggedReviews: number;
  pendingItems: number;
}

const ModerationAlerts = ({ flaggedComments, flaggedReviews, pendingItems }: ModerationAlertsProps) => {
  const totalFlagged = flaggedComments + flaggedReviews;
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Moderation Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {totalFlagged > 0 ? (
            <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
              <Flag className="w-4 h-4 text-red-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">High Priority</p>
                <p className="text-xs text-red-700">
                  {totalFlagged} items flagged for review ({flaggedComments} comments, {flaggedReviews} reviews)
                </p>
              </div>
              <Badge variant="destructive">Urgent</Badge>
            </div>
          ) : (
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
              <Flag className="w-4 h-4 text-green-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-green-800">No Flagged Content</p>
                <p className="text-xs text-green-700">All content appears clean</p>
              </div>
              <Badge variant="secondary">Good</Badge>
            </div>
          )}
          
          {pendingItems > 0 ? (
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
              <Clock className="w-4 h-4 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-yellow-800">Review Backlog</p>
                <p className="text-xs text-yellow-700">{pendingItems} items pending review</p>
              </div>
              <Badge variant="secondary">{pendingItems > 5 ? 'High' : 'Medium'}</Badge>
            </div>
          ) : (
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
              <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-800">Queue Clear</p>
                <p className="text-xs text-blue-700">No pending items to review</p>
              </div>
              <Badge variant="outline">Clear</Badge>
            </div>
          )}
          
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
            <Users className="w-4 h-4 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-800">System Status</p>
              <p className="text-xs text-blue-700">Moderation system running normally</p>
            </div>
            <Badge variant="outline">Info</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ModerationAlerts;
