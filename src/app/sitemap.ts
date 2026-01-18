import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { generateApiSitemapEntries, generateCategorySitemapEntries } from '@/lib/seo';

// Mark this route as dynamic since it queries the database
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Base URLs
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://apisuite.org';
  
  // Static routes
  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/apis`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/signup`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ];

  try {
    // Get all published APIs
    const apis = await prisma.api.findMany({
      where: {
        status: 'PUBLISHED',
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    });

    // Define type for API data
    interface ApiData {
      slug: string;
      updatedAt: Date;
    }
    
    // Generate API routes
    const apiRoutes = apis.map((api: ApiData) => ({
      url: `${baseUrl}/apis/${api.slug}`,
      lastModified: api.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

    // Get all categories
    const categories = await prisma.category.findMany({
      select: {
        slug: true,
        updatedAt: true,
      },
    });

    // Define type for Category data
    interface CategoryData {
      slug: string;
      updatedAt: Date;
    }
    
    // Generate category routes
    const categoryRoutes = categories.map((category: CategoryData) => ({
      url: `${baseUrl}/categories/${category.slug}`,
      lastModified: category.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

    // Combine all routes
    return [...staticRoutes, ...apiRoutes, ...categoryRoutes];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    
    // If database access fails, fall back to static entries
    const apiEntries = await generateApiSitemapEntries();
    const categoryEntries = await generateCategorySitemapEntries();
    
    return [...staticRoutes, ...apiEntries, ...categoryEntries];
  }
}
