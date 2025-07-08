import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdminRoles } from '@/hooks/useAdminRoles';
import { useApps } from '@/hooks/useApps';
import { useAppModeration } from '@/hooks/useAppModeration';
import ImprovedAppModeration from '@/components/admin/moderation/ImprovedAppModeration';

const AppModeration = () => {
  const { isAdmin } = useAdminRoles();
  const { apps, isLoading, error } = useApps(true); // Include hidden apps for admin
  const { featureApp, hideApp, approveApp, isUpdatingApp } = useAppModeration();

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8 text-red-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Access Denied</h2>
              <p className="text-gray-600">You don't have permission to access app moderation.</p>
            </div>
            <Button asChild className="w-full">
              <Link to="/">Return Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Button asChild variant="ghost" size="sm">
                <Link to="/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">App Moderation</h1>
                <p className="text-sm text-gray-500 hidden sm:block">Review and manage app submissions</p>
              </div>
            </div>
            
            {!isLoading && !error && (
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>{apps.filter(app => !app.is_approved && !app.is_hidden).length} pending</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>{apps.filter(app => app.is_approved && !app.is_hidden).length} approved</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>{apps.filter(app => app.is_featured).length} featured</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading apps...</span>
          </div>
        ) : error ? (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="text-red-500 mb-4">⚠️ Error loading apps</div>
              <p className="text-gray-600">Please try refreshing the page.</p>
            </CardContent>
          </Card>
        ) : (
          <ImprovedAppModeration
            apps={apps}
            onFeatureApp={(appId, featured) => featureApp({ appId, featured })}
            onHideApp={(appId, hidden) => hideApp({ appId, hidden })}
            onApproveApp={(appId, approved) => approveApp({ appId, approved })}
            isUpdating={isUpdatingApp}
          />
        )}
      </div>
    </div>
  );
};

export default AppModeration;