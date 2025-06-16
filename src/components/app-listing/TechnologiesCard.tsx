
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface TechnologiesCardProps {
  app: App;
}

export const TechnologiesCard: React.FC<TechnologiesCardProps> = ({ app }) => {
  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-200">
      <CardContent className="p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Code className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-bold text-gray-900">Built with</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {app.technologies.map(tech => (
            <Badge 
              key={tech} 
              variant="outline" 
              className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 text-blue-700 hover:bg-blue-100 transition-colors"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
