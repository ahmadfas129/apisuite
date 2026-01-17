"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data for APIs
const mockApis = [
  {
    id: "1",
    name: "Weather API",
    slug: "weather-api",
    description: "Get accurate weather forecasts for any location worldwide",
    shortDescription: "Global weather data and forecasts",
    logo: "/images/apis/weather.png",
    category: "Weather",
    tags: ["weather", "forecast", "geolocation"],
    pricing: "Free - $199/mo",
    averageRating: 4.7,
    totalSubscribers: 12500,
  },
  {
    id: "2",
    name: "Payment Gateway",
    slug: "payment-gateway",
    description: "Process payments securely with our robust payment gateway",
    shortDescription: "Secure payment processing solution",
    logo: "/images/apis/payment.png",
    category: "Finance",
    tags: ["payments", "transactions", "e-commerce"],
    pricing: "$49 - $499/mo",
    averageRating: 4.9,
    totalSubscribers: 8700,
  },
  {
    id: "3",
    name: "Social Media Connector",
    slug: "social-media-connector",
    description: "Connect and interact with major social media platforms",
    shortDescription: "Unified social media integration",
    logo: "/images/apis/social.png",
    category: "Social",
    tags: ["social media", "integration", "automation"],
    pricing: "$29 - $299/mo",
    averageRating: 4.5,
    totalSubscribers: 6300,
  },
  {
    id: "4",
    name: "E-commerce Platform",
    slug: "ecommerce-platform",
    description: "Complete e-commerce solution with inventory and order management",
    shortDescription: "Full-featured e-commerce backend",
    logo: "/images/apis/ecommerce.png",
    category: "E-commerce",
    tags: ["e-commerce", "inventory", "orders"],
    pricing: "$99 - $999/mo",
    averageRating: 4.6,
    totalSubscribers: 5200,
  },
  {
    id: "5",
    name: "Travel Booking",
    slug: "travel-booking",
    description: "Book flights, hotels, and car rentals through a single API",
    shortDescription: "Comprehensive travel booking system",
    logo: "/images/apis/travel.png",
    category: "Travel",
    tags: ["travel", "booking", "flights", "hotels"],
    pricing: "Custom pricing",
    averageRating: 4.4,
    totalSubscribers: 3800,
  },
  {
    id: "6",
    name: "AI Text Analysis",
    slug: "ai-text-analysis",
    description: "Analyze and extract insights from text using AI",
    shortDescription: "Advanced text analysis with AI",
    logo: "/images/apis/ai.png",
    category: "AI",
    tags: ["ai", "nlp", "text analysis"],
    pricing: "$59 - $599/mo",
    averageRating: 4.8,
    totalSubscribers: 7400,
  },
  {
    id: "7",
    name: "Mapping Service",
    slug: "mapping-service",
    description: "Detailed maps, geocoding, and routing capabilities",
    shortDescription: "Comprehensive mapping and location services",
    logo: "/images/apis/maps.png",
    category: "Maps",
    tags: ["maps", "geocoding", "routing"],
    pricing: "$39 - $399/mo",
    averageRating: 4.7,
    totalSubscribers: 9200,
  },
  {
    id: "8",
    name: "SMS Gateway",
    slug: "sms-gateway",
    description: "Send and receive SMS messages globally",
    shortDescription: "Global SMS messaging service",
    logo: "/images/apis/messaging.png",
    category: "Messaging",
    tags: ["sms", "messaging", "notifications"],
    pricing: "Pay-as-you-go",
    averageRating: 4.6,
    totalSubscribers: 6800,
  },
];

// Mock categories
const categories = [
  "All Categories",
  "Finance",
  "Weather",
  "Social",
  "E-commerce",
  "Travel",
  "AI",
  "Maps",
  "Messaging",
];

export default function ApiMarketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [sortOption, setSortOption] = useState("popular");

  // Filter APIs based on search term and category
  const filteredApis = mockApis.filter((api) => {
    const matchesSearch =
      api.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      api.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      api.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === "All Categories" || api.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort APIs based on selected option
  const sortedApis = [...filteredApis].sort((a, b) => {
    if (sortOption === "popular") {
      return b.totalSubscribers - a.totalSubscribers;
    } else if (sortOption === "rating") {
      return b.averageRating - a.averageRating;
    } else if (sortOption === "name-asc") {
      return a.name.localeCompare(b.name);
    } else if (sortOption === "name-desc") {
      return b.name.localeCompare(a.name);
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-brand-600">APISuite</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/apis" className="text-sm font-medium text-brand-600 transition-colors">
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

      <main className="container py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold">API Marketplace</h1>
            <p className="text-muted-foreground">
              Discover and connect to thousands of APIs for your next project
            </p>
          </div>

          {/* Search and filters */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-4">
            <div className="relative">
              <Input
                placeholder="Search APIs by name, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortOption} onValueChange={setSortOption}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tabs for different views */}
          <Tabs defaultValue="grid" className="w-full">
            <TabsList className="grid w-[200px] grid-cols-2">
              <TabsTrigger value="grid">Grid</TabsTrigger>
              <TabsTrigger value="list">List</TabsTrigger>
            </TabsList>
            
            {/* Grid View */}
            <TabsContent value="grid" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedApis.map((api) => (
                  <Link href={`/apis/${api.slug}`} key={api.id} className="group">
                    <Card className="h-full overflow-hidden hover:border-brand-500 transition-colors">
                      <CardHeader className="p-4 pb-0">
                        <div className="flex items-start justify-between">
                          <div className="h-12 w-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                            <div className="text-lg font-semibold text-brand-600">{api.name.charAt(0)}</div>
                          </div>
                          <Badge variant="outline" className="bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300 border-brand-200 dark:border-brand-800">
                            {api.category}
                          </Badge>
                        </div>
                        <div className="mt-3">
                          <h3 className="font-semibold text-lg group-hover:text-brand-600 transition-colors">
                            {api.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {api.shortDescription}
                          </p>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-3">
                        <div className="flex flex-wrap gap-2 mt-2">
                          {api.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-yellow-500"
                          >
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                          <span className="text-sm font-medium">{api.averageRating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{api.pricing}</span>
                      </CardFooter>
                    </Card>
                  </Link>
                ))}
              </div>
            </TabsContent>
            
            {/* List View */}
            <TabsContent value="list" className="mt-6">
              <div className="flex flex-col gap-4">
                {sortedApis.map((api) => (
                  <Link href={`/apis/${api.slug}`} key={api.id} className="group">
                    <Card className="overflow-hidden hover:border-brand-500 transition-colors">
                      <div className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4">
                        <div className="h-12 w-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden shrink-0">
                          <div className="text-lg font-semibold text-brand-600">{api.name.charAt(0)}</div>
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="font-semibold text-lg group-hover:text-brand-600 transition-colors">
                              {api.name}
                            </h3>
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className="bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300 border-brand-200 dark:border-brand-800">
                                {api.category}
                              </Badge>
                              <div className="flex items-center gap-1">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="text-yellow-500"
                                >
                                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                                <span className="text-sm font-medium">{api.averageRating}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {api.shortDescription}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {api.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center justify-between mt-4">
                            <div className="text-sm text-muted-foreground">
                              <span className="font-medium">{api.totalSubscribers.toLocaleString()}</span> subscribers
                            </div>
                            <span className="text-sm font-medium">{api.pricing}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background mt-16">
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
