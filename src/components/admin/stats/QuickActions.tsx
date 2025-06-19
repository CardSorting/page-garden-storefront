
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, MessageSquare, Star, Upload } from 'lucide-react';

const QuickActions = () => {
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
          <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="flex items-center justify-between mb-2">
              <MessageSquare className="w-8 h-8 text-blue-600" />
              <Badge variant="destructive">5</Badge>
            </div>
            <h3 className="font-medium">Review Flagged Comments</h3>
            <p className="text-sm text-gray-600">Handle reported content quickly</p>
          </div>
          
          <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="flex items-center justify-between mb-2">
              <Star className="w-8 h-8 text-yellow-600" />
              <Badge variant="secondary">12</Badge>
            </div>
            <h3 className="font-medium">Approve Pending Reviews</h3>
            <p className="text-sm text-gray-600">Batch approve quality reviews</p>
          </div>
          
          <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="flex items-center justify-between mb-2">
              <Upload className="w-8 h-8 text-green-600" />
              <Badge variant="outline">2</Badge>
            </div>
            <h3 className="font-medium">Review App Submissions</h3>
            <p className="text-sm text-gray-600">Evaluate new app submissions</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;
