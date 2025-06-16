
import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ExternalLink } from 'lucide-react';

interface RepositoryInfoStepProps {
  formData: {
    demo_url: string;
  };
  updateFormData: (updates: any) => void;
  errors: Record<string, string>;
}

const RepositoryInfoStep: React.FC<RepositoryInfoStepProps> = ({ formData, updateFormData, errors }) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Add your app link</h3>
        <p className="text-gray-600">Share the live URL where users can access your app</p>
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
      </div>
    </div>
  );
};

export default RepositoryInfoStep;
