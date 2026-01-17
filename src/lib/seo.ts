import { Metadata } from 'next';

// Default metadata for the site
export const defaultMetadata: Metadata = {
  title: {
    default: 'APISuite | The Ultimate API Marketplace',
    template: '%s | APISuite',
  },
  description: 'Discover, test, and integrate with thousands of APIs. APISuite is the ultimate marketplace for developers and API providers.',
  keywords: ['API', 'marketplace', 'developers', 'integration', 'API documentation', 'API testing', 'API management'],
  authors: [{ name: 'APISuite Team' }],
  creator: 'APISuite',
  publisher: 'APISuite',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://apisuite.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://apisuite.org',
    siteName: 'APISuite',
    title: 'APISuite | The Ultimate API Marketplace',
    description: 'Discover, test, and integrate with thousands of APIs. APISuite is the ultimate marketplace for developers and API providers.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'APISuite - The Ultimate API Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APISuite | The Ultimate API Marketplace',
    description: 'Discover, test, and integrate with thousands of APIs. APISuite is the ultimate marketplace for developers and API providers.',
    images: ['/images/twitter-image.png'],
    creator: '@apisuite',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
};

// Generate metadata for API pages
export function generateApiMetadata(api: {
  name: string;
  description: string;
  shortDescription?: string;
  category: string;
  slug: string;
}): Metadata {
  const title = `${api.name} API`;
  const description = api.shortDescription || api.description;
  
  return {
    title,
    description: description.length > 160 ? `${description.substring(0, 157)}...` : description,
    keywords: [api.name, 'API', api.category, 'integration', 'documentation', 'testing'],
    alternates: {
      canonical: `/apis/${api.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/apis/${api.slug}`,
      images: [
        {
          url: `/images/apis/${api.slug}.png`,
          width: 1200,
          height: 630,
          alt: `${api.name} API - APISuite`,
        },
      ],
    },
    twitter: {
      title,
      description,
      images: [`/images/apis/${api.slug}.png`],
    },
  };
}

// Generate metadata for category pages
export function generateCategoryMetadata(category: {
  name: string;
  description?: string;
  slug: string;
}): Metadata {
  const title = `${category.name} APIs`;
  const description = category.description || `Explore ${category.name} APIs on APISuite. Find, test, and integrate with the best ${category.name.toLowerCase()} APIs for your projects.`;
  
  return {
    title,
    description,
    keywords: [category.name, 'APIs', 'integration', 'marketplace'],
    alternates: {
      canonical: `/categories/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/categories/${category.slug}`,
    },
    twitter: {
      title,
      description,
    },
  };
}

// Generate structured data for API pages (JSON-LD)
export function generateApiStructuredData(api: {
  name: string;
  description: string;
  url: string;
  provider: {
    name: string;
    url?: string;
  };
  datePublished: string;
  dateModified?: string;
  averageRating?: number;
  ratingCount?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${api.name} API`,
    description: api.description,
    applicationCategory: 'WebAPI',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    provider: {
      '@type': 'Organization',
      name: api.provider.name,
      url: api.provider.url,
    },
    url: api.url,
    datePublished: api.datePublished,
    dateModified: api.dateModified || api.datePublished,
    ...(api.averageRating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: api.averageRating,
        ratingCount: api.ratingCount || 0,
        bestRating: '5',
        worstRating: '1',
      },
    }),
  };
}

// Generate sitemap entries for APIs
export async function generateApiSitemapEntries() {
  // In a real implementation, this would fetch APIs from the database
  // For this example, we'll return a mock structure
  return [
    {
      url: '/apis/weather-api',
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: '/apis/payment-gateway',
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    // Add more API entries here
  ];
}

// Generate sitemap entries for categories
export async function generateCategorySitemapEntries() {
  // In a real implementation, this would fetch categories from the database
  return [
    {
      url: '/categories/weather',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: '/categories/finance',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    // Add more category entries here
  ];
}
