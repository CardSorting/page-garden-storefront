
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Activity, Shield, Trash2, Star, MessageSquare } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';

interface AdminAction {
  id: string;
  admin_id: string;
  action_type: string;
  target_type: string | null;
  target_id: string | null;
  details: any;
  created_at: string;
  profiles?: {
    username: string | null;
    full_name: string | null;
  } | null;
}

const UserActivityLog = () => {
  const { data: adminActions = [], isLoading } = useQuery({
    queryKey: ['admin-activity-log'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('admin_actions')
        .select(`
          *,
          profiles (
            username,
            full_name
          )
        `)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      return data as AdminAction[];
    }
  });

  const getActionIcon = (actionType: string) => {
    switch (actionType) {
      case 'assign_role':
      case 'remove_role':
        return <Shield className="w-4 h-4" />;
      case 'delete_comment':
        return <MessageSquare className="w-4 h-4" />;
      case 'feature_app':
        return <Star className="w-4 h-4" />;
      case 'hide_app':
        return <Trash2 className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getActionColor = (actionType: string) => {
    switch (actionType) {
      case 'assign_role':
        return 'bg-green-100 text-green-700';
      case 'remove_role':
        return 'bg-red-100 text-red-700';
      case 'delete_comment':
        return 'bg-red-100 text-red-700';
      case 'feature_app':
        return 'bg-yellow-100 text-yellow-700';
      case 'hide_app':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  const formatActionDescription = (action: AdminAction) => {
    const adminName = action.profiles?.full_name || action.profiles?.username || 'Admin';
    
    switch (action.action_type) {
      case 'assign_role':
        return `${adminName} assigned ${action.details?.role} role`;
      case 'remove_role':
        return `${adminName} removed ${action.details?.role} role`;
      case 'delete_comment':
        return `${adminName} deleted a comment`;
      case 'feature_app':
        return `${adminName} featured an app`;
      case 'hide_app':
        return `${adminName} hid an app`;
      default:
        return `${adminName} performed ${action.action_type}`;
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center h-32">
            <div className="text-gray-500">Loading activity log...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Admin Activity Log
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminActions.map((action) => (
                <TableRow key={action.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${getActionColor(action.action_type)}`}>
                        {getActionIcon(action.action_type)}
                      </div>
                      <div>
                        <div className="font-medium text-sm">
                          {formatActionDescription(action)}
                        </div>
                        <div className="text-xs text-gray-500">
                          ID: {action.target_id?.slice(0, 8)}...
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {action.action_type.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {action.target_type || 'N/A'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {format(new Date(action.created_at), 'MMM dd, HH:mm')}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs text-gray-500 max-w-xs truncate">
                      {action.details ? JSON.stringify(action.details) : 'No details'}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {adminActions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    No admin activity found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserActivityLog;
