import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Globe, Github, Camera, Code, Sparkles, Send, ArrowLeft, ExternalLink, Play, FileImage, Youtube } from 'lucide-react';

interface ReviewStepProps {
  formData: {
    name: string;
    description: string;
    category: string;
    demo_url: string;
    github_url?: string;
    technologies: string[];
    screenshots: string[];
    icon_url?: string;
    youtube_url?: string;
  };
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

const ReviewStep: React.FC<ReviewStepProps> = ({ 
  formData, 
  onBack, 
  onSubmit, 
  isSubmitting 
}) => {
  const getYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const youtubeVideoId = formData.youtube_url ? getYouTubeVideoId(formData.youtube_url) : null;

  const completionStats = {
    required: [
      { label: 'App Name', completed: !!formData.name },
      { label: 'Description', completed: !!formData.description },
      { label: 'Category', completed: !!formData.category },
      { label: 'Demo URL', completed: !!formData.demo_url },
      { label: 'Technologies', completed: formData.technologies.length > 0 }
    ],
    optional: [
      { label: 'GitHub Repository', completed: !!formData.github_url },
      { label: 'Screenshots', completed: formData.screenshots.length > 0 },
      { label: 'App Icon', completed: !!formData.icon_url },
      { label: 'Demo Video', completed: !!formData.youtube_url }
    ]
  };

  const requiredCompleted = completionStats.required.filter(item => item.completed).length;
  const optionalCompleted = completionStats.optional.filter(item => item.completed).length;
  const totalCompleted = requiredCompleted + optionalCompleted;
  const totalItems = completionStats.required.length + completionStats.optional.length;
  const completionPercentage = Math.round((totalCompleted / totalItems) * 100);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Review & Submit</h2>
            <p className="text-gray-600">Final check before publishing your app</p>
          </div>
        </div>
      </div>

      {/* Completion Overview */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Submission Completeness</h3>
                <p className="text-sm text-gray-600">{completionPercentage}% complete</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{totalCompleted}/{totalItems}</div>
              <div className="text-sm text-gray-500">sections filled</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>

          {/* Completion Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Required ({requiredCompleted}/{completionStats.required.length})</h4>
              <div className="space-y-1">
                {completionStats.required.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className={`w-4 h-4 ${item.completed ? 'text-green-500' : 'text-gray-300'}`} />
                    <span className={`text-sm ${item.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Optional ({optionalCompleted}/{completionStats.optional.length})</h4>
              <div className="space-y-1">
                {completionStats.optional.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className={`w-4 h-4 ${item.completed ? 'text-green-500' : 'text-gray-300'}`} />
                    <span className={`text-sm ${item.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* App Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span>App Preview</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* App Header */}
          <div className="flex items-start space-x-4">
            {formData.icon_url ? (
              <img
                src={formData.icon_url}
                alt="App icon"
                className="w-16 h-16 rounded-xl object-cover shadow-md"
              />
            ) : (
              <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center">
                <FileImage className="w-8 h-8 text-gray-400" />
              </div>
            )}
            
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-1">{formData.name}</h3>
              <Badge variant="secondary" className="mb-2">{formData.category}</Badge>
              <p className="text-gray-600 text-sm leading-relaxed">{formData.description}</p>
            </div>
          </div>

          <Separator />

          {/* URLs */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
              <Globe className="w-4 h-4" />
              <span>Links</span>
            </h4>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-3">
                  <Globe className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Live Demo</p>
                    <p className="text-sm text-gray-600 truncate">{formData.demo_url}</p>
                  </div>
                </div>
                <a
                  href={formData.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {formData.github_url && (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center space-x-3">
                    <Github className="w-5 h-5 text-gray-700" />
                    <div>
                      <p className="font-medium text-gray-900">Source Code</p>
                      <p className="text-sm text-gray-600 truncate">{formData.github_url}</p>
                    </div>
                  </div>
                  <a
                    href={formData.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Technologies */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
              <Code className="w-4 h-4" />
              <span>Technologies ({formData.technologies.length})</span>
            </h4>
            
            <div className="flex flex-wrap gap-2">
              {formData.technologies.map((tech, index) => (
                <Badge key={index} variant="outline" className="bg-white">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Media */}
          {(formData.screenshots.length > 0 || formData.youtube_url) && (
            <>
              <Separator />
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                  <Camera className="w-4 h-4" />
                  <span>Media</span>
                </h4>

                {/* YouTube Video */}
                {formData.youtube_url && youtubeVideoId && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                      <Youtube className="w-4 h-4 text-red-600" />
                      <span>Demo Video</span>
                    </p>
                    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      <iframe
                        src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                        title="Demo video"
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                {/* Screenshots */}
                {formData.screenshots.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                      <Camera className="w-4 h-4 text-blue-600" />
                      <span>Screenshots ({formData.screenshots.length})</span>
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {formData.screenshots.slice(0, 6).map((screenshot, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={screenshot}
                            alt={`Screenshot ${index + 1}`}
                            className="w-full aspect-video object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
                          />
                          {index === 0 && (
                            <Badge className="absolute top-2 left-2 bg-blue-600 text-white text-xs">
                              Primary
                            </Badge>
                          )}
                        </div>
                      ))}
                      {formData.screenshots.length > 6 && (
                        <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                          <span className="text-gray-500 text-sm">+{formData.screenshots.length - 6} more</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Final Submission */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Send className="w-8 h-8 text-white" />
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Publish?</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Your app will be published to the store and available for the community to discover, use, and review.
              </p>
            </div>

            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>All required information provided</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button 
          variant="outline" 
          onClick={onBack}
          disabled={isSubmitting}
          className="px-8 py-3 h-auto"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        <Button 
          onClick={onSubmit}
          disabled={isSubmitting}
          className="px-8 py-3 h-auto bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {isSubmitting ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Publishing...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Send className="w-4 h-4" />
              <span>Publish App</span>
            </div>
          )}
        </Button>
      </div>

      {/* Success Indicator */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full border border-gray-200">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm text-gray-600">
            Ready to publish - all required fields completed
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReviewStep;
