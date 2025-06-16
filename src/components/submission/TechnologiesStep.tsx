
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, X, Code, Lightbulb } from 'lucide-react';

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

  const popularTechs = [
    'React', 'Vue.js', 'Angular', 'JavaScript', 'TypeScript',
    'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'Node.js',
    'Python', 'Java', 'C++', 'PHP', 'Ruby'
  ];

  const addTechnology = (tech?: string) => {
    const techToAdd = tech || tagInput.trim();
    if (techToAdd && !formData.technologies.includes(techToAdd)) {
      updateFormData({
        technologies: [...formData.technologies, techToAdd]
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
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Add technologies</h2>
        <p className="text-lg text-gray-600">Help users find your app by adding relevant technologies</p>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Code className="w-5 h-5 text-gray-700" />
            <span>Technologies Used</span>
          </CardTitle>
          <CardDescription>
            Add the programming languages, frameworks, and tools you used
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-base font-medium">Add Technology</Label>
            <div className="flex gap-2 mt-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="e.g., React, TypeScript, Tailwind CSS"
                className="text-base"
              />
              <Button type="button" onClick={() => addTechnology()} size="default">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {formData.technologies.length > 0 && (
            <div>
              <Label className="text-base font-medium">Selected Technologies</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.technologies.map(tech => (
                  <Badge key={tech} variant="secondary" className="flex items-center gap-1 text-sm py-1 px-3">
                    {tech}
                    <X 
                      className="w-3 h-3 cursor-pointer hover:text-red-500" 
                      onClick={() => removeTechnology(tech)}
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
                <h4 className="font-medium text-gray-900 mb-2">Popular Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {popularTechs
                    .filter(tech => !formData.technologies.includes(tech))
                    .slice(0, 10)
                    .map(tech => (
                    <Button
                      key={tech}
                      variant="outline"
                      size="sm"
                      onClick={() => addTechnology(tech)}
                      className="text-xs h-7"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      {tech}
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
