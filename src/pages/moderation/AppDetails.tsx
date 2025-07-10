import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { DataSafety, Tables } from '@/types/supabase';

type AppWithProfile = Tables<'apps'> & {
  owner: Tables<'profiles'> | null;
};

const fetchApp = async (appId: string): Promise<AppWithProfile> => {
  // First fetch the app
  const { data: appData, error: appError } = await supabase
    .from('apps')
    .select('*, long_description, data_safety')
    .eq('id', appId)
    .single();

  if (appError) {
    console.error('Error fetching app:', appError);
    throw new Error(appError.message);
  }

  // Then fetch the owner profile
  const { data: profileData, error: profileError } = await supabase
    .from('profiles')
    .select('id, username, full_name, avatar_url')
    .eq('id', appData.user_id)
    .single();

  if (profileError) {
    console.error('Error fetching profile:', profileError);
    // Don't throw error, just continue without profile data
  }

  // Combine the data
  return {
    ...appData,
    owner: profileData
  } as AppWithProfile;
};

const AppDetailsPage = () => {
  const { appId } = useParams<{ appId: string }>();
  const { data: app, isLoading, error } = useQuery({
    queryKey: ['app', appId],
    queryFn: () => fetchApp(appId!),
    enabled: !!appId,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading app details</div>;
  }

  if (!app) {
    return <div>App not found</div>;
  }

  const dataSafety = app.data_safety as unknown as DataSafety | null;
  const ownerName = app.owner?.full_name || app.owner?.username || 'Anonymous';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Button asChild variant="ghost" size="sm">
                <Link to="/moderation/apps">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to App Moderation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{app.name}</CardTitle>
            <p className="text-sm text-gray-500">
              Submitted by {ownerName} on {format(new Date(app.created_at!), 'PPP')}
            </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <img src={app.image_url || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop'} alt={app.name} className="w-full h-64 object-cover rounded-lg" />
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p>{app.description}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Long Description</h3>
                  <p>{app.long_description || 'Not provided'}</p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <h3 className="font-semibold mb-2">Category</h3>
                  <p>{app.category}</p>
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {app.technologies?.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Data Safety</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <p>Collects Data: {dataSafety?.collects_data ? 'Yes' : 'No'}</p>
                  {dataSafety?.collects_data && (
                    <>
                      <p>Data Collected: {dataSafety.data_collected?.join(', ') || 'None'}</p>
                      <p>Data Shared: {dataSafety.data_shared?.join(', ') || 'None'}</p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetailsPage;
