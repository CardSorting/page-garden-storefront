
import React, { useState } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { App } from '@/hooks/useApps';
import { generateSlug } from '@/utils/slugUtils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselApi,
} from '@/components/ui/carousel';

interface AppPreviewProps {
  app: App;
}

export const AppPreview: React.FC<AppPreviewProps> = ({ app }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const appSlug = generateSlug(app.name);
  const mediaUrls = app.media_urls as { youtube_url?: string };

  // Use actual screenshots from the app, fallback to placeholder if none exist
  const screenshots = app.screenshots && app.screenshots.length > 0 
    ? app.screenshots.map((url, index) => ({
        id: index + 1,
        url,
        alt: `${app.name} Screenshot ${index + 1}`,
        type: 'desktop' // Default type since we don't store device type
      }))
    : [
        // Fallback screenshots if none are provided
        {
          id: 1,
          url: app.image_url || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
          alt: `${app.name} Preview`,
          type: 'desktop'
        }
      ];

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const scrollTo = (index: number) => {
    api?.scrollTo(index);
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900">Screenshots & Media</h3>
        <div className="flex gap-2">
          {/* YouTube Video Button */}
          {mediaUrls?.youtube_url && (
            <Button 
              onClick={() => window.open(mediaUrls.youtube_url!, '_blank')}
              variant="outline"
              className="rounded-xl"
            >
              <Play className="w-4 h-4 mr-2" />
              Watch Demo
            </Button>
          )}
          
          {/* Launch App Button */}
          <Button 
            onClick={() => window.open(`/app-iframe/${appSlug}`, '_blank')}
            className="bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            <Play className="w-4 h-4 mr-2" />
            Launch App
          </Button>
        </div>
      </div>

      {/* YouTube Video Embed (if available) */}
      {mediaUrls?.youtube_url && (
        <div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl border border-gray-200/50 ring-1 ring-black/5 mb-6">
          <iframe
            src={`https://www.youtube.com/embed/${new URL(mediaUrls.youtube_url).searchParams.get('v')}`}
            title={`${app.name} Demo Video`}
            className="w-full h-full"
            allowFullScreen
          />
        </div>
      )}

      {/* Screenshots Carousel */}
      <div className="relative">
        <Carousel 
          className="w-full" 
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {screenshots.map((screenshot) => (
              <CarouselItem key={screenshot.id} className="pl-2 md:pl-4">
                <div className="relative group cursor-pointer">
                  <div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl border border-gray-200/50 ring-1 ring-black/5">
                    <img
                      src={screenshot.url}
                      alt={screenshot.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Button
                        onClick={() => window.open(screenshot.url, '_blank')}
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 hover:bg-white text-gray-900 rounded-full"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Full Size
                      </Button>
                    </div>
                  </div>
                  
                  {/* Device type indicator */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                    {screenshot.type}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 md:left-4 h-8 w-8 md:h-10 md:w-10" />
          <CarouselNext className="right-2 md:right-4 h-8 w-8 md:h-10 md:w-10" />
        </Carousel>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex space-x-2 md:space-x-3 overflow-x-auto pb-2">
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot.id}
            onClick={() => scrollTo(index)}
            className={`flex-shrink-0 w-16 h-12 md:w-20 md:h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
              current === index 
                ? 'border-blue-500 ring-2 ring-blue-200' 
                : 'border-transparent hover:border-blue-300'
            }`}
          >
            <img
              src={screenshot.url}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* App Info Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-gray-600 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <span>Updated {new Date(app.updated_at || app.created_at).toLocaleDateString()}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full hidden sm:block"></span>
          <span className="hidden sm:block">{app.category}</span>
        </div>
        <div className="flex items-center space-x-2">
          {mediaUrls?.youtube_url && (
            <>
              <span className="text-red-600 font-medium">Video available</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            </>
          )}
          <span className="text-blue-600 font-medium">{screenshots.length} images</span>
        </div>
      </div>
    </div>
  );
};
