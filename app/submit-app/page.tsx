'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Globe, Save, CheckCircle, AlertCircle, Sparkles } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useAuth } from '@/contexts/AuthContext'
import { useApps } from '@/hooks/useApps'
import { toast } from "@/hooks/use-toast"
import { useIsMobile } from '@/hooks/use-mobile'
import AppDetailsStep from '@/components/submission/AppDetailsStep'
import RepositoryStep from '@/components/submission/RepositoryStep'
import MediaStep from '@/components/submission/MediaStep'
import ReviewStep from '@/components/submission/ReviewStep'
import { validateStep } from '@/components/submission/ValidationUtils'

export default function SubmitAppPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { createApp, isCreating } = useApps()
  const isMobile = useIsMobile()
  const [currentStep, setCurrentStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Portfolio',
    demo_url: '',
    github_url: '',
    screenshots: [] as string[],
    icon_url: '',
    technologies: [] as string[],
    features: [] as string[],
    privacy_policy_url: '',
    terms_of_service_url: '',
    data_collection: false,
    data_sharing: false,
    third_party_tracking: false,
    age_rating: 'Everyone',
    content_warnings: [] as string[],
    accessibility_features: [] as string[],
    supported_languages: [] as string[],
    pricing_model: 'Free',
    subscription_details: '',
    in_app_purchases: false,
    monetization_details: '',
    youtube_url: ''
  })

  const steps = [
    { id: 1, title: 'App Details', description: 'Basic information about your app' },
    { id: 2, title: 'Repository', description: 'GitHub repository and demo link' },
    { id: 3, title: 'Media', description: 'Screenshots and app icon' },
    { id: 4, title: 'Review', description: 'Review and submit your app' }
  ]

  useEffect(() => {
    if (!user) {
      router.push('/auth')
      return
    }

    // Load saved data from localStorage
    const savedData = localStorage.getItem('submitAppForm')
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        setFormData(parsed.data)
        setCompletedSteps(new Set(parsed.completedSteps || []))
        setLastSaved(parsed.lastSaved ? new Date(parsed.lastSaved) : null)
      } catch (error) {
        console.error('Error loading saved form data:', error)
      }
    }
  }, [user, router])

  const saveToLocalStorage = () => {
    const dataToSave = {
      data: formData,
      completedSteps: Array.from(completedSteps),
      lastSaved: new Date().toISOString()
    }
    localStorage.setItem('submitAppForm', JSON.stringify(dataToSave))
    setLastSaved(new Date())
  }

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...updates }))
  }

  const validateCurrentStep = () => {
    return validateStep(currentStep, formData)
  }

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCompletedSteps(prev => new Set([...prev, currentStep]))
      setCurrentStep(prev => Math.min(prev + 1, steps.length))
      saveToLocalStorage()
    }
  }

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    try {
      // Map snake_case form data to camelCase for database
      const appData = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        githubUrl: formData.github_url,
        demoUrl: formData.demo_url,
        iconUrl: formData.icon_url,
        imageUrl: formData.screenshots[0] || '',
        screenshots: formData.screenshots,
        technologies: formData.technologies,
        mediaUrls: {
          youtube_url: formData.youtube_url,
          privacy_policy_url: formData.privacy_policy_url,
          terms_of_service_url: formData.terms_of_service_url
        }
      };
      
      await createApp(appData)
      toast({
        title: "Success!",
        description: "Your app has been submitted successfully.",
      })
      
      // Clear saved data
      localStorage.removeItem('submitAppForm')
      router.push('/')
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit your app. Please try again.",
        variant: "destructive",
      })
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <AppDetailsStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onBack={() => {}}
          />
        )
      case 2:
        return (
          <RepositoryStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onBack={handlePrevious}
          />
        )
      case 3:
        return (
          <MediaStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onBack={handlePrevious}
          />
        )
      case 4:
        return (
          <ReviewStep
            formData={formData}
            onSubmit={handleSubmit}
            isSubmitting={isCreating}
            onBack={handlePrevious}
          />
        )
      default:
        return null
    }
  }

  if (!user) {
    return null // Will redirect to auth
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Submit Your App</h1>
          </div>
          <p className="text-muted-foreground">
            Share your amazing creation with the DreamBeesApps community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Progress Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-lg border p-6 shadow-sm">
                <h3 className="font-semibold mb-4">Submission Progress</h3>
                <div className="space-y-4">
                  {steps.map((step) => (
                    <div key={step.id} className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        completedSteps.has(step.id)
                          ? 'bg-green-100 text-green-600'
                          : currentStep === step.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        {completedSteps.has(step.id) ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          step.id
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${
                          currentStep === step.id ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {step.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Save Status */}
                {lastSaved && (
                  <div className="mt-6 pt-4 border-t">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Save className="h-3 w-3" />
                      Last saved: {lastSaved.toLocaleTimeString()}
                    </div>
                  </div>
                )}

                {/* Auto-save notice */}
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-blue-700">
                    <AlertCircle className="h-3 w-3" />
                    Your progress is automatically saved
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border shadow-sm">
              {renderStepContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
