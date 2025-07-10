import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Edit3, 
  Save, 
  X, 
  Type, 
  FileText, 
  Tag, 
  Link, 
  Globe,
  Users, 
  Gamepad2, 
  GraduationCap, 
  Briefcase, 
  Palette, 
  Bot, 
  Wrench, 
  MessageCircle, 
  Music,
  AlertCircle
} from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useAppModeration } from '@/hooks/useAppModeration';

interface EditAppDialogProps {
  app: App | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (appId: string, updates: Partial<App>) => void;
}

const EditAppDialog: React.FC<EditAppDialogProps> = ({ app, isOpen, onClose, onUpdate }) => {
  const { isUpdatingApp } = useAppModeration();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    github_url: '',
    demo_url: '',
    long_description: '',
    technologies: [] as string[],
    data_safety: null as any
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hasChanges, setHasChanges] = useState(false);

  const categories = [
    { 
      value: 'Portfolio', 
      label: 'Portfolio & Personal', 
      description: 'Personal websites, portfolios, and showcases',
      icon: <Users className="w-4 h-4" />,
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      value: 'Productivity', 
      label: 'Productivity', 
      description: 'Tools and utilities for getting things done',
      icon: <Briefcase className="w-4 h-4" />,
      color: 'from-green-500 to-emerald-500'
    },
    { 
      value: 'Utility', 
      label: 'Utility', 
      description: 'General purpose utilities and helpful tools',
      icon: <Wrench className="w-4 h-4" />,
      color: 'from-orange-500 to-amber-500'
    },
    { 
      value: 'Game', 
      label: 'Games', 
      description: 'Interactive games and entertainment',
      icon: <Gamepad2 className="w-4 h-4" />,
      color: 'from-purple-500 to-pink-500'
    },
    { 
      value: 'Education', 
      label: 'Education', 
      description: 'Learning resources and educational tools',
      icon: <GraduationCap className="w-4 h-4" />,
      color: 'from-indigo-500 to-blue-500'
    },
    { 
      value: 'AI & ML', 
      label: 'AI & Machine Learning', 
      description: 'Artificial intelligence and ML applications',
      icon: <Bot className="w-4 h-4" />,
      color: 'from-violet-500 to-purple-500'
    },
    { 
      value: 'Art & Design', 
      label: 'Art & Design', 
      description: 'Creative tools and design applications',
      icon: <Palette className="w-4 h-4" />,
      color: 'from-pink-500 to-rose-500'
    },
    { 
      value: 'Communication', 
      label: 'Communication', 
      description: 'Chat, messaging, and social applications',
      icon: <MessageCircle className="w-4 h-4" />,
      color: 'from-teal-500 to-cyan-500'
    },
    { 
      value: 'Entertainment', 
      label: 'Entertainment', 
      description: 'Media, music, and entertainment apps',
      icon: <Music className="w-4 h-4" />,
      color: 'from-red-500 to-orange-500'
    }
  ];

  // Initialize form data when app changes
  useEffect(() => {
    if (app) {
      setFormData({
        name: app.name || '',
        description: app.description || '',
        category: app.category || '',
        github_url: app.github_url || '',
        demo_url: app.demo_url || '',
        long_description: app.long_description || '',
        technologies: app.technologies || [],
        data_safety: app.data_safety || null
      });
      setHasChanges(false);
      setErrors({});
    }
  }, [app]);

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
    setHasChanges(true);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'App name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'App name must be at least 3 characters long';
    } else if (formData.name.length > 50) {
      newErrors.name = 'App name must be less than 50 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description should be at least 20 characters';
    } else if (formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.github_url.trim()) {
      newErrors.github_url = 'GitHub URL is required';
    } else if (!formData.github_url.includes('github.com')) {
      newErrors.github_url = 'Must be a valid GitHub URL';
    }

    if (formData.demo_url && !formData.demo_url.startsWith('http')) {
      newErrors.demo_url = 'Demo URL must start with http:// or https://';
    }

    if (formData.long_description && formData.long_description.length > 2000) {
      newErrors.long_description = 'Long description must be less than 2000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!app || !validateForm()) return;

    const updates = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      category: formData.category,
      github_url: formData.github_url.trim(),
      demo_url: formData.demo_url.trim() || null,
      long_description: formData.long_description.trim() || null,
      technologies: formData.technologies,
      data_safety: formData.data_safety
    };

    onUpdate(app.id, updates);
    onClose();
  };

  const selectedCategory = categories.find(cat => cat.value === formData.category);

  if (!app) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Edit3 className="w-5 h-5" />
            <span>Edit App Details</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 p-1">
          {/* Basic Information */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Type className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold">Basic Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">App Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateFormData({ name: e.target.value })}
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={formData.category} onValueChange={(value) => updateFormData({ category: value })}>
                    <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat.value} value={cat.value}>
                          <div className="flex items-center space-x-2">
                            {cat.icon}
                            <span>{cat.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor="description">Short Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateFormData({ description: e.target.value })}
                  rows={3}
                  className={errors.description ? "border-red-500" : ""}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
                  <p className="text-gray-400 text-xs ml-auto">{formData.description.length}/500</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* URLs */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <Link className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold">URLs</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="github_url">GitHub URL</Label>
                  <Input
                    id="github_url"
                    value={formData.github_url}
                    onChange={(e) => updateFormData({ github_url: e.target.value })}
                    className={errors.github_url ? "border-red-500" : ""}
                  />
                  {errors.github_url && <p className="text-red-500 text-xs mt-1">{errors.github_url}</p>}
                </div>
                <div>
                  <Label htmlFor="demo_url">Live Demo URL</Label>
                  <Input
                    id="demo_url"
                    value={formData.demo_url}
                    onChange={(e) => updateFormData({ demo_url: e.target.value })}
                    className={errors.demo_url ? "border-red-500" : ""}
                  />
                  {errors.demo_url && <p className="text-red-500 text-xs mt-1">{errors.demo_url}</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Description */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold">Detailed Description</h3>
              </div>
              <Textarea
                id="long_description"
                value={formData.long_description}
                onChange={(e) => updateFormData({ long_description: e.target.value })}
                rows={6}
                placeholder="Provide a more detailed description of your app..."
                className={errors.long_description ? "border-red-500" : ""}
              />
              <div className="flex justify-between items-center mt-1">
                {errors.long_description && <p className="text-red-500 text-xs">{errors.long_description}</p>}
                <p className="text-gray-400 text-xs ml-auto">{formData.long_description?.length || 0}/2000</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter className="mt-6">
          {hasChanges && (
            <div className="flex items-center space-x-2 text-sm text-yellow-600 mr-auto">
              <AlertCircle className="w-4 h-4" />
              <span>You have unsaved changes.</span>
            </div>
          )}
          <Button variant="outline" onClick={onClose}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isUpdatingApp || !hasChanges}>
            <Save className="w-4 h-4 mr-2" />
            {isUpdatingApp ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditAppDialog;
