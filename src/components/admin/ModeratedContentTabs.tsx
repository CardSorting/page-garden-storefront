
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MessageSquare, Star, Upload, Search, Filter, Eye, EyeOff, Flag, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useComments } from '@/hooks/useComments';
import { useReviews } from '@/hooks/useReviews';
import { useApps } from '@/hooks/useApps';
import { useAdminActions } from '@/hooks/useAdminActions';
import { formatDistanceToNow } from 'date-fns';

interface ModeratedContentTabsProps {
  onContentAction: (type: string, id: string, action: string) => void;
}

const ModeratedContentTabs = ({ onContentAction }: ModeratedContentTabsProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const { apps } = useApps();
  const { hideApp, featureApp, deleteComment } = useAdminActions();

  // Mock data for demonstration - in real app, these would be separate hooks
  const pendingComments = [
    {
      id: '1',
      content: 'This app is amazing! Really helped me with my workflow.',
      author: 'John Doe',
      app: 'Task Manager Pro',
      flagCount: 0,
      status: 'approved',
      createdAt: new Date('2024-01-15'),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: '2',
      content: 'Not sure about this one, seems buggy to me.',
      author: 'Jane Smith',
      app: 'Weather App',
      flagCount: 2,
      status: 'flagged',
      createdAt: new Date('2024-01-14'),
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b993?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const pendingReviews = [
    {
      id: '1',
      title: 'Excellent productivity tool',
      content: 'This app has revolutionized how I manage my daily tasks.',
      rating: 5,
      author: 'Mike Johnson',
      app: 'Task Manager Pro',
      flagCount: 0,
      status: 'approved',
      createdAt: new Date('2024-01-15'),
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const getStatusBadge = (status: string, flagCount: number) => {
    if (flagCount > 0) {
      return <Badge variant="destructive" className="flex items-center gap-1"><Flag className="w-3 h-3" /> Flagged ({flagCount})</Badge>;
    }
    
    switch (status) {
      case 'approved':
        return <Badge variant="default" className="flex items-center gap-1 bg-green-500"><CheckCircle className="w-3 h-3" /> Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive" className="flex items-center gap-1"><XCircle className="w-3 h-3" /> Rejected</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const handleQuickAction = (type: 'approve' | 'reject' | 'delete', itemId: string, contentType: 'comment' | 'review' | 'app') => {
    // This would integrate with your actual moderation API
    onContentAction(contentType, itemId, type);
    
    if (contentType === 'comment' && type === 'delete') {
      deleteComment({ commentId: itemId });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="flagged">Flagged</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="most-flagged">Most Flagged</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="comments" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comments" className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Comments
          </TabsTrigger>
          <TabsTrigger value="reviews" className="flex items-center gap-2">
            <Star className="w-4 h-4" />
            Reviews
          </TabsTrigger>
          <TabsTrigger value="apps" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            App Submissions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="comments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Comment Moderation</span>
                <Badge variant="secondary">{pendingComments.length} items</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingComments.map((comment) => (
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
                        onClick={() => handleQuickAction('approve', comment.id, 'comment')}
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleQuickAction('reject', comment.id, 'comment')}
                        className="text-red-600 hover:text-red-700"
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleQuickAction('delete', comment.id, 'comment')}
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
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Review Moderation</span>
                <Badge variant="secondary">{pendingReviews.length} items</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingReviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={review.avatar}
                          alt={review.author}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-sm">{review.author}</p>
                          <p className="text-xs text-gray-500">on {review.app}</p>
                          <div className="flex items-center mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(review.status, review.flagCount)}
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(review.createdAt, { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">{review.title}</h4>
                      <p className="text-sm text-gray-800 bg-gray-50 p-3 rounded-md">
                        {review.content}
                      </p>
                    </div>
                    
                    <div className="flex justify-end space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleQuickAction('approve', review.id, 'review')}
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleQuickAction('reject', review.id, 'review')}
                        className="text-red-600 hover:text-red-700"
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleQuickAction('delete', review.id, 'review')}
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
        </TabsContent>

        <TabsContent value="apps" className="space-y-4">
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
                          {app.is_featured && <Badge className="bg-yellow-500">Featured</Badge>}
                          {app.is_hidden && <Badge variant="destructive">Hidden</Badge>}
                          {!app.is_featured && !app.is_hidden && <Badge variant="secondary">Published</Badge>}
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
                            onClick={() => featureApp({ appId: app.id, featured: !app.is_featured })}
                            className="text-yellow-600 hover:text-yellow-700"
                          >
                            <Star className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => hideApp({ appId: app.id, hidden: !app.is_hidden })}
                            className="text-red-600 hover:text-red-700"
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
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ModeratedContentTabs;
