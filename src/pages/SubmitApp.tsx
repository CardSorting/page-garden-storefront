import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Globe, Save, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/AuthContext';
import { useApps } from '@/hooks/useApps';
import { toast } from "@/hooks/use-toast";
import { useIsMobile } from '@/hooks/use-mobile';
import AppDetailsStep from '@/components/submission/AppDetailsStep';
import RepositoryStep from '@/components/submission/RepositoryStep';
import MediaStep from '@/components/submission/MediaStep';
import TechnologiesStep from '@/components/submission/TechnologiesStep';
import ReviewStep from '@/components/submission/ReviewStep';

const SubmitApp = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createApp, isCreating } = useApps();
  const isMobile = useIsMobile();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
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

  // Auto-save functionality
  useEffect(() => {
    const saveData = () => {
      if (formData.name || formData.description || formData.demo_url) {
        localStorage.setItem('submitApp_draft', JSON.stringify({
          ...formData,
          currentStep,
          timestamp: new Date().toISOString()
        }));
        setLastSaved(new Date());
      }
    };

    const timeoutId = setTimeout(saveData, 2000);
    return () => clearTimeout(timeoutId);
  }, [formData, currentStep]);

  // Load saved draft on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('submitApp_draft');
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        const draftAge = new Date().getTime() - new Date(draft.timestamp).getTime();
        
        // Only restore if draft is less than 24 hours old
        if (draftAge < 24 * 60 * 60 * 1000) {
          setFormData(draft);
          setCurrentStep(draft.currentStep || 1);
          toast({
            title: "Draft restored",
            description: "Your previous work has been restored.",
          });
        }
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/auth?redirect=/submit-app');
    }
  }, [user, navigate]);

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.name && formData.description && formData.category);
      case 2:
        return !!(formData.demo_url);
      case 3:
        return true; // Media is optional
      case 4:
        return formData.technologies.length > 0;
      case 5:
        return true; // Review step
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep === 1) {
      navigate('/');
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (step: number) => {
    if (step <= currentStep || completedSteps.has(step - 1)) {
      setCurrentStep(step);
    }
  };

  const handleSubmit = async () => {
    try {
      await createApp({
        name: formData.name,
        description: formData.description,
        category: formData.category,
        github_url: formData.github_url || formData.demo_url,
        demo_url: formData.demo_url,
        technologies: formData.technologies,
        screenshots: formData.screenshots,
        icon_url: formData.icon_url || null,
        youtube_url: formData.youtube_url || null,
        stars: 0,
        forks: 0,
        image_url: formData.screenshots[0] || null,
        media_urls: {
          youtube_url: formData.youtube_url || null
        }
      });

      // Clear saved draft
      localStorage.removeItem('submitApp_draft');

      toast({
        title: "🎉 App Submitted Successfully!",
        description: "Your app is now live in the store and ready for the community to discover.",
      });

      navigate('/');
    } catch (error) {
      toast({
        title: "Submission failed",
        description: "There was an error submitting your app. Please try again.",
        variant: "destructive"
      });
    }
  };

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  if (!user) return null;

  const steps = [
    { number: 1, title: "App Details", subtitle: "Name & description", component: AppDetailsStep, icon: "📝" },
    { number: 2, title: "App URL", subtitle: "Demo & repository", component: RepositoryStep, icon: "🔗" },
    { number: 3, title: "Media", subtitle: "Screenshots & videos", component: MediaStep, icon: "📸" },
    { number: 4, title: "Features", subtitle: "Technologies used", component: TechnologiesStep, icon: "⚡" },
    { number: 5, title: "Review", subtitle: "Final preview", component: ReviewStep, icon: "👀" }
  ];

  const CurrentStepComponent = steps[currentStep - 1].component;
  const currentStepValid = validateStep(currentStep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
      {/* Enhanced Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={handleBack} 
                className="p-2 hover:bg-white/60 transition-all duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Submit Your App
                  </h1>
                  <p className="text-sm text-gray-500">Share your creation with the world</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {lastSaved && (
                <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-500">
                  <Save className="w-4 h-4" />
                  <span>Saved {lastSaved.toLocaleTimeString()}</span>
                </div>
              )}
              <div className="text-sm text-gray-500 bg-white/60 px-3 py-1 rounded-full">
                Step {currentStep} of {steps.length}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Progress Bar */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${isMobile ? 'py-3' : 'py-4'}`}>
            {isMobile ? (
              // Mobile: Horizontal scrollable steps
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {steps.map((step) => {
                  const isActive = step.number === currentStep;
                  const isCompleted = completedSteps.has(step.number);
                  const isAccessible = step.number <= currentStep || completedSteps.has(step.number - 1);
                  
                  return (
                    <button
                      key={step.number}
                      onClick={() => handleStepClick(step.number)}
                      disabled={!isAccessible}
                      className={`flex-shrink-0 flex flex-col items-center space-y-2 p-3 rounded-xl transition-all duration-300 ${
                        isActive 
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-105' 
                          : isCompleted
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : isAccessible
                          ? 'bg-white/80 text-gray-600 hover:bg-white'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="text-lg">{step.icon}</div>
                      <div className="text-xs font-medium text-center min-w-[60px]">
                        {step.title}
                      </div>
                      {isCompleted && !isActive && (
                        <CheckCircle className="w-4 h-4" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              // Desktop: Full step indicator
              <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                  const isActive = step.number === currentStep;
                  const isCompleted = completedSteps.has(step.number);
                  const isAccessible = step.number <= currentStep || completedSteps.has(step.number - 1);
                  
                  return (
                    <div key={step.number} className="flex items-center flex-1">
                      <button
                        onClick={() => handleStepClick(step.number)}
                        disabled={!isAccessible}
                        className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ${
                          isAccessible ? 'hover:bg-white/60 cursor-pointer' : 'cursor-not-allowed'
                        }`}
                      >
                        <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold transition-all duration-300 ${
                          isActive 
                            ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-110' 
                            : isCompleted
                            ? 'bg-green-500 text-white'
                            : isAccessible
                            ? 'bg-white text-gray-600 shadow-sm'
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          {isCompleted && !isActive ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : (
                            <span>{step.icon}</span>
                          )}
                          {isActive && (
                            <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl blur opacity-30 animate-pulse" />
                          )}
                        </div>
                        <div className="text-left">
                          <div className={`font-semibold transition-colors ${
                            isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-700'
                          }`}>
                            {step.title}
                          </div>
                          <div className="text-sm text-gray-500">{step.subtitle}</div>
                        </div>
                      </button>
                      {index < steps.length - 1 && (
                        <div className={`flex-1 h-1 mx-4 rounded-full transition-all duration-500 ${
                          step.number < currentStep || isCompleted
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
                            : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative">
          {/* Step Content Card */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
            <div className="p-6 sm:p-8">
              {/* Step Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4">
                  <span className="text-2xl">{steps[currentStep - 1].icon}</span>
                  <span className="font-semibold text-gray-700">{steps[currentStep - 1].title}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {steps[currentStep - 1].subtitle}
                </h2>
                
                {/* Validation Status */}
                <div className="flex items-center justify-center space-x-2">
                  {currentStepValid ? (
                    <div className="flex items-center space-x-2 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Ready to continue</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2 text-amber-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Please complete required fields</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Step Component */}
              <div className="transition-all duration-300 ease-in-out">
                <CurrentStepComponent
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={handleNext}
                  onBack={handleBack}
                  onSubmit={handleSubmit}
                  isSubmitting={isCreating}
                />
              </div>
            </div>
          </div>

          {/* Floating Action Buttons for Mobile */}
          {isMobile && currentStep < 5 && (
            <div className="fixed bottom-6 right-6 z-50">
              <Button
                onClick={handleNext}
                disabled={!currentStepValid}
                className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
                  currentStepValid
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-xl hover:scale-110'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                <ArrowLeft className="w-6 h-6 rotate-180" />
              </Button>
            </div>
          )}

          {/* Success Animation Overlay */}
          {isCreating && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Publishing Your App</h3>
                <p className="text-gray-600">This will just take a moment...</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SubmitApp;
