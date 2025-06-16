
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Info, CheckCircle, Lock } from 'lucide-react';

export const DataSafetyCard: React.FC = () => {
  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-200">
      <CardContent className="p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-bold text-gray-900">Data safety</h3>
        </div>
        
        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          Safety starts with understanding how developers collect and share your data.
        </p>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700">No data shared with third parties</span>
          </div>
          <div className="flex items-center space-x-3">
            <Lock className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700">Data is encrypted in transit</span>
          </div>
        </div>
        
        <Button variant="outline" className="w-full rounded-full">
          <Info className="w-4 h-4 mr-2" />
          Learn more
        </Button>
      </CardContent>
    </Card>
  );
};
