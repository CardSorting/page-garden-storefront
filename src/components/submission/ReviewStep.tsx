
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Github, ExternalLink, Tag, FileText, FolderOpen } from 'lucide-react';

interface ReviewStepProps {
  formData: {
    name: string;
    description: string;
    category: string;
    github_url: string;
    demo_url: string;
    technologies: string[];
  };
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

const ReviewStep: React.FC<ReviewStepProps> = ({ formData, onBack, onSubmit, isSubmitting }) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Review your submission</h2>
        <p className="text-lg text-gray-600">Make sure everything looks good before publishing</p>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span>App Listing Preview</span>
          </CardTitle>
          <CardDescription>
            This is how your app will appear in the store
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <FileText className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">App Information</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div>
                <h4 className="font-medium text-gray-900 text-lg">{formData.name}</h4>
                <Badge variant="secondary" className="mt-1">{formData.category}</Badge>
              </div>
              <p className="text-gray-700">{formData.description}</p>
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center space-x-3 mb-3">
              <FolderOpen className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">Repository Links</h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Github className="w-4 h-4 text-gray-600" />
                <span className="font-medium">GitHub:</span>
                <a 
                  href={formData.github_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  {formData.github_url}
                </a>
              </div>
              {formData.demo_url && (
                <div className="flex items-center space-x-2 text-sm">
                  <ExternalLink className="w-4 h-4 text-gray-600" />
                  <span className="font-medium">Demo:</span>
                  <a 
                    href={formData.demo_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    {formData.demo_url}
                  </a>
                </div>
              )}
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center space-x-3 mb-3">
              <Tag className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">Features & Highlights</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.technologies.map(feature => (
                <Badge key={feature} variant="outline" className="text-sm">
                  {feature}
                </Badge>
              ))}
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <h4 className="font-medium text-green-900 mb-1">Ready to Publish</h4>
                <p className="text-green-700">
                  Your app will be immediately available in the store once you submit it. 
                  Users will be able to discover, view, and access your application.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onBack} size="lg" className="px-8">
          Back
        </Button>
        <Button 
          onClick={onSubmit} 
          size="lg" 
          className="bg-green-600 hover:bg-green-700 px-8"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Publishing..." : "Publish App"}
        </Button>
      </div>
    </div>
  );
};

export default ReviewStep;
