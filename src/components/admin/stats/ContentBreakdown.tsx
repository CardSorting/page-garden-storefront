
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MessageSquare } from 'lucide-react';

interface ContentItem {
  type: string;
  pending: number;
  approved: number;
  rejected: number;
  total: number;
}

interface ContentBreakdownProps {
  contentBreakdown: ContentItem[];
}

const ContentBreakdown = ({ contentBreakdown }: ContentBreakdownProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          Content Moderation Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {contentBreakdown.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{item.type}</span>
              <Badge variant="outline">{item.total} total</Badge>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-gray-600">
                <span>Pending: {item.pending}</span>
                <span>Approved: {item.approved}</span>
                <span>Rejected: {item.rejected}</span>
              </div>
              <Progress 
                value={(item.approved / item.total) * 100} 
                className="h-2"
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default ContentBreakdown;
