
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, AlertCircle, Github } from 'lucide-react';

interface RepositoryStepProps {
  formData: {
    demo_url: string;
    github_url?: string;
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const RepositoryStep: React.FC<RepositoryStepProps> = ({ formData, updateFormData, onNext, onBack }) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Add your app links</h2>
        <p className="text-lg text-gray-600">Share the live URL and optionally your source code repository</p>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ExternalLink className="w-5 h-5 text-gray-700" />
            <span>App Links</span>
          </CardTitle>
          <CardDescription>
            Provide links where users can access your app and view the source code
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="demo_url" className="text-base font-medium flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-gray-600" />
              Live App URL *
            </Label>
            <Input
              id="demo_url"
              value={formData.demo_url}
              onChange={(e) => updateFormData({ demo_url: e.target.value })}
              placeholder="https://myawesomeapp.com"
              className="mt-2 text-base"
            />
            <p className="text-sm text-gray-500 mt-1">
              This is where users will go to try your app
            </p>
          </div>

          <div>
            <Label htmlFor="github_url" className="text-base font-medium flex items-center gap-2">
              <Github className="w-4 h-4 text-gray-600" />
              GitHub Repository URL (Optional)
            </Label>
            <Input
              id="github_url"
              value={formData.github_url || ''}
              onChange={(e) => updateFormData({ github_url: e.target.value })}
              placeholder="https://github.com/username/repo"
              className="mt-2 text-base"
            />
            <p className="text-sm text-gray-500 mt-1">
              Link to your source code repository for developers to explore
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <h4 className="font-medium text-blue-900 mb-2">App Requirements</h4>
                <ul className="text-blue-700 space-y-1">
                  <li>• App should be publicly accessible</li>
                  <li>• Should work well on desktop and mobile</li>
                  <li>• Provide a good user experience</li>
                  <li>• Be family-friendly and appropriate</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onBack} size="lg" className="px-8">
          Back
        </Button>
        <Button onClick={onNext} size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default RepositoryStep;
