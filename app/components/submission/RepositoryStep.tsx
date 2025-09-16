import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Github, ExternalLink, ArrowRight, CheckCircle, AlertCircle, Lightbulb, Link, Code, Eye } from 'lucide-react';

interface RepositoryStepProps {
  formData: {
    demo_url: string;
    github_url?: string;
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const RepositoryStep: React.FC<RepositoryStepProps> = ({ 
  formData, 
  updateFormData, 
  onNext, 
  onBack 
}) => {
  const [demoUrlError, setDemoUrlError] = useState('');
  const [githubUrlError, setGithubUrlError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const validateGitHubUrl = (url: string): boolean => {
    if (!url) return true; // Optional field
    return url.includes('github.com') && validateUrl(url);
  };

  // Real-time validation
  useEffect(() => {
    if (formData.demo_url && !validateUrl(formData.demo_url)) {
      setDemoUrlError('Please enter a valid URL (include https://)');
    } else {
      setDemoUrlError('');
    }
  }, [formData.demo_url]);

  useEffect(() => {
    if (formData.github_url && !validateGitHubUrl(formData.github_url)) {
      setGithubUrlError('Please enter a valid GitHub repository URL');
    } else {
      setGithubUrlError('');
    }
  }, [formData.github_url]);

  const isValid = formData.demo_url && !demoUrlError && !githubUrlError;

  const handleNext = () => {
    if (isValid) {
      onNext();
    }
  };

  const getDomainFromUrl = (url: string): string => {
    try {
      const domain = new URL(url).hostname;
      return domain.replace('www.', '');
    } catch {
      return '';
    }
  };

  const getUrlPreview = (url: string) => {
    if (!url || !validateUrl(url)) return null;
    
    const domain = getDomainFromUrl(url);
    const isSecure = url.startsWith('https://');
    
    return (
      <div className="flex items-center space-x-2 mt-2 p-2 bg-gray-50 rounded-lg border">
        <div className={`w-2 h-2 rounded-full ${isSecure ? 'bg-green-500' : 'bg-amber-500'}`} />
        <span className="text-sm text-gray-600 truncate">{domain}</span>
        {isSecure && <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">Secure</Badge>}
      </div>
    );
  };

  const popularPlatforms = [
    { name: 'Vercel', domain: 'vercel.app', icon: '▲', color: 'from-black to-gray-800' },
    { name: 'Netlify', domain: 'netlify.app', icon: '◆', color: 'from-teal-500 to-cyan-500' },
    { name: 'GitHub Pages', domain: 'github.io', icon: '🐙', color: 'from-gray-700 to-gray-900' },
    { name: 'Heroku', domain: 'herokuapp.com', icon: '🟣', color: 'from-purple-600 to-purple-800' },
    { name: 'Firebase', domain: 'web.app', icon: '🔥', color: 'from-orange-500 to-red-500' },
    { name: 'Surge', domain: 'surge.sh', icon: '⚡', color: 'from-green-500 to-emerald-500' }
  ];

  const detectedPlatform = formData.demo_url ? 
    popularPlatforms.find(p => formData.demo_url.includes(p.domain)) : null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">App URLs & Repository</h2>
            <p className="text-gray-600">Where can users find and try your app? Repository sharing is completely optional.</p>
          </div>
        </div>
      </div>

      {/* Demo URL Section */}
      <Card className={`transition-all duration-300 ${focusedField === 'demo' ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'}`}>
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <div>
              <Label htmlFor="demo_url" className="text-lg font-semibold text-gray-900">
                Live Demo URL *
              </Label>
              <p className="text-sm text-gray-500">Where users can try your app live</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="relative">
              <Input
                id="demo_url"
                type="url"
                placeholder="https://your-app.vercel.app"
                value={formData.demo_url}
                onChange={(e) => updateFormData({ demo_url: e.target.value })}
                onFocus={() => setFocusedField('demo')}
                onBlur={() => setFocusedField(null)}
                className={`text-lg h-12 pl-12 transition-all duration-200 ${
                  demoUrlError ? 'border-red-300 focus:border-red-500' : 'focus:border-blue-500'
                }`}
              />
              <Globe className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              {formData.demo_url && validateUrl(formData.demo_url) && (
                <a
                  href={formData.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500 hover:text-blue-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
            
            <div className="flex justify-between items-start">
              <div className="flex-1">
                {demoUrlError ? (
                  <p className="text-red-500 text-sm flex items-center space-x-1">
                    <AlertCircle className="w-4 h-4" />
                    <span>{demoUrlError}</span>
                  </p>
                ) : formData.demo_url && validateUrl(formData.demo_url) ? (
                  <div className="space-y-2">
                    <p className="text-green-600 text-sm flex items-center space-x-1">
                      <CheckCircle className="w-4 h-4" />
                      <span>Valid URL</span>
                    </p>
                    {getUrlPreview(formData.demo_url)}
                    {detectedPlatform && (
                      <div className="flex items-center space-x-2">
                        <div className={`w-6 h-6 bg-gradient-to-br ${detectedPlatform.color} rounded flex items-center justify-center text-white text-xs`}>
                          {detectedPlatform.icon}
                        </div>
                        <span className="text-sm text-gray-600">Hosted on {detectedPlatform.name}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Lightbulb className="w-4 h-4" />
                    <span className="text-sm">Enter the URL where your app is deployed and accessible</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Popular Platforms */}
      {!formData.demo_url && (
        <Card className="bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Link className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">Popular Hosting Platforms</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {popularPlatforms.map((platform, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                  <div className={`w-8 h-8 bg-gradient-to-br ${platform.color} rounded-lg flex items-center justify-center text-white text-sm`}>
                    {platform.icon}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{platform.name}</p>
                    <p className="text-xs text-gray-500">{platform.domain}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Optional Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-sm font-bold">i</span>
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Repository sharing is completely optional</h4>
            <p className="text-sm text-blue-700">
              Only link your repository if you're interested in open source contributions and want the developer community to collaborate on your project. Many successful apps don't share their source code.
            </p>
          </div>
        </div>
      </div>

      {/* GitHub Repository Section */}
      <Card className={`transition-all duration-300 ${focusedField === 'github' ? 'ring-2 ring-gray-500 shadow-lg' : 'hover:shadow-md'}`}>
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex items-center justify-center">
              <Github className="w-5 h-5 text-white" />
            </div>
            <div>
              <Label htmlFor="github_url" className="text-lg font-semibold text-gray-900">
                GitHub Repository (Completely Optional)
              </Label>
              <p className="text-sm text-gray-500">Only share if you want open source contributions and community collaboration</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="relative">
              <Input
                id="github_url"
                type="url"
                placeholder="https://github.com/username/repository"
                value={formData.github_url || ''}
                onChange={(e) => updateFormData({ github_url: e.target.value })}
                onFocus={() => setFocusedField('github')}
                onBlur={() => setFocusedField(null)}
                className={`text-lg h-12 pl-12 transition-all duration-200 ${
                  githubUrlError ? 'border-red-300 focus:border-red-500' : 'focus:border-gray-500'
                }`}
              />
              <Github className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              {formData.github_url && validateGitHubUrl(formData.github_url) && (
                <a
                  href={formData.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
            
            <div className="flex justify-between items-center">
              {githubUrlError ? (
                <p className="text-red-500 text-sm flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>{githubUrlError}</span>
                </p>
              ) : formData.github_url && validateGitHubUrl(formData.github_url) ? (
                <div className="space-y-2">
                  <p className="text-green-600 text-sm flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Valid GitHub URL</span>
                  </p>
                  {getUrlPreview(formData.github_url)}
                </div>
              ) : formData.github_url ? (
                <p className="text-amber-600 text-sm flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>Please enter a valid GitHub repository URL</span>
                </p>
              ) : (
                <div className="flex items-center space-x-2 text-gray-500">
                  <Code className="w-4 h-4" />
                  <span className="text-sm">Optional: Only share if you want open source collaboration</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits of Adding GitHub */}
      {!formData.github_url && (
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Github className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Open Source Benefits (Completely Optional)</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">For Developers</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Learn from your code</li>
                  <li>• Contribute to your project</li>
                  <li>• Fork and build upon your work</li>
                  <li>• Report issues and bugs</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">For You (If You Want It)</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Receive community contributions</li>
                  <li>• Get feedback from other developers</li>
                  <li>• Build an open source reputation</li>
                  <li>• Connect with potential collaborators</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="px-8 py-3 h-auto"
        >
          Back
        </Button>
        
        <Button 
          onClick={handleNext}
          disabled={!isValid}
          className={`px-8 py-3 h-auto transition-all duration-300 ${
            isValid
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          <span className="flex items-center space-x-2">
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </Button>
      </div>

      {/* Progress Indicator */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full border border-gray-200">
          <div className={`w-2 h-2 rounded-full transition-colors ${isValid ? 'bg-green-500' : 'bg-gray-300'}`} />
          <span className="text-sm text-gray-600">
            {isValid ? 'Ready to continue' : 'Demo URL is required to continue'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RepositoryStep;
