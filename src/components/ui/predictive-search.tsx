
import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";

interface SearchSuggestion {
  type: 'app' | 'category' | 'technology' | 'recent';
  value: string;
  label: string;
  description?: string;
  count?: number;
}

interface PredictiveSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  apps: Array<{
    name: string;
    description: string;
    category: string;
    technologies?: string[];
  }>;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
}

const PredictiveSearch: React.FC<PredictiveSearchProps> = ({
  value,
  onChange,
  placeholder = "Search apps, technologies, categories...",
  apps,
  className,
  onFocus,
  onBlur,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('eggplays-recent-searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse recent searches:', e);
      }
    }
  }, []);

  // Generate suggestions based on input
  useEffect(() => {
    if (!value.trim()) {
      // Show recent searches when input is empty
      const recentSuggestions: SearchSuggestion[] = recentSearches.slice(0, 5).map(search => ({
        type: 'recent',
        value: search,
        label: search,
        description: 'Recent search'
      }));
      setSuggestions(recentSuggestions);
      return;
    }

    const query = value.toLowerCase();
    const newSuggestions: SearchSuggestion[] = [];

    // App suggestions
    const appMatches = apps
      .filter(app => 
        app.name.toLowerCase().includes(query) || 
        app.description.toLowerCase().includes(query)
      )
      .slice(0, 5)
      .map(app => ({
        type: 'app' as const,
        value: app.name,
        label: app.name,
        description: app.description.slice(0, 60) + (app.description.length > 60 ? '...' : '')
      }));

    // Category suggestions
    const categories = ['Portfolio', 'Productivity', 'Utility', 'Game', 'Education'];
    const categoryMatches = categories
      .filter(cat => cat.toLowerCase().includes(query))
      .map(cat => {
        const count = apps.filter(app => app.category.toLowerCase() === cat.toLowerCase()).length;
        return {
          type: 'category' as const,
          value: cat,
          label: cat,
          description: `${count} apps`,
          count
        };
      });

    // Technology suggestions
    const allTechs = [...new Set(apps.flatMap(app => app.technologies || []))];
    const techMatches = allTechs
      .filter(tech => tech.toLowerCase().includes(query))
      .slice(0, 4)
      .map(tech => {
        const count = apps.filter(app => app.technologies?.includes(tech)).length;
        return {
          type: 'technology' as const,
          value: tech,
          label: tech,
          description: `${count} apps use this`,
          count
        };
      });

    // Combine all suggestions
    newSuggestions.push(...appMatches, ...categoryMatches, ...techMatches);
    setSuggestions(newSuggestions.slice(0, 8));
  }, [value, apps, recentSearches]);

  const handleSuggestionSelect = (suggestion: SearchSuggestion) => {
    onChange(suggestion.value);
    setIsOpen(false);
    setHighlightedIndex(-1);
    
    // Add to recent searches
    const newRecent = [suggestion.value, ...recentSearches.filter(s => s !== suggestion.value)].slice(0, 10);
    setRecentSearches(newRecent);
    localStorage.setItem('eggplays-recent-searches', JSON.stringify(newRecent));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && suggestions[highlightedIndex]) {
          handleSuggestionSelect(suggestions[highlightedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('eggplays-recent-searches');
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'recent':
        return <Clock className="w-4 h-4 text-gray-400" />;
      case 'category':
        return <TrendingUp className="w-4 h-4 text-blue-500" />;
      default:
        return <Search className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => {
            setIsOpen(true);
            onFocus?.();
          }}
          onBlur={(e) => {
            // Delay hiding to allow for suggestion clicks
            setTimeout(() => {
              if (!containerRef.current?.contains(document.activeElement)) {
                setIsOpen(false);
                setHighlightedIndex(-1);
                onBlur?.();
              }
            }, 200);
          }}
          onKeyDown={handleKeyDown}
          className="pl-10 sm:pl-10 py-2 sm:py-3 text-gray-900 bg-white border-0 shadow-lg text-sm sm:text-base focus:ring-2 focus:ring-orange-300"
          autoComplete="off"
        />
        {value && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100"
            onClick={() => {
              onChange('');
              inputRef.current?.focus();
            }}
          >
            <X className="w-3 h-3" />
          </Button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-80 overflow-hidden">
          <Command className="border-0">
            <CommandList className="max-h-80">
              {suggestions.length === 0 ? (
                <CommandEmpty className="py-6 text-center text-sm text-gray-500">
                  {value ? 'No results found.' : 'Start typing to search...'}
                </CommandEmpty>
              ) : (
                <>
                  {/* Recent searches section */}
                  {!value && recentSearches.length > 0 && (
                    <CommandGroup heading="Recent Searches">
                      <div className="flex items-center justify-between px-2 py-1">
                        <span className="text-xs text-gray-500">Recent</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-2 text-xs text-gray-400 hover:text-gray-600"
                          onClick={clearRecentSearches}
                        >
                          Clear
                        </Button>
                      </div>
                    </CommandGroup>
                  )}

                  {/* App suggestions */}
                  {suggestions.filter(s => s.type === 'app').length > 0 && (
                    <CommandGroup heading="Apps">
                      {suggestions
                        .filter(s => s.type === 'app')
                        .map((suggestion, index) => (
                          <CommandItem
                            key={`app-${suggestion.value}`}
                            className={cn(
                              "flex items-center space-x-3 px-3 py-2 cursor-pointer hover:bg-gray-50",
                              highlightedIndex === suggestions.indexOf(suggestion) && "bg-gray-50"
                            )}
                            onSelect={() => handleSuggestionSelect(suggestion)}
                          >
                            {getSuggestionIcon(suggestion.type)}
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-gray-900 truncate">
                                {suggestion.label}
                              </div>
                              {suggestion.description && (
                                <div className="text-xs text-gray-500 truncate">
                                  {suggestion.description}
                                </div>
                              )}
                            </div>
                          </CommandItem>
                        ))}
                    </CommandGroup>
                  )}

                  {/* Category suggestions */}
                  {suggestions.filter(s => s.type === 'category').length > 0 && (
                    <CommandGroup heading="Categories">
                      {suggestions
                        .filter(s => s.type === 'category')
                        .map((suggestion) => (
                          <CommandItem
                            key={`category-${suggestion.value}`}
                            className={cn(
                              "flex items-center space-x-3 px-3 py-2 cursor-pointer hover:bg-gray-50",
                              highlightedIndex === suggestions.indexOf(suggestion) && "bg-gray-50"
                            )}
                            onSelect={() => handleSuggestionSelect(suggestion)}
                          >
                            {getSuggestionIcon(suggestion.type)}
                            <div className="flex-1">
                              <div className="text-sm font-medium text-gray-900">
                                {suggestion.label}
                              </div>
                              {suggestion.description && (
                                <div className="text-xs text-gray-500">
                                  {suggestion.description}
                                </div>
                              )}
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              Category
                            </Badge>
                          </CommandItem>
                        ))}
                    </CommandGroup>
                  )}

                  {/* Technology suggestions */}
                  {suggestions.filter(s => s.type === 'technology').length > 0 && (
                    <CommandGroup heading="Technologies">
                      {suggestions
                        .filter(s => s.type === 'technology')
                        .map((suggestion) => (
                          <CommandItem
                            key={`tech-${suggestion.value}`}
                            className={cn(
                              "flex items-center space-x-3 px-3 py-2 cursor-pointer hover:bg-gray-50",
                              highlightedIndex === suggestions.indexOf(suggestion) && "bg-gray-50"
                            )}
                            onSelect={() => handleSuggestionSelect(suggestion)}
                          >
                            {getSuggestionIcon(suggestion.type)}
                            <div className="flex-1">
                              <div className="text-sm font-medium text-gray-900">
                                {suggestion.label}
                              </div>
                              {suggestion.description && (
                                <div className="text-xs text-gray-500">
                                  {suggestion.description}
                                </div>
                              )}
                            </div>
                            <Badge variant="outline" className="text-xs">
                              Tech
                            </Badge>
                          </CommandItem>
                        ))}
                    </CommandGroup>
                  )}

                  {/* Recent searches items */}
                  {!value && suggestions.filter(s => s.type === 'recent').map((suggestion) => (
                    <CommandItem
                      key={`recent-${suggestion.value}`}
                      className={cn(
                        "flex items-center space-x-3 px-3 py-2 cursor-pointer hover:bg-gray-50",
                        highlightedIndex === suggestions.indexOf(suggestion) && "bg-gray-50"
                      )}
                      onSelect={() => handleSuggestionSelect(suggestion)}
                    >
                      {getSuggestionIcon(suggestion.type)}
                      <div className="flex-1">
                        <div className="text-sm text-gray-700">
                          {suggestion.label}
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </>
              )}
            </CommandList>
          </Command>
        </div>
      )}
    </div>
  );
};

export default PredictiveSearch;
