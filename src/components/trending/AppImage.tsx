
import React from 'react';

interface AppImageProps {
  imageUrl?: string | null;
  name: string;
}

const AppImage: React.FC<AppImageProps> = ({ imageUrl, name }) => {
  return (
    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
      <img
        src={imageUrl || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=64&h=64&fit=crop'}
        alt={name}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default AppImage;
