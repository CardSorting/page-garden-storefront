
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, ExternalLink, AlertCircle } from 'lucide-react';

interface RepositoryStepProps {
  formData: {
    github_url: string;
    demo_url: string;
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const RepositoryStep: React.FC<RepositoryStepProps> = ({ formData, updateFormData, onNext, onBack }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.github_url.trim()) {
      newErrors.github_url = 'GitHub repository URL is required';
    } else if (!formData.github_url.includes('github.com')) {
      newErrors.github_url = 'Please enter a valid GitHub URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Connect your repository</h2>
        <p className="text-lg text-gray-600">Link your GitHub repository and live demo</p>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Github className="w-5 h-5 text-gray-700" />
            <span>Repository Details</span>
          </CardTitle>
          <CardDescription>
            Provide links to your source code and live application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="github_url" className="text-base font-medium flex items-center gap-2">
              <Github className="w-4 h-4 text-gray-600" />
              GitHub Repository URL *
            </Label>
            <Input
              id="github_url"
              value={formData.github_url}
              onChange={(e) => updateFormData({ github_url: e.target.value })}
              placeholder="https://github.com/username/repository"
              className={`mt-2 text-base ${errors.github_url ? "border-red-500" : ""}`}
            />
            {errors.github_url && <p className="text-red-500 text-sm mt-1">{errors.github_url}</p>}
            <p className="text-sm text-gray-500 mt-1">
              We'll use this to fetch repository information and stats
            </p>
          </div>

          <div>
            <Label htmlFor="demo_url" className="text-base font-medium flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-gray-600" />
              Live Demo URL (optional)
            </Label>
            <Input
              id="demo_url"
              value={formData.demo_url}
              onChange={(e) => updateFormData({ demo_url: e.target.value })}
              placeholder="https://username.github.io/repository"
              className="mt-2 text-base"
            />
            <p className="text-sm text-gray-500 mt-1">
              If not provided, we'll use your GitHub repository URL
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <h4 className="font-medium text-blue-900 mb-2">Repository Requirements</h4>
                <ul className="text-blue-700 space-y-1">
                  <li>• Repository must be public</li>
                  <li>• Include a comprehensive README file</li>
                  <li>• App should be deployed and accessible</li>
                  <li>• Code should be well-documented</li>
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
        <Button onClick={handleNext} size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default RepositoryStep;
