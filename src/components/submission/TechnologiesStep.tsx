
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, X, Tag, Lightbulb } from 'lucide-react';

interface TechnologiesStepProps {
  formData: {
    technologies: string[];
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const TechnologiesStep: React.FC<TechnologiesStepProps> = ({ formData, updateFormData, onNext, onBack }) => {
  const [tagInput, setTagInput] = useState('');

  const popularTags = [
    'Responsive Design', 'Mobile Friendly', 'Dark Mode', 'Animations', 
    'Interactive', 'Real-time', 'Offline Support', 'Touch Friendly',
    'Fast Loading', 'Minimalist', 'Colorful', 'Professional',
    'Data Visualization', 'Social Features', 'User Authentication', 'Search'
  ];

  const addTag = (tag?: string) => {
    const tagToAdd = tag || tagInput.trim();
    if (tagToAdd && !formData.technologies.includes(tagToAdd)) {
      updateFormData({
        technologies: [...formData.technologies, tagToAdd]
      });
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    updateFormData({
      technologies: formData.technologies.filter(t => t !== tag)
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Add features & highlights</h2>
        <p className="text-lg text-gray-600">Help users discover what makes your app special</p>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Tag className="w-5 h-5 text-gray-700" />
            <span>App Features</span>
          </CardTitle>
          <CardDescription>
            Add tags that describe your app's features, design, and user experience
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-base font-medium">Add Feature Tag</Label>
            <div className="flex gap-2 mt-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="e.g., Mobile Friendly, Dark Mode, Real-time"
                className="text-base"
              />
              <Button type="button" onClick={() => addTag()} size="default">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {formData.technologies.length > 0 && (
            <div>
              <Label className="text-base font-medium">Selected Features</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.technologies.map(tag => (
                  <Badge key={tag} variant="secondary" className="flex items-center gap-1 text-sm py-1 px-3">
                    {tag}
                    <X 
                      className="w-3 h-3 cursor-pointer hover:text-red-500" 
                      onClick={() => removeTag(tag)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Lightbulb className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Popular Features</h4>
                <div className="flex flex-wrap gap-2">
                  {popularTags
                    .filter(tag => !formData.technologies.includes(tag))
                    .slice(0, 12)
                    .map(tag => (
                    <Button
                      key={tag}
                      variant="outline"
                      size="sm"
                      onClick={() => addTag(tag)}
                      className="text-xs h-7"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      {tag}
                    </Button>
                  ))}
                </div>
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
          Review & Submit
        </Button>
      </div>
    </div>
  );
};

export default TechnologiesStep;
