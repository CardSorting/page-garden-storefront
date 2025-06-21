import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { X, Plus, Search, Zap, ArrowRight, Sparkles, Code, Database, Palette, Globe, Smartphone, Brain, Shield, Cloud } from 'lucide-react';

interface TechnologiesStepProps {
  formData: {
    technologies: string[];
  };
  updateFormData: (updates: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const TechnologiesStep: React.FC<TechnologiesStepProps> = ({ 
  formData, 
  updateFormData, 
  onNext, 
  onBack 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [customTech, setCustomTech] = useState('');

  const techCategories = [
    {
      name: 'Frontend',
      icon: <Globe className="w-4 h-4" />,
      color: 'from-blue-500 to-cyan-500',
      technologies: [
        'React', 'Vue.js', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js', 
        'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 
        'Bootstrap', 'Sass', 'Less', 'Webpack', 'Vite', 'Parcel'
      ]
    },
    {
      name: 'Backend',
      icon: <Database className="w-4 h-4" />,
      color: 'from-green-500 to-emerald-500',
      technologies: [
        'Node.js', 'Python', 'Django', 'Flask', 'FastAPI', 'Express.js',
        'Ruby on Rails', 'PHP', 'Laravel', 'Java', 'Spring Boot', 
        'C#', '.NET', 'Go', 'Rust', 'Kotlin', 'Scala'
      ]
    },
    {
      name: 'Database',
      icon: <Database className="w-4 h-4" />,
      color: 'from-purple-500 to-pink-500',
      technologies: [
        'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Firebase',
        'Supabase', 'DynamoDB', 'Cassandra', 'Neo4j', 'InfluxDB', 'Prisma'
      ]
    },
    {
      name: 'Mobile',
      icon: <Smartphone className="w-4 h-4" />,
      color: 'from-orange-500 to-red-500',
      technologies: [
        'React Native', 'Flutter', 'Swift', 'Kotlin', 'Ionic', 'Xamarin',
        'Cordova', 'PhoneGap', 'NativeScript', 'Expo'
      ]
    },
    {
      name: 'AI/ML',
      icon: <Brain className="w-4 h-4" />,
      color: 'from-violet-500 to-purple-500',
      technologies: [
        'TensorFlow', 'PyTorch', 'OpenAI', 'Hugging Face', 'Scikit-learn',
        'Keras', 'OpenCV', 'NLTK', 'spaCy', 'Pandas', 'NumPy'
      ]
    },
    {
      name: 'Cloud & DevOps',
      icon: <Cloud className="w-4 h-4" />,
      color: 'from-teal-500 to-blue-500',
      technologies: [
        'AWS', 'Google Cloud', 'Azure', 'Vercel', 'Netlify', 'Heroku',
        'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitLab CI'
      ]
    },
    {
      name: 'Design & UI',
      icon: <Palette className="w-4 h-4" />,
      color: 'from-pink-500 to-rose-500',
      technologies: [
        'Figma', 'Adobe XD', 'Sketch', 'Framer', 'Principle', 'InVision',
        'Material-UI', 'Ant Design', 'Chakra UI', 'Mantine'
      ]
    },
    {
      name: 'Security',
      icon: <Shield className="w-4 h-4" />,
      color: 'from-red-500 to-orange-500',
      technologies: [
        'Auth0', 'Firebase Auth', 'JWT', 'OAuth', 'HTTPS', 'SSL/TLS',
        'bcrypt', 'Helmet.js', 'CORS', 'CSP'
      ]
    }
  ];

  const allTechnologies = techCategories.flatMap(cat => cat.technologies);
  
  const filteredTechnologies = searchTerm 
    ? allTechnologies.filter(tech => 
        tech.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !formData.technologies.includes(tech)
      )
    : [];

  const addTechnology = (tech: string) => {
    if (!formData.technologies.includes(tech)) {
      updateFormData({ 
        technologies: [...formData.technologies, tech] 
      });
    }
  };

  const removeTechnology = (tech: string) => {
    updateFormData({ 
      technologies: formData.technologies.filter(t => t !== tech) 
    });
  };

  const addCustomTechnology = () => {
    if (customTech.trim() && !formData.technologies.includes(customTech.trim())) {
      addTechnology(customTech.trim());
      setCustomTech('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  const isValid = formData.technologies.length > 0;

  // Smart suggestions based on selected technologies
  const getSmartSuggestions = () => {
    const suggestions = new Set<string>();
    
    formData.technologies.forEach(tech => {
      // Frontend suggestions
      if (['React', 'Vue.js', 'Angular'].includes(tech)) {
        suggestions.add('TypeScript');
        suggestions.add('Tailwind CSS');
      }
      if (tech === 'React') {
        suggestions.add('Next.js');
        suggestions.add('React Router');
      }
      if (tech === 'Vue.js') {
        suggestions.add('Nuxt.js');
      }
      
      // Backend suggestions
      if (tech === 'Node.js') {
        suggestions.add('Express.js');
        suggestions.add('MongoDB');
      }
      if (tech === 'Python') {
        suggestions.add('Django');
        suggestions.add('PostgreSQL');
      }
      
      // Database suggestions
      if (['PostgreSQL', 'MySQL', 'MongoDB'].includes(tech)) {
        suggestions.add('Prisma');
      }
      
      // Cloud suggestions
      if (['React', 'Vue.js', 'Angular', 'Next.js'].includes(tech)) {
        suggestions.add('Vercel');
        suggestions.add('Netlify');
      }
    });

    return Array.from(suggestions).filter(s => !formData.technologies.includes(s)).slice(0, 6);
  };

  const smartSuggestions = getSmartSuggestions();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Technologies & Features</h2>
            <p className="text-gray-600">What powers your app?</p>
          </div>
        </div>
      </div>

      {/* Selected Technologies */}
      {formData.technologies.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <Label className="text-lg font-semibold text-gray-900">
                Selected Technologies ({formData.technologies.length})
              </Label>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {formData.technologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-3 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800 hover:from-blue-200 hover:to-purple-200 transition-all duration-200"
                >
                  <span className="mr-2">{tech}</span>
                  <button
                    onClick={() => removeTechnology(tech)}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Smart Suggestions */}
      {smartSuggestions.length > 0 && (
        <Card className="border-2 border-dashed border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Brain className="w-5 h-5 text-purple-600" />
              <Label className="text-lg font-semibold text-purple-900">
                Smart Suggestions
              </Label>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                AI Powered
              </Badge>
            </div>
            
            <p className="text-sm text-purple-700 mb-4">
              Based on your selections, you might also be using:
            </p>
            
            <div className="flex flex-wrap gap-2">
              {smartSuggestions.map((tech, index) => (
                <button
                  key={index}
                  onClick={() => addTechnology(tech)}
                  className="px-3 py-2 bg-white border border-purple-200 rounded-lg text-purple-800 hover:bg-purple-100 hover:border-purple-300 transition-all duration-200 text-sm font-medium"
                >
                  <Plus className="w-3 h-3 inline mr-1" />
                  {tech}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="w-5 h-5 text-gray-600" />
            <Label className="text-lg font-semibold text-gray-900">
              Search Technologies
            </Label>
          </div>
          
          <div className="relative">
            <Input
              placeholder="Search for technologies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>

          {searchTerm && filteredTechnologies.length > 0 && (
            <div className="mt-4 max-h-40 overflow-y-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {filteredTechnologies.slice(0, 12).map((tech, index) => (
                  <button
                    key={index}
                    onClick={() => addTechnology(tech)}
                    className="p-2 text-left text-sm bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg transition-all duration-200"
                  >
                    <Plus className="w-3 h-3 inline mr-1 text-gray-400" />
                    {tech}
                  </button>
                ))}
              </div>
            </div>
          )}

          {searchTerm && filteredTechnologies.length === 0 && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-gray-600 text-sm">No matching technologies found.</p>
              <p className="text-gray-500 text-xs mt-1">Try adding it as a custom technology below.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Custom Technology */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Code className="w-5 h-5 text-gray-600" />
            <Label className="text-lg font-semibold text-gray-900">
              Add Custom Technology
            </Label>
          </div>
          
          <div className="flex space-x-2">
            <Input
              placeholder="Enter technology name..."
              value={customTech}
              onChange={(e) => setCustomTech(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, addCustomTechnology)}
              className="flex-1"
            />
            <Button
              onClick={addCustomTechnology}
              disabled={!customTech.trim() || formData.technologies.includes(customTech.trim())}
              variant="outline"
              className="px-4"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Technology Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techCategories.map((category, categoryIndex) => (
          <Card key={categoryIndex} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`w-8 h-8 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center text-white`}>
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{category.name}</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {category.technologies.slice(0, 8).map((tech, techIndex) => {
                  const isSelected = formData.technologies.includes(tech);
                  return (
                    <button
                      key={techIndex}
                      onClick={() => isSelected ? removeTechnology(tech) : addTechnology(tech)}
                      className={`p-2 text-xs text-left rounded-lg border transition-all duration-200 ${
                        isSelected
                          ? 'bg-blue-100 border-blue-300 text-blue-800'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300'
                      }`}
                    >
                      {isSelected ? (
                        <X className="w-3 h-3 inline mr-1" />
                      ) : (
                        <Plus className="w-3 h-3 inline mr-1" />
                      )}
                      {tech}
                    </button>
                  );
                })}
              </div>
              
              {category.technologies.length > 8 && (
                <p className="text-xs text-gray-500 mt-2">
                  +{category.technologies.length - 8} more available via search
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="px-8 py-3 h-auto"
        >
          Back
        </Button>
        
        <Button 
          onClick={onNext}
          disabled={!isValid}
          className={`px-8 py-3 h-auto transition-all duration-300 ${
            isValid
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          <span className="flex items-center space-x-2">
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </Button>
      </div>

      {/* Progress Indicator */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full border border-gray-200">
          <div className={`w-2 h-2 rounded-full transition-colors ${isValid ? 'bg-green-500' : 'bg-gray-300'}`} />
          <span className="text-sm text-gray-600">
            {isValid 
              ? `${formData.technologies.length} technologies selected` 
              : 'Select at least one technology to continue'
            }
          </span>
        </div>
      </div>
    </div>
  );
};

export default TechnologiesStep;
