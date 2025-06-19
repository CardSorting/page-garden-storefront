
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flag, ExternalLink, Eye, X } from 'lucide-react';
import { FlaggedApp } from '@/hooks/useModerationData';
import { formatDistanceToNow } from 'date-fns';
import { useNavigate } from 'react-router-dom';

interface FlaggedAppsTabProps {
  flaggedApps: FlaggedApp[];
  onAction: (action: 'dismiss' | 'investigate', flagId: string) => void;
  isLoading: boolean;
}

const FlaggedAppsTab = ({ flaggedApps, onAction, isLoading }: FlaggedAppsTabProps) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (flaggedApps.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Flag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Flagged Apps</h3>
          <p className="text-gray-500">All apps are currently clean. Great job!</p>
        </CardContent>
      </Card>
    );
  }

  const getReasonBadgeColor = (reason: string) => {
    switch (reason.toLowerCase()) {
      case 'inappropriate_content':
        return 'destructive';
      case 'spam':
        return 'secondary';
      case 'misleading':
        return 'outline';
      case 'copyright':
        return 'secondary';
      case 'malware':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getReasonLabel = (reason: string) => {
    switch (reason) {
      case 'inappropriate_content':
        return 'Inappropriate Content';
      case 'spam':
        return 'Spam';
      case 'misleading':
        return 'Misleading Information';
      case 'copyright':
        return 'Copyright Violation';
      case 'malware':
        return 'Malware/Security Risk';
      default:
        return 'Other';
    }
  };

  const handleInvestigate = (flaggedApp: FlaggedApp) => {
    navigate(`/admin/investigate/${flaggedApp.app_id}`);
  };

  return (
    <div className="space-y-4">
      {flaggedApps.map((flaggedApp) => (
        <Card key={flaggedApp.id} className="border-l-4 border-l-red-400">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Flag className="w-5 h-5 text-red-500" />
                  {flaggedApp.app_name}
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Flagged by {flaggedApp.flagger_name}</span>
                  <span>•</span>
                  <span>{formatDistanceToNow(new Date(flaggedApp.created_at), { addSuffix: true })}</span>
                </div>
              </div>
              <Badge variant={getReasonBadgeColor(flaggedApp.reason)}>
                {getReasonLabel(flaggedApp.reason)}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {flaggedApp.details && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Additional Details:</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{flaggedApp.details}</p>
              </div>
            )}
            
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(`/app/${flaggedApp.app_id}/details`, '_blank')}
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  View App
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onAction('dismiss', flaggedApp.id)}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                >
                  <X className="w-4 h-4" />
                  Dismiss
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleInvestigate(flaggedApp)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                >
                  <Eye className="w-4 h-4" />
                  Investigate
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FlaggedAppsTab;
