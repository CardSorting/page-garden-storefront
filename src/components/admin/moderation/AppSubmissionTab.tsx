
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Star, Eye, EyeOff, Check, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface App {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  owner?: {
    name: string;
    avatar?: string;
  };
  category: string;
  is_featured: boolean;
  is_hidden: boolean;
  is_approved: boolean;
  created_at: string;
}

interface AppSubmissionTabProps {
  apps: App[];
  onFeatureApp: (appId: string, featured: boolean) => void;
  onHideApp: (appId: string, hidden: boolean) => void;
  onApproveApp: (appId: string, approved: boolean) => void;
  isUpdating?: boolean;
}

const AppSubmissionTab = ({ apps, onFeatureApp, onHideApp, onApproveApp, isUpdating }: AppSubmissionTabProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>App Submissions</span>
          <Badge variant="secondary">{apps.length} total apps</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>App</TableHead>
              <TableHead>Developer</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apps.slice(0, 10).map((app) => (
              <TableRow key={app.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <img
                      src={app.image_url || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=40&h=40&fit=crop'}
                      alt={app.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm">{app.name}</p>
                      <p className="text-xs text-gray-500 line-clamp-1">{app.description}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <img
                      src={app.owner?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=32&h=32&fit=crop&crop=face'}
                      alt={app.owner?.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-sm">{app.owner?.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{app.category}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    {app.is_approved && <Badge className="bg-green-500">Approved</Badge>}
                    {!app.is_approved && <Badge variant="outline">Pending</Badge>}
                    {app.is_featured && <Badge className="bg-yellow-500">Featured</Badge>}
                    {app.is_hidden && <Badge variant="destructive">Hidden</Badge>}
                  </div>
                </TableCell>
                <TableCell className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(app.created_at), { addSuffix: true })}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-1">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onApproveApp(app.id, !app.is_approved)}
                      disabled={isUpdating}
                      className={`${app.is_approved ? 'text-green-600 bg-green-50' : 'text-gray-600'} hover:text-green-700`}
                      title={app.is_approved ? 'Revoke approval' : 'Approve app'}
                    >
                      {app.is_approved ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onFeatureApp(app.id, !app.is_featured)}
                      disabled={isUpdating}
                      className={`${app.is_featured ? 'text-yellow-600 bg-yellow-50' : 'text-gray-600'} hover:text-yellow-700`}
                      title={app.is_featured ? 'Unfeature app' : 'Feature app'}
                    >
                      <Star className={`w-4 h-4 ${app.is_featured ? 'fill-current' : ''}`} />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onHideApp(app.id, !app.is_hidden)}
                      disabled={isUpdating}
                      className={`${app.is_hidden ? 'text-red-600 bg-red-50' : 'text-gray-600'} hover:text-red-700`}
                      title={app.is_hidden ? 'Unhide app' : 'Hide app'}
                    >
                      {app.is_hidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default AppSubmissionTab;
