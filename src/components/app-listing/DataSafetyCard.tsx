
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Info } from 'lucide-react';

export const DataSafetyCard: React.FC = () => {
  return (
    <Card className="shadow-sm border-0 bg-white">
      <CardContent className="p-6">
        <div className="flex items-center space-x-3 mb-3">
          <Shield className="w-6 h-6 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">Data safety</h3>
        </div>
        <p className="text-sm text-gray-600 mb-3">
          Safety starts with understanding how developers collect and share your data.
        </p>
        <div className="flex items-center text-sm text-blue-600">
          <Info className="w-4 h-4 mr-1" />
          <span>Learn more</span>
        </div>
      </CardContent>
    </Card>
  );
};
