
import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, X, AlertCircle } from 'lucide-react';

interface TechnologiesInfoStepProps {
  formData: {
    technologies: string[];
  };
  updateFormData: (updates: any) => void;
}

const TechnologiesInfoStep: React.FC<TechnologiesInfoStepProps> = ({ formData, updateFormData }) => {
  const [tagInput, setTagInput] = useState('');

  const addTechnology = () => {
    if (tagInput.trim() && !formData.technologies.includes(tagInput.trim())) {
      updateFormData({
        technologies: [...formData.technologies, tagInput.trim()]
      });
      setTagInput('');
    }
  };

  const removeTechnology = (tech: string) => {
    updateFormData({
      technologies: formData.technologies.filter(t => t !== tech)
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTechnology();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Add technologies</h3>
        <p className="text-gray-600">Help users find your app by adding relevant technologies</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label className="text-sm font-medium">Technologies Used</Label>
          <div className="flex gap-2">
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., React, TypeScript, Tailwind CSS"
            />
            <Button type="button" onClick={addTechnology} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {formData.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.technologies.map(tech => (
              <Badge key={tech} variant="secondary" className="flex items-center gap-1">
                {tech}
                <X 
                  className="w-3 h-3 cursor-pointer hover:text-red-500" 
                  onClick={() => removeTechnology(tech)}
                />
              </Badge>
            ))}
          </div>
        )}

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 mb-1">Review Guidelines</p>
                <ul className="text-blue-700 space-y-1">
                  <li>• Ensure your app is publicly accessible</li>
                  <li>• Repository should contain proper README</li>
                  <li>• App should be functional and bug-free</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TechnologiesInfoStep;
