
import React from 'react';
import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6 sm:mb-8 justify-center sm:justify-start">
      {categories.map(category => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={`text-sm px-3 py-2 sm:px-4 sm:py-2 ${selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}`}
          size="sm"
        >
          {category}
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;
