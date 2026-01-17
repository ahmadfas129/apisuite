import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-brand-600">APISuite</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/apis" className="text-sm font-medium hover:text-brand-600 transition-colors">
                API Marketplace
              </Link>
              <Link href="/categories" className="text-sm font-medium hover:text-brand-600 transition-colors">
                Categories
              </Link>
              <Link href="/pricing" className="text-sm font-medium hover:text-brand-600 transition-colors">
                Pricing
              </Link>
              <Link href="/docs" className="text-sm font-medium hover:text-brand-600 transition-colors">
                Documentation
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-brand-600 transition-colors">
              Log in
            </Link>
            <Button asChild>
              <Link href="/signup">Sign up</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Discover and Connect to Thousands of APIs
                </h1>
                <p className="text-gray-500 dark:text-gray-400 md:text-xl">
                  APISuite is the ultimate API marketplace for developers and providers. Find, test, and integrate APIs for your next project.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" asChild>
                    <Link href="/apis">Explore APIs</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/publish">Publish Your API</Link>
                  </Button>
                </div>
              </div>
              <div className="mx-auto lg:mx-0 relative">
                <div className="relative h-[350px] w-full overflow-hidden rounded-xl border bg-background p-2 shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 dark:opacity-30"></div>
                  <div className="relative h-full w-full overflow-hidden rounded-lg bg-white dark:bg-gray-950 p-4">
                    <div className="space-y-4">
                      <div className="h-6 w-3/4 rounded-md bg-gray-200 dark:bg-gray-800"></div>
                      <div className="space-y-2">
                        <div className="h-4 w-full rounded-md bg-gray-200 dark:bg-gray-800"></div>
                        <div className="h-4 w-5/6 rounded-md bg-gray-200 dark:bg-gray-800"></div>
                      </div>
                      <div className="flex gap-2">
                        <div className="h-8 w-20 rounded-md bg-brand-500"></div>
                        <div className="h-8 w-20 rounded-md bg-gray-200 dark:bg-gray-800"></div>
                      </div>
                      <div className="h-[180px] w-full rounded-md bg-gray-100 dark:bg-gray-900 p-3">
                        <div className="space-y-2">
                          <div className="h-3 w-full rounded-md bg-gray-200 dark:bg-gray-800"></div>
                          <div className="h-3 w-5/6 rounded-md bg-gray-200 dark:bg-gray-800"></div>
                          <div className="h-3 w-4/6 rounded-md bg-gray-200 dark:bg-gray-800"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white dark:bg-gray-950">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter">Why Choose APISuite?</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Everything you need to discover, test, and integrate APIs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                <div className="h-12 w-12 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-600"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m16 12-4 4-4-4M12 8v7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Easy Discovery</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Find the perfect API for your project with our powerful search and filtering tools.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                <div className="h-12 w-12 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-600"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Secure Integration</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Safely manage API keys and credentials with our secure authentication system.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                <div className="h-12 w-12 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-600"
                  >
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-3 3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Usage Analytics</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Track API performance, usage, and errors with comprehensive analytics.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* API Categories Section */}
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter">Popular API Categories</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Explore our wide range of API categories
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {['Finance', 'Weather', 'Social', 'E-commerce', 'Travel', 'AI', 'Maps', 'Messaging', 'Payments', 'Media', 'Health', 'Sports'].map((category, index) => (
                index < 12 && (
                  <Link
                    key={category}
                    href={`/category/${category.toLowerCase()}`}
                    className="flex flex-col items-center justify-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:border-brand-500 dark:hover:border-brand-500 transition-colors"
                  >
                    <div className="h-12 w-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-3">
                      <span className="text-lg font-medium text-brand-600">{category.charAt(0)}</span>
                    </div>
                    <span className="text-sm font-medium">{category}</span>
                  </Link>
                )
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button variant="outline" asChild>
                <Link href="/categories">View All Categories</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-brand-600 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">Ready to Publish Your API?</h2>
                <p className="text-brand-100">
                  Join thousands of API providers on APISuite and reach developers worldwide.
                </p>
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/publish">Get Started</Link>
                </Button>
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">Looking for the Perfect API?</h2>
                <p className="text-brand-100">
                  Browse our marketplace to find the right API for your next project.
                </p>
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/apis">Explore APIs</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container px-4 md:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            <div className="col-span-2 lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <span className="text-xl font-bold text-brand-600">APISuite</span>
              </Link>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                The ultimate API marketplace for developers and providers.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-500 hover:text-brand-600">
                  <span className="sr-only">Twitter</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-500 hover:text-brand-600">
                  <span className="sr-only">GitHub</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
                <a href="#" className="text-gray-500 hover:text-brand-600">
                  <span className="sr-only">LinkedIn</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/apis" className="text-gray-500 hover:text-brand-600">
                    API Marketplace
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-gray-500 hover:text-brand-600">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="text-gray-500 hover:text-brand-600">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/changelog" className="text-gray-500 hover:text-brand-600">
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/blog" className="text-gray-500 hover:text-brand-600">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/community" className="text-gray-500 hover:text-brand-600">
                    Community
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="text-gray-500 hover:text-brand-600">
                    Support
                  </Link>
                </li>
                <li>
                  <Link href="/status" className="text-gray-500 hover:text-brand-600">
                    Status
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-gray-500 hover:text-brand-600">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-gray-500 hover:text-brand-600">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/legal/privacy" className="text-gray-500 hover:text-brand-600">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/legal/terms" className="text-gray-500 hover:text-brand-600">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} APISuite. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="/legal/privacy" className="text-xs text-gray-500 hover:text-brand-600">
                Privacy Policy
              </Link>
              <Link href="/legal/terms" className="text-xs text-gray-500 hover:text-brand-600">
                Terms of Service
              </Link>
              <Link href="/legal/cookies" className="text-xs text-gray-500 hover:text-brand-600">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
