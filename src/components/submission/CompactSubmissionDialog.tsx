
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload } from 'lucide-react';
import StepIndicator from './StepIndicator';
import BasicInfoStep from './BasicInfoStep';
import RepositoryInfoStep from './RepositoryInfoStep';
import TechnologiesInfoStep from './TechnologiesInfoStep';
import MediaUploader from '@/components/media/MediaUploader';
import { validateStep } from './ValidationUtils';

interface CompactSubmissionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (appData: any) => void;
  isSubmitting: boolean;
}

const CompactSubmissionDialog: React.FC<CompactSubmissionDialogProps> = ({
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
    demo_url: '',
    github_url: '',
    technologies: [] as string[],
    screenshots: [] as string[],
    icon_url: '',
    youtube_url: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateFormData = (updates: any) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    const validation = validateStep(currentStep, formData);
    setErrors(validation.errors);
    
    if (validation.isValid) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = () => {
    const validation = validateStep(4, formData);
    setErrors(validation.errors);
    
    if (validation.isValid) {
      onSubmit({
        name: formData.name,
        description: formData.description,
        category: formData.category,
        github_url: formData.github_url || formData.demo_url, // Use github_url if provided, fallback to demo_url
        demo_url: formData.demo_url,
        technologies: formData.technologies,
        screenshots: formData.screenshots,
        icon_url: formData.icon_url || null,
        youtube_url: formData.youtube_url || null,
        image_url: formData.screenshots[0] || null,
        media_urls: {
          youtube_url: formData.youtube_url || null
        }
      });
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        category: 'Portfolio',
        demo_url: '',
        github_url: '',
        technologies: [],
        screenshots: [],
        icon_url: '',
        youtube_url: ''
      });
      setCurrentStep(1);
      setErrors({});
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep 
            formData={formData} 
            updateFormData={updateFormData} 
            errors={errors}
          />
        );
      case 2:
        return (
          <RepositoryInfoStep 
            formData={formData} 
            updateFormData={updateFormData} 
            errors={errors}
          />
        );
      case 3:
        return (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h4 className="text-md font-medium mb-2">Add Screenshots & Media (Optional)</h4>
              <p className="text-sm text-gray-600">Upload screenshots, icon, or add a demo video</p>
            </div>
            <MediaUploader
              onMediaChange={updateFormData}
              maxFiles={3}
              allowIcon={true}
              allowYouTube={true}
              existingMedia={{
                screenshots: formData.screenshots,
                icon_url: formData.icon_url,
                youtube_url: formData.youtube_url
              }}
            />
          </div>
        );
      case 4:
        return (
          <TechnologiesInfoStep 
            formData={formData} 
            updateFormData={updateFormData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Upload className="w-5 h-5 text-blue-600" />
            Submit Your App
          </DialogTitle>
          <DialogDescription>
            Add your web app to our community showcase
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          <StepIndicator currentStep={currentStep} totalSteps={4} />
          {renderCurrentStep()}
        </div>

        <div className="flex justify-between pt-6 border-t">
          <Button 
            variant="outline" 
            onClick={() => currentStep === 1 ? onOpenChange(false) : setCurrentStep(currentStep - 1)}
          >
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </Button>
          
          <Button 
            onClick={currentStep === 4 ? handleSubmit : handleNext}
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isSubmitting ? "Submitting..." : currentStep === 4 ? "Submit App" : "Continue"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CompactSubmissionDialog;
