// Sitemap generation utility for SEO
export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export class SitemapGenerator {
  private baseUrl: string;

  constructor(baseUrl: string = window.location.origin) {
    this.baseUrl = baseUrl;
  }

  generateSitemap(urls: SitemapUrl[]): string {
    const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
    const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
    const urlsetClose = '</urlset>';

    const urlEntries = urls.map(url => {
      const loc = `<loc>${this.baseUrl}${url.loc}</loc>`;
      const lastmod = url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : '';
      const changefreq = url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : '';
      const priority = url.priority ? `<priority>${url.priority}</priority>` : '';

      return `  <url>
    ${loc}
    ${lastmod}
    ${changefreq}
    ${priority}
  </url>`;
    }).join('\n');

    return `${xmlHeader}
${urlsetOpen}
${urlEntries}
${urlsetClose}`;
  }

  generateAppsSitemap(apps: any[]): SitemapUrl[] {
    return apps.map(app => ({
      loc: `/app/${app.slug || app.name.toLowerCase().replace(/\s+/g, '-')}`,
      lastmod: app.updated_at || app.created_at,
      changefreq: 'weekly' as const,
      priority: 0.8
    }));
  }

  generateCategoriesSitemap(categories: string[]): SitemapUrl[] {
    return categories.map(category => ({
      loc: `/category/${category.toLowerCase()}`,
      changefreq: 'daily' as const,
      priority: 0.7
    }));
  }

  generateStaticPagesSitemap(): SitemapUrl[] {
    return [
      {
        loc: '/',
        changefreq: 'daily',
        priority: 1.0
      },
      {
        loc: '/trending',
        changefreq: 'hourly',
        priority: 0.9
      },
      {
        loc: '/categories',
        changefreq: 'daily',
        priority: 0.8
      },
      {
        loc: '/submit-app',
        changefreq: 'monthly',
        priority: 0.6
      },
      {
        loc: '/badges',
        changefreq: 'weekly',
        priority: 0.5
      }
    ];
  }

  async generateFullSitemap(apps: any[], categories: string[]): Promise<string> {
    const staticPages = this.generateStaticPagesSitemap();
    const appPages = this.generateAppsSitemap(apps);
    const categoryPages = this.generateCategoriesSitemap(categories);

    const allUrls = [...staticPages, ...appPages, ...categoryPages];
    return this.generateSitemap(allUrls);
  }
}

// Export a singleton instance
export const sitemapGenerator = new SitemapGenerator();
