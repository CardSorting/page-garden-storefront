
import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface BasicInfoStepProps {
  formData: {
    name: string;
    description: string;
    category: string;
  };
  updateFormData: (updates: any) => void;
  errors: Record<string, string>;
}

const BasicInfoStep: React.FC<BasicInfoStepProps> = ({ formData, updateFormData, errors }) => {
  const categories = [
    { value: 'Portfolio', label: 'Portfolio & Personal', description: 'Personal websites and portfolios' },
    { value: 'Productivity', label: 'Productivity', description: 'Tools and utilities for productivity' },
    { value: 'Utility', label: 'Utility', description: 'General purpose utilities and tools' },
    { value: 'Game', label: 'Games', description: 'Interactive games and entertainment' },
    { value: 'Education', label: 'Education', description: 'Learning and educational resources' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Tell us about your app</h3>
        <p className="text-gray-600">Help users discover what makes your app special</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-sm font-medium">App Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => updateFormData({ name: e.target.value })}
            placeholder="Enter your app name"
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <Label htmlFor="description" className="text-sm font-medium">Description *</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => updateFormData({ description: e.target.value })}
            placeholder="Describe what your app does and what makes it unique..."
            rows={4}
            className={errors.description ? "border-red-500" : ""}
          />
          <div className="flex justify-between items-center mt-1">
            {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
            <p className="text-gray-400 text-xs ml-auto">{formData.description.length}/500</p>
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium">Category</Label>
          <Select value={formData.category} onValueChange={(value) => updateFormData({ category: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat.value} value={cat.value}>
                  <div>
                    <div className="font-medium">{cat.label}</div>
                    <div className="text-xs text-gray-500">{cat.description}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoStep;
