
import React, { useState } from 'react';
import { Search, Github, Plus, Star, ExternalLink, Users, Calendar, LogOut, User } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useAuth } from '@/contexts/AuthContext';
import { useApps } from '@/hooks/useApps';
import { Link } from 'react-router-dom';

const Index = () => {
  const { user, signOut } = useAuth();
  const { apps, isLoading, createApp, isCreating } = useApps();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newApp, setNewApp] = useState({
    name: '',
    description: '',
    category: 'Portfolio',
    github_url: '',
    demo_url: '',
    technologies: ''
  });

  const categories = ['All', 'Portfolio', 'Productivity', 'Utility', 'Game', 'Education'];

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddApp = () => {
    if (!newApp.name || !newApp.description || !newApp.github_url) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    createApp({
      name: newApp.name,
      description: newApp.description,
      category: newApp.category,
      github_url: newApp.github_url,
      demo_url: newApp.demo_url,
      technologies: newApp.technologies.split(',').map(t => t.trim()).filter(t => t),
      stars: 0,
      forks: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      image_url: null
    });

    setShowAddDialog(false);
    setNewApp({
      name: '',
      description: '',
      category: 'Portfolio',
      github_url: '',
      demo_url: '',
      technologies: ''
    });
  };

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out."
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Github className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                GitHub App Store
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {!user ? (
                <Button asChild className="bg-gray-900 hover:bg-gray-800 text-white">
                  <Link to="/auth">
                    <User className="w-4 h-4 mr-2" />
                    Sign In
                  </Link>
                </Button>
              ) : (
                <>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Welcome, {user.email}</span>
                  </div>
                  <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                    <DialogTrigger asChild>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Add App
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Create New App Listing</DialogTitle>
                        <DialogDescription>
                          Add your static GitHub Pages site to the app store.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div>
                          <Label htmlFor="name">App Name *</Label>
                          <Input
                            id="name"
                            value={newApp.name}
                            onChange={(e) => setNewApp({...newApp, name: e.target.value})}
                            placeholder="My Awesome App"
                          />
                        </div>
                        <div>
                          <Label htmlFor="description">Description *</Label>
                          <Textarea
                            id="description"
                            value={newApp.description}
                            onChange={(e) => setNewApp({...newApp, description: e.target.value})}
                            placeholder="Describe what your app does..."
                            rows={3}
                          />
                        </div>
                        <div>
                          <Label htmlFor="category">Category</Label>
                          <select
                            id="category"
                            value={newApp.category}
                            onChange={(e) => setNewApp({...newApp, category: e.target.value})}
                            className="w-full p-2 border border-gray-300 rounded-md"
                          >
                            {categories.filter(c => c !== 'All').map(category => (
                              <option key={category} value={category}>{category}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <Label htmlFor="githubUrl">GitHub Repository URL *</Label>
                          <Input
                            id="githubUrl"
                            value={newApp.github_url}
                            onChange={(e) => setNewApp({...newApp, github_url: e.target.value})}
                            placeholder="https://github.com/username/repo"
                          />
                        </div>
                        <div>
                          <Label htmlFor="demoUrl">Demo URL</Label>
                          <Input
                            id="demoUrl"
                            value={newApp.demo_url}
                            onChange={(e) => setNewApp({...newApp, demo_url: e.target.value})}
                            placeholder="https://username.github.io/repo"
                          />
                        </div>
                        <div>
                          <Label htmlFor="technologies">Technologies (comma-separated)</Label>
                          <Input
                            id="technologies"
                            value={newApp.technologies}
                            onChange={(e) => setNewApp({...newApp, technologies: e.target.value})}
                            placeholder="React, TypeScript, Tailwind CSS"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleAddApp} disabled={isCreating} className="bg-blue-600 hover:bg-blue-700">
                          {isCreating ? "Creating..." : "Create Listing"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Discover Amazing Static Web Apps</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Explore and share beautiful static websites hosted on GitHub Pages. {!user ? 'Sign in to showcase your own creations.' : 'Start showcasing your creations today!'}
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search apps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-3 text-gray-900 bg-white border-0 shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Github className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600">Loading apps...</p>
          </div>
        )}

        {/* Apps Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApps.map(app => (
              <Card key={app.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
                  {app.image_url ? (
                    <img src={app.image_url} alt={app.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <ExternalLink className="w-12 h-12" />
                    </div>
                  )}
                </div>
                
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                      {app.name}
                    </CardTitle>
                    <Badge variant="secondary" className="text-xs">
                      {app.category}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm text-gray-600 line-clamp-2">
                    {app.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{app.stars}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{app.forks}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(app.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <img src={app.owner?.avatar} alt={app.owner?.name} className="w-6 h-6 rounded-full" />
                      <span className="text-sm text-gray-600">{app.owner?.name}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {app.technologies.map(tech => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <Button asChild size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <a href={app.demo_url || app.github_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <a href={app.github_url} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && filteredApps.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No apps found</h3>
            <p className="text-gray-600">Try adjusting your search or category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
