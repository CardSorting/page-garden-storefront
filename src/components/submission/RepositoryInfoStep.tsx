
import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ExternalLink, Github } from 'lucide-react';

interface RepositoryInfoStepProps {
  formData: {
    demo_url: string;
    github_url?: string;
  };
  updateFormData: (updates: any) => void;
  errors: Record<string, string>;
}

const RepositoryInfoStep: React.FC<RepositoryInfoStepProps> = ({ formData, updateFormData, errors }) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Add your app links</h3>
        <p className="text-gray-600">Share the live URL and optionally your source code repository</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="demo_url" className="text-sm font-medium flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            Live App URL *
          </Label>
          <Input
            id="demo_url"
            value={formData.demo_url}
            onChange={(e) => updateFormData({ demo_url: e.target.value })}
            placeholder="https://myawesomeapp.com"
            className={errors.demo_url ? "border-red-500" : ""}
          />
          {errors.demo_url && <p className="text-red-500 text-xs mt-1">{errors.demo_url}</p>}
          <p className="text-xs text-gray-500 mt-1">This is where users will go to try your app</p>
        </div>

        <div>
          <Label htmlFor="github_url" className="text-sm font-medium flex items-center gap-2">
            <Github className="w-4 h-4" />
            GitHub Repository URL (Optional)
          </Label>
          <Input
            id="github_url"
            value={formData.github_url || ''}
            onChange={(e) => updateFormData({ github_url: e.target.value })}
            placeholder="https://github.com/username/repo"
            className={errors.github_url ? "border-red-500" : ""}
          />
          {errors.github_url && <p className="text-red-500 text-xs mt-1">{errors.github_url}</p>}
          <p className="text-xs text-gray-500 mt-1">Link to your source code repository for developers to explore</p>
        </div>
      </div>
    </div>
  );
};

export default RepositoryInfoStep;
