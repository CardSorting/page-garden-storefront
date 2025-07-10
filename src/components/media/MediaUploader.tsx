
import React, { useState, useCallback } from 'react';
import { Upload, X, Image, Play, FileImage, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

interface MediaFile {
  id: string;
  file: File;
  url: string;
  type: 'image' | 'video';
  uploaded?: boolean;
  uploadPath?: string;
}

interface MediaUploaderProps {
  onMediaChange: (media: { screenshots: string[]; icon_url?: string; youtube_url?: string }) => void;
  maxFiles?: number;
  acceptedTypes?: string[];
  allowIcon?: boolean;
  allowYouTube?: boolean;
  existingMedia?: {
    screenshots?: string[];
    icon_url?: string;
    youtube_url?: string;
  };
}

const MediaUploader: React.FC<MediaUploaderProps> = ({
  onMediaChange,
  maxFiles = 5,
  acceptedTypes = ['image/*', 'video/*'],
  allowIcon = true,
  allowYouTube = true,
  existingMedia = {}
}) => {
  const { user } = useAuth();
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [iconFile, setIconFile] = useState<MediaFile | null>(null);
  const [youtubeUrl, setYoutubeUrl] = useState(existingMedia.youtube_url || '');
  const [uploading, setUploading] = useState(false);

  const createMediaFile = (file: File): MediaFile => ({
    id: Math.random().toString(36).substr(2, 9),
    file,
    url: URL.createObjectURL(file),
    type: file.type.startsWith('image/') ? 'image' : 'video'
  });

  const validateYouTubeUrl = (url: string): boolean => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
    return youtubeRegex.test(url);
  };

  const uploadFile = async (file: File, path: string): Promise<string | null> => {
    try {
      const { data, error } = await supabase.storage
        .from('app-media')
        .upload(path, file, {
          cacheControl: '3600',
          upsert: true
        });

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('app-media')
        .getPublicUrl(data.path);

      return publicUrl;
    } catch (error) {
      console.error('Upload error:', error);
      return null;
    }
  };

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!files || !user) return;

    const newFiles: MediaFile[] = [];
    const remainingSlots = maxFiles - mediaFiles.length;

    for (let i = 0; i < Math.min(files.length, remainingSlots); i++) {
      const file = files[i];
      if (acceptedTypes.some(type => file.type.match(type))) {
        newFiles.push(createMediaFile(file));
      }
    }

    if (newFiles.length < files.length) {
      toast({
        title: "Some files were skipped",
        description: `Only ${newFiles.length} files were added due to limits or file type restrictions.`,
        variant: "destructive"
      });
    }

    setMediaFiles(prev => [...prev, ...newFiles]);
  }, [mediaFiles.length, maxFiles, acceptedTypes, user]);

  const handleIconSelect = useCallback((file: File) => {
    if (!user) return;
    
    if (file.type.startsWith('image/')) {
      setIconFile(createMediaFile(file));
    } else {
      toast({
        title: "Invalid file type",
        description: "App icon must be an image file.",
        variant: "destructive"
      });
    }
  }, [user]);

  const handleYouTubeUrlChange = (url: string) => {
    setYoutubeUrl(url);
    // Preserve existing media data when updating YouTube URL
    notifyParentOfChanges(
      mediaFiles.filter(f => f.uploadPath).map(f => f.uploadPath!),
      iconFile?.uploadPath,
      url
    );
  };

  const notifyParentOfChanges = (screenshots: string[], iconUrl?: string, youtubeUrl?: string) => {
    onMediaChange({
      screenshots,
      icon_url: iconUrl,
      youtube_url: youtubeUrl || undefined
    });
  };

  const removeMediaFile = (id: string) => {
    setMediaFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.url) {
        URL.revokeObjectURL(file.url);
      }
      const updatedFiles = prev.filter(f => f.id !== id);
      
      // Notify parent of changes after removal
      const uploadedFiles = updatedFiles.filter(f => f.uploadPath).map(f => f.uploadPath!);
      notifyParentOfChanges(uploadedFiles, iconFile?.uploadPath, youtubeUrl);
      
      return updatedFiles;
    });
  };

  const removeIcon = () => {
    if (iconFile?.url) {
      URL.revokeObjectURL(iconFile.url);
    }
    setIconFile(null);
    
    // Notify parent of changes after icon removal
    const uploadedScreenshots = mediaFiles.filter(f => f.uploadPath).map(f => f.uploadPath!);
    notifyParentOfChanges(uploadedScreenshots, undefined, youtubeUrl);
  };

  const sanitizeFileName = (fileName: string): string => {
    // This function will aggressively sanitize the filename to be URL-safe.
    
    // Normalize Unicode characters to their basic Latin equivalents (e.g., é -> e)
    const normalizedFileName = fileName.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    // Replace any character that is not a letter, number, hyphen, or period with an underscore.
    // This is more aggressive and should catch special whitespace like the one in macOS screenshots.
    const sanitized = normalizedFileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    
    // Collapse multiple underscores into one
    const collapsed = sanitized.replace(/_+/g, '_');
    
    // Remove leading/trailing underscores
    const trimmed = collapsed.replace(/^_+|_+$/g, '');

    return trimmed;
  };

  const uploadAllMedia = async () => {
    if (!user) return;

    setUploading(true);
    try {
      const uploadPromises: Promise<string | null>[] = [];
      const userFolder = `${user.id}/${Date.now()}`;

      // Upload screenshots
      mediaFiles.forEach((mediaFile, index) => {
        const sanitizedName = sanitizeFileName(mediaFile.file.name);
        const fileName = `${userFolder}/screenshot-${index}-${sanitizedName}`;
        uploadPromises.push(uploadFile(mediaFile.file, fileName));
      });

      // Upload icon if present
      let iconPromise: Promise<string | null> | null = null;
      if (iconFile) {
        const sanitizedIconName = sanitizeFileName(iconFile.file.name);
        const iconFileName = `${userFolder}/icon-${sanitizedIconName}`;
        iconPromise = uploadFile(iconFile.file, iconFileName);
      }

      const screenshotUrls = await Promise.all(uploadPromises);
      const iconUrl = iconPromise ? await iconPromise : null;

      const validScreenshots = screenshotUrls.filter(url => url !== null) as string[];
      
      // Update media files with upload status and paths
      const updatedMediaFiles = mediaFiles.map((file, index) => ({
        ...file,
        uploaded: screenshotUrls[index] !== null,
        uploadPath: screenshotUrls[index] || undefined
      }));

      const updatedIconFile = iconFile && iconUrl ? { 
        ...iconFile, 
        uploaded: true, 
        uploadPath: iconUrl 
      } : iconFile;

      // Update state first
      setMediaFiles(updatedMediaFiles);
      if (updatedIconFile) {
        setIconFile(updatedIconFile);
      }

      // Then notify parent with the correct data
      notifyParentOfChanges(validScreenshots, iconUrl || undefined, youtubeUrl);

      toast({
        title: "Media uploaded successfully",
        description: `${validScreenshots.length} screenshots${iconUrl ? ' and app icon' : ''} uploaded.`
      });

    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload failed",
        description: "There was an error uploading your media. Please try again.",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* App Icon Section */}
      {allowIcon && (
        <div>
          <h4 className="text-sm font-medium mb-3">App Icon</h4>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
            {iconFile ? (
              <div className="relative w-24 h-24 mx-auto">
                <img
                  src={iconFile.url}
                  alt="App icon"
                  className="w-full h-full object-cover rounded-lg"
                />
                <Button
                  onClick={removeIcon}
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0"
                >
                  <X className="w-3 h-3" />
                </Button>
                {iconFile.uploaded && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                )}
              </div>
            ) : (
              <label className="cursor-pointer block text-center">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleIconSelect(e.target.files[0])}
                />
                <FileImage className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Click to upload app icon</p>
                <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
              </label>
            )}
          </div>
        </div>
      )}

      {/* YouTube Video Section */}
      {allowYouTube && (
        <div>
          <h4 className="text-sm font-medium mb-3">Demo Video (Optional)</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Youtube className="w-5 h-5 text-red-600" />
              <Input
                type="url"
                placeholder="https://youtube.com/watch?v=..."
                value={youtubeUrl}
                onChange={(e) => handleYouTubeUrlChange(e.target.value)}
                className="flex-1"
              />
            </div>
            {youtubeUrl && !validateYouTubeUrl(youtubeUrl) && (
              <p className="text-sm text-red-600">Please enter a valid YouTube URL</p>
            )}
            {youtubeUrl && validateYouTubeUrl(youtubeUrl) && (
              <p className="text-sm text-green-600">✓ Valid YouTube URL</p>
            )}
          </div>
        </div>
      )}

      {/* Screenshots Section */}
      <div>
        <h4 className="text-sm font-medium mb-3">
          Screenshots ({mediaFiles.length}/{maxFiles})
        </h4>
        
        {/* File Drop Zone */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <label className="cursor-pointer">
            <input
              type="file"
              multiple
              accept={acceptedTypes.join(',')}
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files)}
              disabled={mediaFiles.length >= maxFiles}
            />
            <Upload className="w-8 h-8 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">Upload Screenshots</h3>
            <p className="text-gray-600 mb-2">
              Drag and drop files here, or click to select
            </p>
            <p className="text-sm text-gray-400">
              Support for images and videos up to 10MB each
            </p>
          </label>
        </div>

        {/* Media Preview Grid */}
        {mediaFiles.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {mediaFiles.map((media) => (
              <div key={media.id} className="relative group">
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  {media.type === 'image' ? (
                    <img
                      src={media.url}
                      alt="Screenshot preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <Play className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                </div>
                
                {/* Remove button */}
                <Button
                  onClick={() => removeMediaFile(media.id)}
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </Button>

                {/* Upload status indicator */}
                {media.uploaded && (
                  <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Upload Button */}
        {(mediaFiles.length > 0 || iconFile) && (
          <div className="mt-4">
            <Button
              onClick={uploadAllMedia}
              disabled={uploading}
              className="w-full"
            >
              {uploading ? 'Uploading...' : `Upload ${mediaFiles.length + (iconFile ? 1 : 0)} file(s)`}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaUploader;
