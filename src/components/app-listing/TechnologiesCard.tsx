
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { App } from '@/hooks/useApps';

interface TechnologiesCardProps {
  app: App;
}

export const TechnologiesCard: React.FC<TechnologiesCardProps> = ({ app }) => {
  return (
    <Card className="shadow-sm border-0 bg-white">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Built with</h3>
        <div className="flex flex-wrap gap-2">
          {app.technologies.map(tech => (
            <Badge key={tech} variant="outline" className="px-3 py-1 text-sm bg-blue-50 border-blue-200 text-blue-700">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
