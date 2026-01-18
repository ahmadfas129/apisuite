import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://apisuite.org'),
  title: 'APISuite - Modern API Marketplace',
  description: 'Discover, test, and connect to thousands of APIs. The ultimate API marketplace for developers and providers.',
  keywords: ['API', 'marketplace', 'developers', 'API testing', 'API documentation', 'API management'],
  authors: [{ name: 'APISuite Team' }],
  creator: 'APISuite.org',
  openGraph: {
    title: 'APISuite - Modern API Marketplace',
    description: 'Discover, test, and connect to thousands of APIs. The ultimate API marketplace for developers and providers.',
    url: 'https://apisuite.org',
    siteName: 'APISuite',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
