
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Github, Star, GitFork, ExternalLink } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface GitHubCardProps {
  app: App;
}

export const GitHubCard: React.FC<GitHubCardProps> = ({ app }) => {
  if (!app.github_url) {
    return null;
  }

  // Extract repository name from GitHub URL
  const getRepoName = (url: string) => {
    try {
      const parts = url.split('/');
      const owner = parts[parts.length - 2];
      const repo = parts[parts.length - 1];
      return `${owner}/${repo}`;
    } catch {
      return 'Repository';
    }
  };

  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-200">
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Github className="w-6 h-6 text-gray-700" />
            <h3 className="text-xl font-bold text-gray-900">Source Code</h3>
          </div>
          <Button asChild size="sm" variant="outline" className="hover:bg-gray-50">
            <a 
              href={app.github_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View on GitHub</span>
            </a>
          </Button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="text-gray-600 font-medium">Repository:</span>
            <span className="text-gray-900 font-mono text-sm">{getRepoName(app.github_url)}</span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4" />
              <span>{app.stars || 0} stars</span>
            </div>
            <div className="flex items-center space-x-1">
              <GitFork className="w-4 h-4" />
              <span>{app.forks || 0} forks</span>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm">
            Explore the source code, contribute to the project, or fork it to create your own version.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
