import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Flag, MessageSquare, User, Calendar, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute';
import { generateSlug } from '@/utils/slugUtils';

interface AppInvestigationData {
  app: {
    id: string;
    name: string;
    description: string;
    github_url: string;
    demo_url: string;
    created_at: string;
    is_hidden: boolean;
    is_featured: boolean;
    user_id: string;
    creator_name: string;
  };
  flags: Array<{
    id: string;
    reason: string;
    details: string;
    created_at: string;
    flagger_name: string;
  }>;
  comments: Array<{
    id: string;
    content: string;
    created_at: string;
    author_name: string;
    is_flagged: boolean;
    flag_count: number;
  }>;
  adminActions: Array<{
    id: string;
    action_type: string;
    created_at: string;
    admin_name: string;
    details: Record<string, any>;
  }>;
}

const AppInvestigation = () => {
  const { appId } = useParams<{ appId: string }>();

  const { data: investigationData, isLoading } = useQuery({
    queryKey: ['app-investigation', appId],
    queryFn: async (): Promise<AppInvestigationData> => {
      if (!appId) throw new Error('App ID is required');

      // Get app details
      const { data: appData, error: appError } = await supabase
        .from('apps')
        .select('*')
        .eq('id', appId)
        .single();

      if (appError) throw appError;

      // Get app creator profile
      const { data: creatorProfile } = await supabase
        .from('profiles')
        .select('full_name, username')
        .eq('id', appData.user_id)
        .single();

      // Get app flags from admin_actions
      const { data: flagsData, error: flagsError } = await supabase
        .from('admin_actions')
        .select('*')
        .eq('action_type', 'flag_app')
        .eq('target_type', 'app')
        .eq('target_id', appId)
        .order('created_at', { ascending: false });

      if (flagsError) throw flagsError;

      // Get flagger profiles for flags
      const flaggerIds = flagsData.map(flag => flag.admin_id).filter(Boolean);
      const { data: flaggerProfiles } = await supabase
        .from('profiles')
        .select('id, full_name, username')
        .in('id', flaggerIds);

      // Get app comments
      const { data: commentsData, error: commentsError } = await supabase
        .from('app_comments')
        .select('*')
        .eq('app_id', appId)
        .order('created_at', { ascending: false });

      if (commentsError) throw commentsError;

      // Get comment author profiles
      const commentAuthorIds = commentsData.map(comment => comment.user_id).filter(Boolean);
      const { data: commentAuthorProfiles } = await supabase
        .from('profiles')
        .select('id, full_name, username')
        .in('id', commentAuthorIds);

      // Get all admin actions for this app
      const { data: adminActionsData, error: adminActionsError } = await supabase
        .from('admin_actions')
        .select('*')
        .eq('target_type', 'app')
        .eq('target_id', appId)
        .order('created_at', { ascending: false });

      if (adminActionsError) throw adminActionsError;

      // Get admin profiles for admin actions
      const adminIds = adminActionsData.map(action => action.admin_id).filter(Boolean);
      const { data: adminProfiles } = await supabase
        .from('profiles')
        .select('id, full_name, username')
        .in('id', adminIds);

      return {
        app: {
          ...appData,
          creator_name: creatorProfile?.full_name || creatorProfile?.username || 'Anonymous'
        },
        flags: flagsData.map(flag => {
          const flagger = flaggerProfiles?.find(p => p.id === flag.admin_id);
          const details = flag.details as any;
          return {
            id: flag.id,
            reason: details?.reason || 'Unknown',
            details: details?.details || '',
            created_at: flag.created_at,
            flagger_name: flagger?.full_name || flagger?.username || 'Anonymous'
          };
        }),
        comments: commentsData.map(comment => {
          const author = commentAuthorProfiles?.find(p => p.id === comment.user_id);
          return {
            id: comment.id,
            content: comment.content,
            created_at: comment.created_at,
            author_name: author?.full_name || author?.username || 'Anonymous',
            is_flagged: comment.is_flagged || false,
            flag_count: comment.flag_count || 0
          };
        }),
        adminActions: adminActionsData.map(action => {
          const admin = adminProfiles?.find(p => p.id === action.admin_id);
          return {
            id: action.id,
            action_type: action.action_type,
            created_at: action.created_at,
            admin_name: admin?.full_name || admin?.username || 'Anonymous',
            details: (action.details as Record<string, any>) || {}
          };
        })
      };
    },
    enabled: !!appId
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!investigationData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <h2 className="text-xl font-semibold mb-2">App Not Found</h2>
            <p className="text-gray-600 mb-4">The requested app could not be found.</p>
            <Button asChild>
              <Link href="/dashboard">Return to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getActionTypeLabel = (actionType: string) => {
    switch (actionType) {
      case 'flag_app': return 'Flagged App';
      case 'feature_app': return 'Featured App';
      case 'unfeature_app': return 'Unfeatured App';
      case 'hide_app': return 'Hidden App';
      case 'unhide_app': return 'Unhidden App';
      default: return actionType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
  };

  // Generate proper slug for the app
  const appSlug = generateSlug(investigationData.app.name);

  return (
    <AdminProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/dashboard?tab=moderation">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">App Investigation</h1>
                <p className="text-gray-600">Detailed review of {investigationData.app.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" asChild>
                <a href={investigationData.app.demo_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View App
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href={`/app/${appSlug}/details`}>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Public Page
                </Link>
              </Button>
            </div>
          </div>

          {/* App Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="w-5 h-5" />
                App Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg">{investigationData.app.name}</h3>
                    <p className="text-gray-600">{investigationData.app.description}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {investigationData.app.creator_name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDistanceToNow(new Date(investigationData.app.created_at), { addSuffix: true })}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {investigationData.app.is_featured && (
                      <Badge variant="secondary">Featured</Badge>
                    )}
                    {investigationData.app.is_hidden && (
                      <Badge variant="destructive">Hidden</Badge>
                    )}
                    <Badge variant="outline">
                      {investigationData.flags.length} Flag{investigationData.flags.length !== 1 ? 's' : ''}
                    </Badge>
                    <Badge variant="outline">
                      {investigationData.comments.length} Comment{investigationData.comments.length !== 1 ? 's' : ''}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Flags Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="w-5 h-5 text-red-500" />
                Flags ({investigationData.flags.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {investigationData.flags.length === 0 ? (
                <p className="text-gray-500">No flags reported for this app.</p>
              ) : (
                <div className="space-y-4">
                  {investigationData.flags.map((flag) => (
                    <div key={flag.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="destructive">{flag.reason.replace('_', ' ')}</Badge>
                        <span className="text-sm text-gray-500">
                          by {flag.flagger_name} • {formatDistanceToNow(new Date(flag.created_at), { addSuffix: true })}
                        </span>
                      </div>
                      {flag.details && (
                        <p className="text-gray-700 text-sm">{flag.details}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Comments Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Comments ({investigationData.comments.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {investigationData.comments.length === 0 ? (
                <p className="text-gray-500">No comments found for this app.</p>
              ) : (
                <div className="space-y-4">
                  {investigationData.comments.map((comment) => (
                    <div 
                      key={comment.id} 
                      className={`border rounded-lg p-4 ${comment.is_flagged ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-medium">{comment.author_name}</span>
                        <div className="flex items-center gap-2">
                          {comment.is_flagged && (
                            <Badge variant="destructive" className="text-xs">
                              {comment.flag_count} flag{comment.flag_count !== 1 ? 's' : ''}
                            </Badge>
                          )}
                          <span className="text-sm text-gray-500">
                            {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-700">{comment.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Admin Actions History */}
          <Card>
            <CardHeader>
              <CardTitle>Admin Actions History</CardTitle>
            </CardHeader>
            <CardContent>
              {investigationData.adminActions.length === 0 ? (
                <p className="text-gray-500">No admin actions recorded for this app.</p>
              ) : (
                <div className="space-y-3">
                  {investigationData.adminActions.map((action) => (
                    <div key={action.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">{getActionTypeLabel(action.action_type)}</Badge>
                        <span className="text-sm text-gray-600">by {action.admin_name}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {formatDistanceToNow(new Date(action.created_at), { addSuffix: true })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminProtectedRoute>
  );
};

export default AppInvestigation;
