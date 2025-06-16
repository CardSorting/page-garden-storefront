
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, Palette, Wrench, Gamepad2, GraduationCap } from 'lucide-react';

interface AppDetailsStepProps {
  formData: {
    name: string;
    description: string;
    category: string;
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
}

const AppDetailsStep: React.FC<AppDetailsStepProps> = ({ formData, updateFormData, onNext }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { 
      value: 'Portfolio', 
      label: 'Portfolio & Personal', 
      description: 'Personal websites, portfolios, and blogs',
      icon: Smartphone
    },
    { 
      value: 'Productivity', 
      label: 'Productivity', 
      description: 'Tools and utilities for productivity',
      icon: Wrench
    },
    { 
      value: 'Utility', 
      label: 'Utility', 
      description: 'General purpose utilities and tools',
      icon: Palette
    },
    { 
      value: 'Game', 
      label: 'Games', 
      description: 'Interactive games and entertainment',
      icon: Gamepad2
    },
    { 
      value: 'Education', 
      label: 'Education', 
      description: 'Learning and educational resources',
      icon: GraduationCap
    }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'App name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description should be at least 20 characters';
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
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Tell us about your app</h2>
        <p className="text-lg text-gray-600">Help users discover what makes your app special</p>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>App Information</CardTitle>
          <CardDescription>
            Provide basic information about your application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="name" className="text-base font-medium">App Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => updateFormData({ name: e.target.value })}
              placeholder="Enter your app name"
              className={`mt-2 text-base ${errors.name ? "border-red-500" : ""}`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor="description" className="text-base font-medium">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => updateFormData({ description: e.target.value })}
              placeholder="Describe what your app does and what makes it unique..."
              rows={4}
              className={`mt-2 text-base ${errors.description ? "border-red-500" : ""}`}
            />
            <div className="flex justify-between items-center mt-1">
              {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
              <p className="text-gray-400 text-sm ml-auto">{formData.description.length}/500</p>
            </div>
          </div>

          <div>
            <Label className="text-base font-medium">Category</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              {categories.map(cat => {
                const IconComponent = cat.icon;
                return (
                  <div
                    key={cat.value}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                      formData.category === cat.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => updateFormData({ category: cat.value })}
                  >
                    <div className="flex items-center space-x-3">
                      <IconComponent className={`w-5 h-5 ${
                        formData.category === cat.value ? 'text-blue-600' : 'text-gray-400'
                      }`} />
                      <div>
                        <h4 className="font-medium text-gray-900">{cat.label}</h4>
                        <p className="text-sm text-gray-500">{cat.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end mt-8">
        <Button onClick={handleNext} size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default AppDetailsStep;
