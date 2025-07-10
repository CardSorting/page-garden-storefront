import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Camera, Video, FileImage, ArrowRight, Lightbulb, Sparkles } from 'lucide-react';
import MediaUploader from '@/components/media/MediaUploader';

interface MediaStepProps {
  formData: {
    screenshots: string[];
    icon_url?: string;
    youtube_url?: string;
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const MediaStep: React.FC<MediaStepProps> = ({ 
  formData, 
  updateFormData, 
  onNext, 
  onBack 
}) => {
  const handleMediaChange = (media: { screenshots: string[]; icon_url?: string; youtube_url?: string }) => {
    console.log('MediaStep: Updating media data:', media);
    updateFormData(media);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Add Media & Screenshots</h2>
            <p className="text-gray-600">Showcase your app with beautiful visuals</p>
          </div>
        </div>
      </div>

      {/* Enhanced Media Uploader */}
      <Card className="overflow-hidden border-2 border-dashed border-blue-200 bg-gradient-to-br from-blue-50/50 to-purple-50/50">
        <CardContent className="p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <Label className="text-lg font-semibold text-gray-900">
                Media Upload Center
              </Label>
              <p className="text-sm text-gray-500">Upload screenshots, app icon, and demo video</p>
            </div>
          </div>

          <MediaUploader
            onMediaChange={handleMediaChange}
            maxFiles={5}
            allowIcon={true}
            allowYouTube={true}
            existingMedia={{
              screenshots: formData.screenshots,
              icon_url: formData.icon_url,
              youtube_url: formData.youtube_url
            }}
          />
        </CardContent>
      </Card>

      {/* Media Guidelines */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Media Best Practices</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Camera className="w-4 h-4 text-blue-600" />
                <h4 className="font-medium text-gray-900">Screenshots</h4>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Use high-resolution images (1920x1080+)</li>
                <li>• Show key features and UI</li>
                <li>• Include different app states</li>
                <li>• First image becomes main listing photo</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Video className="w-4 h-4 text-red-600" />
                <h4 className="font-medium text-gray-900">Demo Video</h4>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Keep it short (30-90 seconds)</li>
                <li>• Show user workflow</li>
                <li>• Good audio quality</li>
                <li>• Start with compelling hook</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <FileImage className="w-4 h-4 text-green-600" />
                <h4 className="font-medium text-gray-900">App Icon</h4>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 512x512px recommended</li>
                <li>• Simple, recognizable design</li>
                <li>• Works at small sizes</li>
                <li>• Consistent with app branding</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Media Summary */}
      {(formData.screenshots.length > 0 || formData.icon_url || formData.youtube_url) && (
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Media Summary</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg">
                <Camera className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">{formData.screenshots.length} Screenshots</p>
                  <p className="text-sm text-gray-600">
                    {formData.screenshots.length === 0 ? 'None uploaded' : 
                     formData.screenshots.length === 1 ? '1 image uploaded' :
                     `${formData.screenshots.length} images uploaded`}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg">
                <FileImage className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">App Icon</p>
                  <p className="text-sm text-gray-600">
                    {formData.icon_url ? 'Uploaded' : 'Not uploaded'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg">
                <Video className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-medium text-gray-900">Demo Video</p>
                  <p className="text-sm text-gray-600">
                    {formData.youtube_url ? 'YouTube URL added' : 'Not added'}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
          onClick={onNext}
          className="px-8 py-3 h-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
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
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-sm text-gray-600">
            At least one screenshot is required to continue
          </span>
        </div>
      </div>
    </div>
  );
};

export default MediaStep;
