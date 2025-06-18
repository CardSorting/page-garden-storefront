import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Globe } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/AuthContext';
import { useApps } from '@/hooks/useApps';
import { toast } from "@/hooks/use-toast";
import AppDetailsStep from '@/components/submission/AppDetailsStep';
import RepositoryStep from '@/components/submission/RepositoryStep';
import MediaStep from '@/components/submission/MediaStep';
import TechnologiesStep from '@/components/submission/TechnologiesStep';
import ReviewStep from '@/components/submission/ReviewStep';

const SubmitApp = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createApp, isCreating } = useApps();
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

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!user) {
      navigate('/auth?redirect=/submit-app');
    }
  }, [user, navigate]);

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep === 1) {
      navigate('/');
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    createApp({
      name: formData.name,
      description: formData.description,
      category: formData.category,
      github_url: formData.github_url || formData.demo_url, // Use github_url if provided, fallback to demo_url
      demo_url: formData.demo_url,
      technologies: formData.technologies,
      screenshots: formData.screenshots,
      icon_url: formData.icon_url || null,
      youtube_url: formData.youtube_url || null,
      stars: 0,
      forks: 0,
      image_url: formData.screenshots[0] || null, // Use first screenshot as main image
      media_urls: {
        youtube_url: formData.youtube_url || null
      }
    });

    toast({
      title: "App Submitted!",
      description: "Your app has been successfully submitted and is now live in the store.",
    });

    navigate('/');
  };

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  if (!user) return null;

  const steps = [
    { number: 1, title: "App Details", component: AppDetailsStep },
    { number: 2, title: "App URL", component: RepositoryStep },
    { number: 3, title: "Media", component: MediaStep },
    { number: 4, title: "Features", component: TechnologiesStep },
    { number: 5, title: "Review", component: ReviewStep }
  ];

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={handleBack} className="p-2">
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Submit Your App
                </h1>
              </div>
            </div>
            
            <div className="text-sm text-gray-500">
              Step {currentStep} of {steps.length}
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step.number <= currentStep 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step.number}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    step.number <= currentStep ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-4 rounded ${
                    step.number < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CurrentStepComponent
          formData={formData}
          updateFormData={updateFormData}
          onNext={handleNext}
          onBack={handleBack}
          onSubmit={handleSubmit}
          isSubmitting={isCreating}
        />
      </main>
    </div>
  );
};

export default SubmitApp;
