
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
} from '@/components/ui/carousel';

interface AppPreviewProps {
  app: App;
}

export const AppPreview: React.FC<AppPreviewProps> = ({ app }) => {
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

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Screenshots & Media</h3>
        <Button 
          onClick={() => window.open(`/app-iframe/${appSlug}`, '_blank')}
          className="bg-blue-600 hover:bg-blue-700 rounded-xl"
        >
          <Play className="w-4 h-4 mr-2" />
          Launch App
        </Button>
      </div>

      {/* Screenshots Carousel */}
      <div className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {screenshots.map((screenshot) => (
              <CarouselItem key={screenshot.id}>
                <div className="relative group">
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
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex space-x-3 overflow-x-auto pb-2">
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot.id}
            className="flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-colors duration-200"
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
      <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <span>Updated {new Date(app.updated_at || app.created_at).toLocaleDateString()}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>{app.category}</span>
        </div>
        <span className="text-blue-600 font-medium">{screenshots.length} images</span>
      </div>
    </div>
  );
};
