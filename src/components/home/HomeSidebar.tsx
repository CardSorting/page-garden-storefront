
import React from 'react';
import { SlidersHorizontal, Clock, TrendingUp, Hash, Star, Filter } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton
} from "@/components/ui/sidebar";
import PredictiveSearch from '@/components/ui/predictive-search';

interface HomeSidebarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  availableTags: string[];
  categories: string[];
  filteredCount: number;
  totalCount: number;
  apps?: Array<{
    name: string;
    description: string;
    category: string;
    technologies?: string[];
  }>;
}

const HomeSidebar: React.FC<HomeSidebarProps> = ({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  selectedTags,
  setSelectedTags,
  selectedCategory,
  setSelectedCategory,
  availableTags,
  categories,
  filteredCount,
  totalCount,
  apps = [],
}) => {
  const [sortOpen, setSortOpen] = React.useState(true);
  const [categoriesOpen, setCategoriesOpen] = React.useState(true);
  const [tagsOpen, setTagsOpen] = React.useState(false);

  const sortOptions = [
    { value: 'newest', label: 'Newest First', icon: Clock },
    { value: 'oldest', label: 'Oldest First', icon: Clock },
    { value: 'popular', label: 'Most Popular', icon: TrendingUp },
    { value: 'name', label: 'Name (A-Z)', icon: Hash },
  ];

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedTags([]);
    setSelectedCategory('All');
    setSortBy('newest');
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          </div>
          <SidebarTrigger />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {/* Enhanced Search */}
            <SidebarGroup>
              <SidebarGroupLabel>Smart Search</SidebarGroupLabel>
              <SidebarGroupContent>
                <PredictiveSearch
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search apps, technologies..."
                  apps={apps}
                  className="w-full"
                />
              </SidebarGroupContent>
            </SidebarGroup>

            <Separator />

            {/* Categories */}
            <SidebarGroup>
              <Collapsible open={categoriesOpen} onOpenChange={setCategoriesOpen}>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel className="flex items-center justify-between cursor-pointer">
                    Categories
                    <Filter className="w-4 h-4" />
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {categories.map((category) => (
                        <SidebarMenuItem key={category}>
                          <SidebarMenuButton
                            isActive={selectedCategory === category}
                            onClick={() => setSelectedCategory(category)}
                          >
                            {category}
                            {category === 'All' && (
                              <Badge variant="secondary" className="ml-auto">
                                {totalCount}
                              </Badge>
                            )}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroup>

            <Separator />

            {/* Sort Options */}
            <SidebarGroup>
              <Collapsible open={sortOpen} onOpenChange={setSortOpen}>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel className="flex items-center justify-between cursor-pointer">
                    Sort By
                    <Star className="w-4 h-4" />
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {sortOptions.map((option) => {
                        const Icon = option.icon;
                        return (
                          <SidebarMenuItem key={option.value}>
                            <SidebarMenuButton
                              isActive={sortBy === option.value}
                              onClick={() => setSortBy(option.value)}
                            >
                              <Icon className="w-4 h-4" />
                              {option.label}
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        );
                      })}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroup>

            <Separator />

            {/* Technologies Filter */}
            <SidebarGroup>
              <Collapsible open={tagsOpen} onOpenChange={setTagsOpen}>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel className="flex items-center justify-between cursor-pointer">
                    Technologies
                    {selectedTags.length > 0 && (
                      <Badge variant="secondary" className="ml-2 h-5 px-2 text-xs">
                        {selectedTags.length}
                      </Badge>
                    )}
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {availableTags.slice(0, 20).map((tag) => (
                        <Button
                          key={tag}
                          variant={selectedTags.includes(tag) ? "default" : "outline"}
                          size="sm"
                          className="h-7 px-3 text-xs"
                          onClick={() => handleTagToggle(tag)}
                        >
                          {tag}
                        </Button>
                      ))}
                    </div>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroup>

            {/* Results Summary */}
            <div className="bg-gray-50 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Results</span>
                <span className="font-semibold text-gray-900">
                  {filteredCount} of {totalCount}
                </span>
              </div>
              {(searchQuery || selectedTags.length > 0 || selectedCategory !== 'All') && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full h-7 text-xs"
                  onClick={clearAllFilters}
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          </div>
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  );
};

export default HomeSidebar;
