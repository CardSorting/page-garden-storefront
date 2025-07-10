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
  Search,
  Filter,
  ExternalLink,
  Clock,
  User,
  Calendar,
  Tag,
  Edit
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { App } from '@/hooks/useApps';
import EditAppDialog from './EditAppDialog';
import AppCard from '@/components/home/AppCard';

interface ImprovedAppModerationProps {
  apps: App[];
  onFeatureApp: (appId: string, featured: boolean) => void;
  onApproveApp: (appId: string, approved: boolean) => void;
  onUpdateApp: (appId: string, updates: Partial<App>) => void;
  isUpdating?: boolean;
}

const ImprovedAppModeration = ({ 
  apps, 
  onFeatureApp, 
  onApproveApp, 
  onUpdateApp,
  isUpdating 
}: ImprovedAppModerationProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('pending');
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<App | null>(null);

  const handleEditClick = (app: App) => {
    setSelectedApp(app);
    setIsEditDialogOpen(true);
  };


  // Filter and categorize apps
  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           app.owner?.full_name?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = categoryFilter === 'all' || app.category === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });
  }, [apps, searchQuery, categoryFilter]);

  const pendingApps = filteredApps.filter(app => !app.is_approved);
  const approvedApps = filteredApps.filter(app => app.is_approved);
  const featuredApps = filteredApps.filter(app => app.is_approved && app.is_featured);
  const rejectedApps = filteredApps.filter(app => !app.is_approved && app.is_hidden);

  const categories = [...new Set(apps.map(app => app.category))];

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                <p className="text-sm font-medium text-gray-600">Approved & Live</p>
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
        <TabsList className="grid w-full grid-cols-3">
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
        </TabsList>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {pendingApps.map(app => (
            <AppCard 
              key={app.id} 
              app={app} 
              showModeration 
              onApprove={onApproveApp}
              onFeature={onFeatureApp}
              onEdit={handleEditClick}
              isUpdating={isUpdating}
            />
          ))}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4 mt-6">
          {approvedApps.map(app => (
            <AppCard 
              key={app.id} 
              app={app} 
              showModeration 
              onApprove={onApproveApp}
              onFeature={onFeatureApp}
              onEdit={handleEditClick}
              isUpdating={isUpdating}
            />
          ))}
        </TabsContent>

        <TabsContent value="featured" className="space-y-4 mt-6">
          {featuredApps.map(app => (
            <AppCard 
              key={app.id} 
              app={app} 
              showModeration 
              onApprove={onApproveApp}
              onFeature={onFeatureApp}
              onEdit={handleEditClick}
              isUpdating={isUpdating}
            />
          ))}
        </TabsContent>
      </Tabs>

      <EditAppDialog
        app={selectedApp}
        isOpen={isEditDialogOpen}
        onClose={() => setIsEditDialogOpen(false)}
        onUpdate={onUpdateApp}
      />
    </div>
  );
};

export default ImprovedAppModeration;
