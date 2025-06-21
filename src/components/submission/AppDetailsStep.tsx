import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Type, FileText, Tag, ArrowRight, Lightbulb, Users, Gamepad2, GraduationCap, Briefcase, Palette, Bot, Wrench, MessageCircle, Music } from 'lucide-react';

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
  const [nameError, setNameError] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const categories = [
    { 
      value: 'Portfolio', 
      label: 'Portfolio & Personal', 
      description: 'Personal websites, portfolios, and showcases',
      icon: <Users className="w-4 h-4" />,
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      value: 'Productivity', 
      label: 'Productivity', 
      description: 'Tools and utilities for getting things done',
      icon: <Briefcase className="w-4 h-4" />,
      color: 'from-green-500 to-emerald-500'
    },
    { 
      value: 'Utility', 
      label: 'Utility', 
      description: 'General purpose utilities and helpful tools',
      icon: <Wrench className="w-4 h-4" />,
      color: 'from-orange-500 to-amber-500'
    },
    { 
      value: 'Game', 
      label: 'Games', 
      description: 'Interactive games and entertainment',
      icon: <Gamepad2 className="w-4 h-4" />,
      color: 'from-purple-500 to-pink-500'
    },
    { 
      value: 'Education', 
      label: 'Education', 
      description: 'Learning resources and educational tools',
      icon: <GraduationCap className="w-4 h-4" />,
      color: 'from-indigo-500 to-blue-500'
    },
    { 
      value: 'AI & ML', 
      label: 'AI & Machine Learning', 
      description: 'Artificial intelligence and ML applications',
      icon: <Bot className="w-4 h-4" />,
      color: 'from-violet-500 to-purple-500'
    },
    { 
      value: 'Art & Design', 
      label: 'Art & Design', 
      description: 'Creative tools and design applications',
      icon: <Palette className="w-4 h-4" />,
      color: 'from-pink-500 to-rose-500'
    },
    { 
      value: 'Communication', 
      label: 'Communication', 
      description: 'Chat, messaging, and social applications',
      icon: <MessageCircle className="w-4 h-4" />,
      color: 'from-teal-500 to-cyan-500'
    },
    { 
      value: 'Entertainment', 
      label: 'Entertainment', 
      description: 'Media, music, and entertainment apps',
      icon: <Music className="w-4 h-4" />,
      color: 'from-red-500 to-orange-500'
    }
  ];

  const selectedCategory = categories.find(cat => cat.value === formData.category);

  // Real-time validation
  useEffect(() => {
    if (formData.name.length > 0 && formData.name.length < 3) {
      setNameError('App name must be at least 3 characters long');
    } else if (formData.name.length > 50) {
      setNameError('App name must be less than 50 characters');
    } else {
      setNameError('');
    }
  }, [formData.name]);

  useEffect(() => {
    if (formData.description.length > 0 && formData.description.length < 20) {
      setDescriptionError('Description should be at least 20 characters for better discoverability');
    } else if (formData.description.length > 500) {
      setDescriptionError('Description must be less than 500 characters');
    } else {
      setDescriptionError('');
    }
  }, [formData.description]);

  const handleNext = () => {
    if (formData.name && formData.description && formData.category && !nameError && !descriptionError) {
      onNext();
    }
  };

  const isValid = formData.name && formData.description && formData.category && !nameError && !descriptionError;

  const exampleNames = [
    "TaskFlow Pro", "CodeSnippet Manager", "Weather Dashboard", 
    "Habit Tracker", "Recipe Finder", "Portfolio Showcase"
  ];

  const getCharacterCountColor = (current: number, max: number) => {
    const percentage = current / max;
    if (percentage < 0.7) return 'text-gray-400';
    if (percentage < 0.9) return 'text-amber-500';
    return 'text-red-500';
  };

  return (
    <div className="space-y-8">
      {/* App Name Section */}
      <Card className={`transition-all duration-300 ${focusedField === 'name' ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'}`}>
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Type className="w-5 h-5 text-white" />
            </div>
            <div>
              <Label htmlFor="name" className="text-lg font-semibold text-gray-900">
                App Name *
              </Label>
              <p className="text-sm text-gray-500">Choose a memorable name that describes your app</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <Input
              id="name"
              placeholder="Enter your app name..."
              value={formData.name}
              onChange={(e) => updateFormData({ name: e.target.value })}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
              className={`text-lg h-12 transition-all duration-200 ${
                nameError ? 'border-red-300 focus:border-red-500' : 'focus:border-blue-500'
              }`}
            />
            
            <div className="flex justify-between items-center">
              {nameError ? (
                <p className="text-red-500 text-sm flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{nameError}</span>
                </p>
              ) : formData.name ? (
                <p className="text-green-600 text-sm flex items-center space-x-1">
                  <span>✅</span>
                  <span>Great name!</span>
                </p>
              ) : (
                <div className="flex items-center space-x-2 text-gray-500">
                  <Lightbulb className="w-4 h-4" />
                  <span className="text-sm">Examples: {exampleNames.slice(0, 3).join(', ')}</span>
                </div>
              )}
              <span className={`text-sm ${getCharacterCountColor(formData.name.length, 50)}`}>
                {formData.name.length}/50
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Description Section */}
      <Card className={`transition-all duration-300 ${focusedField === 'description' ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'}`}>
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <Label htmlFor="description" className="text-lg font-semibold text-gray-900">
                Description *
              </Label>
              <p className="text-sm text-gray-500">Describe what your app does and what makes it special</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <Textarea
              id="description"
              placeholder="Tell users about your app's features, purpose, and what problems it solves..."
              value={formData.description}
              onChange={(e) => updateFormData({ description: e.target.value })}
              onFocus={() => setFocusedField('description')}
              onBlur={() => setFocusedField(null)}
              rows={4}
              className={`transition-all duration-200 resize-none ${
                descriptionError ? 'border-red-300 focus:border-red-500' : 'focus:border-blue-500'
              }`}
            />
            
            <div className="flex justify-between items-center">
              {descriptionError ? (
                <p className="text-red-500 text-sm flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{descriptionError}</span>
                </p>
              ) : formData.description.length >= 20 ? (
                <p className="text-green-600 text-sm flex items-center space-x-1">
                  <span>✅</span>
                  <span>Perfect length!</span>
                </p>
              ) : (
                <div className="flex items-center space-x-2 text-gray-500">
                  <Lightbulb className="w-4 h-4" />
                  <span className="text-sm">Include key features and benefits</span>
                </div>
              )}
              <span className={`text-sm ${getCharacterCountColor(formData.description.length, 500)}`}>
                {formData.description.length}/500
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Section */}
      <Card className={`transition-all duration-300 ${focusedField === 'category' ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'}`}>
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
              <Tag className="w-5 h-5 text-white" />
            </div>
            <div>
              <Label className="text-lg font-semibold text-gray-900">
                Category *
              </Label>
              <p className="text-sm text-gray-500">Help users discover your app in the right section</p>
            </div>
          </div>

          <div className="space-y-4">
            <Select 
              value={formData.category} 
              onValueChange={(value) => updateFormData({ category: value })}
              onOpenChange={(open) => setFocusedField(open ? 'category' : null)}
            >
              <SelectTrigger className="h-12 text-left">
                <SelectValue placeholder="Select a category">
                  {selectedCategory && (
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 bg-gradient-to-br ${selectedCategory.color} rounded-lg flex items-center justify-center`}>
                        {selectedCategory.icon}
                      </div>
                      <div>
                        <div className="font-medium">{selectedCategory.label}</div>
                        <div className="text-xs text-gray-500">{selectedCategory.description}</div>
                      </div>
                    </div>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-80">
                {categories.map(cat => (
                  <SelectItem key={cat.value} value={cat.value} className="p-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 bg-gradient-to-br ${cat.color} rounded-lg flex items-center justify-center text-white`}>
                        {cat.icon}
                      </div>
                      <div>
                        <div className="font-medium">{cat.label}</div>
                        <div className="text-xs text-gray-500">{cat.description}</div>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedCategory && (
              <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge variant="secondary" className="bg-white/80">
                    {selectedCategory.label}
                  </Badge>
                  <Sparkles className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-sm text-gray-600">{selectedCategory.description}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="px-8 py-3 h-auto"
        >
          Back
        </Button>
        
        <Button 
          onClick={handleNext}
          disabled={!isValid}
          className={`px-8 py-3 h-auto transition-all duration-300 ${
            isValid
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          <span className="flex items-center space-x-2">
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </Button>
      </div>

      {/* Progress Indicator */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full border border-gray-200">
          <div className={`w-2 h-2 rounded-full transition-colors ${isValid ? 'bg-green-500' : 'bg-gray-300'}`} />
          <span className="text-sm text-gray-600">
            {isValid ? 'Ready to continue' : 'Complete all fields to continue'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AppDetailsStep;
