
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

  // Mock screenshots - in a real app, these would come from the app data
  const screenshots = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
      alt: 'App Screenshot 1',
      type: 'desktop'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=800&fit=crop',
      alt: 'App Screenshot 2',
      type: 'mobile'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
      alt: 'App Screenshot 3',
      type: 'desktop'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=800&fit=crop',
      alt: 'App Screenshot 4',
      type: 'tablet'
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
        <Button 
          onClick={() => window.open(`/app-iframe/${appSlug}`, '_blank')}
          className="bg-blue-600 hover:bg-blue-700 rounded-xl w-full sm:w-auto"
        >
          <Play className="w-4 h-4 mr-2" />
          Launch App
        </Button>
      </div>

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
        <span className="text-blue-600 font-medium">{screenshots.length} images</span>
      </div>
    </div>
  );
};
