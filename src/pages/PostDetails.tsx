
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApps } from '@/hooks/useApps';
import { findAppBySlug } from '@/utils/slugUtils';
import SocialPostCard from '@/components/profile/SocialPostCard';
import ProfileLayout from '@/components/profile/ProfileLayout';

const PostDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { apps, isLoading } = useApps();

  const app = slug ? findAppBySlug(apps, slug) : null;

  if (isLoading) {
    return (
      <ProfileLayout>
        <div className="animate-pulse">
          <div className="h-16 bg-white border-b border-gray-100"></div>
          <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/4"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </ProfileLayout>
    );
  }

  if (!app) {
    return (
      <ProfileLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-6">The post you're looking for doesn't exist.</p>
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Feed
              </Link>
            </Button>
          </div>
        </div>
      </ProfileLayout>
    );
  }

  return (
    <ProfileLayout>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-bold text-lg">Post</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Post Content */}
      <div className="max-w-2xl mx-auto">
        <SocialPostCard app={app} isDetailView={true} />
      </div>
    </ProfileLayout>
  );
};

export default PostDetails;
