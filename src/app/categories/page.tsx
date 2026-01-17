"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";

// Mock categories data
const mockCategories = [
  {
    id: "1",
    name: "Weather",
    slug: "weather",
    description: "Weather APIs for forecasts, historical data, and more",
    icon: "cloud",
    apiCount: 12
  },
  {
    id: "2",
    name: "Finance",
    slug: "finance",
    description: "Finance APIs for payments, banking, and more",
    icon: "dollar-sign",
    apiCount: 18
  },
  {
    id: "3",
    name: "Social",
    slug: "social",
    description: "Social media APIs for integration with popular platforms",
    icon: "users",
    apiCount: 9
  },
  {
    id: "4",
    name: "E-commerce",
    slug: "e-commerce",
    description: "E-commerce APIs for product data, inventory, and orders",
    icon: "shopping-bag",
    apiCount: 14
  },
  {
    id: "5",
    name: "AI",
    slug: "ai",
    description: "Artificial Intelligence APIs for machine learning and data analysis",
    icon: "cpu",
    apiCount: 21
  },
  {
    id: "6",
    name: "Maps",
    slug: "maps",
    description: "Maps and geolocation APIs for location-based services",
    icon: "map",
    apiCount: 8
  },
  {
    id: "7",
    name: "Communication",
    slug: "communication",
    description: "Communication APIs for messaging, email, and notifications",
    icon: "message-circle",
    apiCount: 11
  },
  {
    id: "8",
    name: "Health",
    slug: "health",
    description: "Health APIs for medical data, fitness tracking, and more",
    icon: "heart",
    apiCount: 7
  }
];

export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Filter categories based on search term
  const filteredCategories = mockCategories.filter(category => 
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-6">
            <Logo size="md" />
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/apis" className="text-sm font-medium hover:text-brand-600 transition-colors">
                API Marketplace
              </Link>
              <Link href="/categories" className="text-sm font-medium text-brand-600">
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
            <Link href="/login">
              <Button variant="outline">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign up</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">API Categories</h1>
            <p className="text-muted-foreground">
              Browse APIs by category to find the perfect solution for your project
            </p>
          </div>

          {/* Search */}
          <div className="w-full max-w-md">
            <Input
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`}>
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="h-10 w-10 rounded-md bg-brand-100 dark:bg-brand-900/20 flex items-center justify-center text-brand-600">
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
                          className="lucide"
                        >
                          {category.icon === "cloud" && (
                            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                          )}
                          {category.icon === "dollar-sign" && (
                            <>
                              <line x1="12" y1="1" x2="12" y2="23"></line>
                              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                            </>
                          )}
                          {category.icon === "users" && (
                            <>
                              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                              <circle cx="9" cy="7" r="4"></circle>
                              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </>
                          )}
                          {category.icon === "shopping-bag" && (
                            <>
                              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                              <path d="M3 6h18"></path>
                              <path d="M16 10a4 4 0 0 1-8 0"></path>
                            </>
                          )}
                          {category.icon === "cpu" && (
                            <>
                              <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                              <rect x="9" y="9" width="6" height="6"></rect>
                              <path d="M9 2v2"></path>
                              <path d="M15 2v2"></path>
                              <path d="M9 22v-2"></path>
                              <path d="M15 22v-2"></path>
                              <path d="M2 9h2"></path>
                              <path d="M2 15h2"></path>
                              <path d="M22 9h-2"></path>
                              <path d="M22 15h-2"></path>
                            </>
                          )}
                          {category.icon === "map" && (
                            <>
                              <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                              <line x1="9" y1="3" x2="9" y2="18"></line>
                              <line x1="15" y1="6" x2="15" y2="21"></line>
                            </>
                          )}
                          {category.icon === "message-circle" && (
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                          )}
                          {category.icon === "heart" && (
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                          )}
                        </svg>
                      </div>
                      <span className="text-sm text-muted-foreground">{category.apiCount} APIs</span>
                    </div>
                    <CardTitle className="mt-4">{category.name}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">Browse APIs</Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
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
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/docs" className="text-gray-500 hover:text-brand-600">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="text-gray-500 hover:text-brand-600">
                    Support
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
                  <Link href="/legal/privacy" className="text-gray-500 hover:text-brand-600">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} APISuite. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
