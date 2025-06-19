
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Flag, Clock, Users } from 'lucide-react';

const ModerationAlerts = () => {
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
          <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
            <Flag className="w-4 h-4 text-red-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">High Priority</p>
              <p className="text-xs text-red-700">3 comments flagged for harassment</p>
            </div>
            <Badge variant="destructive">Urgent</Badge>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
            <Clock className="w-4 h-4 text-yellow-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-yellow-800">Review Backlog</p>
              <p className="text-xs text-yellow-700">12 items pending for 24+ hours</p>
            </div>
            <Badge variant="secondary">Medium</Badge>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
            <Users className="w-4 h-4 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-800">User Reports</p>
              <p className="text-xs text-blue-700">New spam detection patterns identified</p>
            </div>
            <Badge variant="outline">Info</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ModerationAlerts;
