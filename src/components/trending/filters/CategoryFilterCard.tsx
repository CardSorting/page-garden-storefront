
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tag } from 'lucide-react';

interface CategoryFilterCardProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilterCard: React.FC<CategoryFilterCardProps> = ({
  selectedCategory,
  onCategoryChange
}) => {
  const categories = [
    'all', 'productivity', 'tools', 'game', 'ai-ml', 
    'communication', 'portfolio', 'education', 'finance'
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center">
          <Tag className="w-4 h-4 mr-2" />
          Categories
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'default' : 'secondary'}
              className="cursor-pointer capitalize text-xs px-2 py-1"
              onClick={() => onCategoryChange(category)}
            >
              {category === 'all' ? 'All' : category.replace('-', ' & ')}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CategoryFilterCard;
