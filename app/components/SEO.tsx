import React from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  noIndex?: boolean;
  canonicalUrl?: string;
  structuredData?: object;
}

const SEO: React.FC<SEOProps> = ({
  title = 'DreamBeesApps - Discover Amazing Applications',
  description = 'Discover, explore, and share amazing applications with the DreamBeesApps community.',
  keywords = 'apps, applications, discover, community, reviews, web apps, indie apps',
  image = '/og-image.png',
  url,
  type = 'website',
  noIndex = false,
  canonicalUrl,
  structuredData
}) => {
  // For Next.js, this component is mainly used for structured data
  // The main SEO is handled by Next.js metadata API in layout.tsx
  
  return (
    <>
      {/* Structured Data */}
      {structuredData && (
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      )}
    </>
  );
};

export default SEO;
