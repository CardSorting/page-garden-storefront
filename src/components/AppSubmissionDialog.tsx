
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Github, ExternalLink, Plus, X, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from "@/hooks/use-toast";

interface AppSubmissionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (appData: any) => void;
  isSubmitting: boolean;
}

const AppSubmissionDialog: React.FC<AppSubmissionDialogProps> = ({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Portfolio',
    github_url: '',
    demo_url: '',
    technologies: [] as string[],
    tagInput: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { value: 'Portfolio', label: 'Portfolio & Personal', description: 'Personal websites and portfolios' },
    { value: 'Productivity', label: 'Productivity', description: 'Tools and utilities for productivity' },
    { value: 'Utility', label: 'Utility', description: 'General purpose utilities and tools' },
    { value: 'Game', label: 'Games', description: 'Interactive games and entertainment' },
    { value: 'Education', label: 'Education', description: 'Learning and educational resources' }
  ];

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'App name is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (formData.description.length < 20) newErrors.description = 'Description should be at least 20 characters';
    }

    if (step === 2) {
      if (!formData.github_url.trim()) newErrors.github_url = 'GitHub repository URL is required';
      if (!formData.github_url.includes('github.com')) newErrors.github_url = 'Please enter a valid GitHub URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = () => {
    if (validateStep(3)) {
      onSubmit({
        name: formData.name,
        description: formData.description,
        category: formData.category,
        github_url: formData.github_url,
        demo_url: formData.demo_url || formData.github_url,
        technologies: formData.technologies
      });
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        category: 'Portfolio',
        github_url: '',
        demo_url: '',
        technologies: [],
        tagInput: ''
      });
      setCurrentStep(1);
      setErrors({});
    }
  };

  const addTechnology = () => {
    if (formData.tagInput.trim() && !formData.technologies.includes(formData.tagInput.trim())) {
      setFormData({
        ...formData,
        technologies: [...formData.technologies, formData.tagInput.trim()],
        tagInput: ''
      });
    }
  };

  const removeTechnology = (tech: string) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter(t => t !== tech)
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTechnology();
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
          </div>
          {step < 3 && (
            <div className={`w-12 h-1 mx-2 ${
              step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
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
            onChange={(e) => setFormData({...formData, name: e.target.value})}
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
            onChange={(e) => setFormData({...formData, description: e.target.value})}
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
          <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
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

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Connect your repository</h3>
        <p className="text-gray-600">Link your GitHub repository and live demo</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="github_url" className="text-sm font-medium flex items-center gap-2">
            <Github className="w-4 h-4" />
            GitHub Repository URL *
          </Label>
          <Input
            id="github_url"
            value={formData.github_url}
            onChange={(e) => setFormData({...formData, github_url: e.target.value})}
            placeholder="https://github.com/username/repository"
            className={errors.github_url ? "border-red-500" : ""}
          />
          {errors.github_url && <p className="text-red-500 text-xs mt-1">{errors.github_url}</p>}
        </div>

        <div>
          <Label htmlFor="demo_url" className="text-sm font-medium flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            Live Demo URL (optional)
          </Label>
          <Input
            id="demo_url"
            value={formData.demo_url}
            onChange={(e) => setFormData({...formData, demo_url: e.target.value})}
            placeholder="https://username.github.io/repository"
          />
          <p className="text-xs text-gray-500 mt-1">If not provided, we'll use your GitHub repository URL</p>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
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
              value={formData.tagInput}
              onChange={(e) => setFormData({...formData, tagInput: e.target.value})}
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Upload className="w-5 h-5 text-blue-600" />
            Submit Your App
          </DialogTitle>
          <DialogDescription>
            Add your static web app to our community showcase
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          {renderStepIndicator()}
          
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>

        <div className="flex justify-between pt-6 border-t">
          <Button 
            variant="outline" 
            onClick={() => currentStep === 1 ? onOpenChange(false) : setCurrentStep(currentStep - 1)}
          >
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </Button>
          
          <Button 
            onClick={currentStep === 3 ? handleSubmit : handleNext}
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isSubmitting ? "Submitting..." : currentStep === 3 ? "Submit App" : "Continue"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppSubmissionDialog;
