
import React from 'react';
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
    updateFormData(media);
  };

  const canProceed = formData.screenshots.length > 0;

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Add Screenshots & Media</h3>
        <p className="text-gray-600">
          Showcase your app with screenshots, an optional icon, and demo video
        </p>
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

      <div className="flex justify-between pt-6 border-t">
        <button
          onClick={onBack}
          className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`px-6 py-2 rounded-lg transition-colors ${
            canProceed
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>

      {!canProceed && (
        <p className="text-sm text-amber-600 text-center mt-2">
          Please upload at least one screenshot to continue
        </p>
      )}
    </div>
  );
};

export default MediaStep;
