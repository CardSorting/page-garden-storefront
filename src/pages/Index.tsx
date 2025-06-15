
import React, { useState } from 'react';
import { Search, Github, Plus, Star, ExternalLink, Users, Calendar } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

interface App {
  id: string;
  name: string;
  description: string;
  category: string;
  stars: number;
  forks: number;
  lastUpdated: string;
  githubUrl: string;
  demoUrl: string;
  owner: {
    name: string;
    avatar: string;
  };
  technologies: string[];
  image?: string;
}

const mockApps: App[] = [
  {
    id: '1',
    name: 'Portfolio Website',
    description: 'A beautiful responsive portfolio website built with React and Tailwind CSS. Features smooth animations and modern design.',
    category: 'Portfolio',
    stars: 245,
    forks: 67,
    lastUpdated: '2024-06-10',
    githubUrl: 'https://github.com/user/portfolio',
    demoUrl: 'https://user.github.io/portfolio',
    owner: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=40&h=40&fit=crop&crop=face'
    },
    technologies: ['React', 'Tailwind CSS', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop'
  },
  {
    id: '2',
    name: 'Task Manager',
    description: 'A clean and intuitive task management application with drag-and-drop functionality and local storage.',
    category: 'Productivity',
    stars: 189,
    forks: 34,
    lastUpdated: '2024-06-08',
    githubUrl: 'https://github.com/user/task-manager',
    demoUrl: 'https://user.github.io/task-manager',
    owner: {
      name: 'Alex Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    technologies: ['Vue.js', 'CSS3', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop'
  },
  {
    id: '3',
    name: 'Weather Dashboard',
    description: 'Real-time weather dashboard with beautiful animations and detailed forecasts for multiple cities.',
    category: 'Utility',
    stars: 156,
    forks: 23,
    lastUpdated: '2024-06-12',
    githubUrl: 'https://github.com/user/weather-dashboard',
    demoUrl: 'https://user.github.io/weather-dashboard',
    owner: {
      name: 'Emma Thompson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    technologies: ['React', 'Chart.js', 'API'],
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=200&fit=crop'
  }
];

const Index = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [apps, setApps] = useState<App[]>(mockApps);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newApp, setNewApp] = useState({
    name: '',
    description: '',
    category: 'Portfolio',
    githubUrl: '',
    demoUrl: '',
    technologies: ''
  });

  const categories = ['All', 'Portfolio', 'Productivity', 'Utility', 'Game', 'Education'];

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleGitHubConnect = () => {
    // Simulate GitHub OAuth flow
    setIsConnected(true);
    toast({
      title: "Connected to GitHub!",
      description: "You can now create app listings from your repositories.",
    });
  };

  const handleAddApp = () => {
    if (!newApp.name || !newApp.description || !newApp.githubUrl) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const app: App = {
      id: Date.now().toString(),
      name: newApp.name,
      description: newApp.description,
      category: newApp.category,
      stars: Math.floor(Math.random() * 100),
      forks: Math.floor(Math.random() * 20),
      lastUpdated: new Date().toISOString().split('T')[0],
      githubUrl: newApp.githubUrl,
      demoUrl: newApp.demoUrl || newApp.githubUrl,
      owner: {
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
      },
      technologies: newApp.technologies.split(',').map(t => t.trim()),
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=200&fit=crop'
    };

    setApps([app, ...apps]);
    setShowAddDialog(false);
    setNewApp({
      name: '',
      description: '',
      category: 'Portfolio',
      githubUrl: '',
      demoUrl: '',
      technologies: ''
    });

    toast({
      title: "App Listed Successfully!",
      description: "Your app has been added to the store.",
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
              {!isConnected ? (
                <Button onClick={handleGitHubConnect} className="bg-gray-900 hover:bg-gray-800 text-white">
                  <Github className="w-4 h-4 mr-2" />
                  Connect GitHub
                </Button>
              ) : (
                <>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Connected</span>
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
                            value={newApp.githubUrl}
                            onChange={(e) => setNewApp({...newApp, githubUrl: e.target.value})}
                            placeholder="https://github.com/username/repo"
                          />
                        </div>
                        <div>
                          <Label htmlFor="demoUrl">Demo URL</Label>
                          <Input
                            id="demoUrl"
                            value={newApp.demoUrl}
                            onChange={(e) => setNewApp({...newApp, demoUrl: e.target.value})}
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
                        <Button onClick={handleAddApp} className="bg-blue-600 hover:bg-blue-700">
                          Create Listing
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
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
            Explore and share beautiful static websites hosted on GitHub Pages. Connect your GitHub account to showcase your own creations.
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

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map(app => (
            <Card key={app.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
                {app.image ? (
                  <img src={app.image} alt={app.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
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
                    <span>{new Date(app.lastUpdated).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <img src={app.owner.avatar} alt={app.owner.name} className="w-6 h-6 rounded-full" />
                    <span className="text-sm text-gray-600">{app.owner.name}</span>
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
                    <a href={app.demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Demo
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <a href={app.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-1" />
                      Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredApps.length === 0 && (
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
