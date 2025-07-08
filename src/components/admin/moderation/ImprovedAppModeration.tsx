import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CheckCircle, 
  XCircle, 
  Star, 
  StarOff, 
  EyeOff, 
  Eye, 
  Search,
  Filter,
  ExternalLink,
  Clock,
  User,
  Calendar,
  Tag
} from 'lucide-react';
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
  github_url: string;
  demo_url: string | null;
}

interface ImprovedAppModerationProps {
  apps: App[];
  onFeatureApp: (appId: string, featured: boolean) => void;
  onHideApp: (appId: string, hidden: boolean) => void;
  onApproveApp: (appId: string, approved: boolean) => void;
  isUpdating?: boolean;
}

const ImprovedAppModeration = ({ 
  apps, 
  onFeatureApp, 
  onHideApp, 
  onApproveApp, 
  isUpdating 
}: ImprovedAppModerationProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('pending');

  // Filter and categorize apps
  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           app.owner?.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = categoryFilter === 'all' || app.category === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });
  }, [apps, searchQuery, categoryFilter]);

  const pendingApps = filteredApps.filter(app => !app.is_approved && !app.is_hidden);
  const approvedApps = filteredApps.filter(app => app.is_approved && !app.is_hidden);
  const hiddenApps = filteredApps.filter(app => app.is_hidden);
  const featuredApps = filteredApps.filter(app => app.is_featured);

  const categories = [...new Set(apps.map(app => app.category))];

  const AppCard = ({ app }: { app: App }) => (
    <Card key={app.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* App Image */}
          <img
            src={app.image_url || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=80&h=80&fit=crop'}
            alt={app.name}
            className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
          />
          
          {/* App Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-900 mb-1">{app.name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-2">{app.description}</p>
                
                {/* Metadata */}
                <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <User className="w-3 h-3" />
                    <span>{app.owner?.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Tag className="w-3 h-3" />
                    <span>{app.category}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDistanceToNow(new Date(app.created_at), { addSuffix: true })}</span>
                  </div>
                </div>

                {/* Status Badges */}
                <div className="flex items-center space-x-2">
                  {app.is_approved ? (
                    <Badge className="bg-green-100 text-green-800">✓ Approved</Badge>
                  ) : (
                    <Badge variant="outline" className="border-orange-300 text-orange-700">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending Review
                    </Badge>
                  )}
                  {app.is_featured && (
                    <Badge className="bg-yellow-100 text-yellow-800">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  {app.is_hidden && (
                    <Badge variant="destructive">Hidden</Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 mt-4">
              {/* Primary Actions */}
              {!app.is_approved ? (
                <Button 
                  onClick={() => onApproveApp(app.id, true)}
                  disabled={isUpdating}
                  className="bg-green-600 hover:bg-green-700 text-white"
                  size="sm"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve App
                </Button>
              ) : (
                <Button 
                  onClick={() => onApproveApp(app.id, false)}
                  disabled={isUpdating}
                  variant="outline"
                  className="border-red-300 text-red-700 hover:bg-red-50"
                  size="sm"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Revoke Approval
                </Button>
              )}

              {/* Secondary Actions */}
              <Button 
                onClick={() => onFeatureApp(app.id, !app.is_featured)}
                disabled={isUpdating}
                variant="outline"
                size="sm"
                className={app.is_featured ? "border-yellow-300 text-yellow-700 bg-yellow-50" : ""}
              >
                {app.is_featured ? (
                  <>
                    <StarOff className="w-4 h-4 mr-2" />
                    Unfeature
                  </>
                ) : (
                  <>
                    <Star className="w-4 h-4 mr-2" />
                    Feature
                  </>
                )}
              </Button>

              <Button 
                onClick={() => onHideApp(app.id, !app.is_hidden)}
                disabled={isUpdating}
                variant="outline"
                size="sm"
                className={app.is_hidden ? "border-gray-300 text-gray-700" : "border-red-300 text-red-700"}
              >
                {app.is_hidden ? (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    Unhide
                  </>
                ) : (
                  <>
                    <EyeOff className="w-4 h-4 mr-2" />
                    Hide
                  </>
                )}
              </Button>

              {/* View Links */}
              <Button 
                asChild
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-700"
              >
                <a href={app.github_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Code
                </a>
              </Button>

              {app.demo_url && (
                <Button 
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:text-blue-700"
                >
                  <a href={app.demo_url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-orange-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold text-orange-600">{pendingApps.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-green-600">{approvedApps.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Featured</p>
                <p className="text-2xl font-bold text-yellow-600">{featuredApps.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <EyeOff className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Hidden</p>
                <p className="text-2xl font-bold text-red-600">{hiddenApps.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search apps, developers, or descriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Apps Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending" className="relative">
            Pending Review
            {pendingApps.length > 0 && (
              <Badge className="ml-2 bg-orange-500 text-white text-xs px-1.5 py-0.5">
                {pendingApps.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved">
            Approved ({approvedApps.length})
          </TabsTrigger>
          <TabsTrigger value="featured">
            Featured ({featuredApps.length})
          </TabsTrigger>
          <TabsTrigger value="hidden">
            Hidden ({hiddenApps.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {pendingApps.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">All caught up!</h3>
                <p className="text-gray-600">No apps pending review at the moment.</p>
              </CardContent>
            </Card>
          ) : (
            pendingApps.map(app => <AppCard key={app.id} app={app} />)
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4 mt-6">
          {approvedApps.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-600">No approved apps found.</p>
              </CardContent>
            </Card>
          ) : (
            approvedApps.map(app => <AppCard key={app.id} app={app} />)
          )}
        </TabsContent>

        <TabsContent value="featured" className="space-y-4 mt-6">
          {featuredApps.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-600">No featured apps found.</p>
              </CardContent>
            </Card>
          ) : (
            featuredApps.map(app => <AppCard key={app.id} app={app} />)
          )}
        </TabsContent>

        <TabsContent value="hidden" className="space-y-4 mt-6">
          {hiddenApps.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-600">No hidden apps found.</p>
              </CardContent>
            </Card>
          ) : (
            hiddenApps.map(app => <AppCard key={app.id} app={app} />)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ImprovedAppModeration;