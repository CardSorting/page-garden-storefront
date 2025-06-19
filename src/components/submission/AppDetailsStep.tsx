
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface AppDetailsStepProps {
  formData: {
    name: string;
    description: string;
    category: string;
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const AppDetailsStep: React.FC<AppDetailsStepProps> = ({ formData, updateFormData, onNext, onBack }) => {
  const categories = [
    'Portfolio',
    'Productivity', 
    'Utility',
    'Game',
    'Education',
    'AI & ML',
    'Bots & More',
    'Tools',
    'Communication',
    'Entertainment',
    'Art & Design'
  ];

  const handleNext = () => {
    if (formData.name && formData.description && formData.category) {
      onNext();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>App Details</CardTitle>
        <CardDescription>
          Tell us about your app - what it does and what category it belongs in
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">App Name *</Label>
          <Input
            id="name"
            placeholder="My Awesome App"
            value={formData.name}
            onChange={(e) => updateFormData({ name: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>
          <Textarea
            id="description"
            placeholder="Describe what your app does, its key features, and who it's for..."
            value={formData.description}
            onChange={(e) => updateFormData({ description: e.target.value })}
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <Select value={formData.category} onValueChange={(value) => updateFormData({ category: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button 
            onClick={handleNext}
            disabled={!formData.name || !formData.description || !formData.category}
          >
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AppDetailsStep;
