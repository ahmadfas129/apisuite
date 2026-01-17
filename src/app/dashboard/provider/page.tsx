"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock provider data
const mockProvider = {
  id: "1",
  name: "WeatherTech Inc.",
  email: "admin@weathertech.com",
  image: null,
  role: "PROVIDER",
  createdAt: "2023-09-10T12:00:00Z",
  verified: true
};

// Mock API listings data
const mockApiListings = [
  {
    id: "1",
    name: "Weather API",
    slug: "weather-api",
    description: "Get accurate weather forecasts for any location worldwide",
    category: "Weather",
    status: "PUBLISHED",
    createdAt: "2023-09-15T10:30:00Z",
    updatedAt: "2023-10-20T14:20:00Z",
    subscribers: 12500,
    averageRating: 4.7,
    totalRevenue: 24500
  },
  {
    id: "2",
    name: "Climate Data API",
    slug: "climate-data-api",
    description: "Historical climate data and projections for research",
    category: "Weather",
    status: "PUBLISHED",
    createdAt: "2023-10-05T09:15:00Z",
    updatedAt: "2023-10-25T11:10:00Z",
    subscribers: 3200,
    averageRating: 4.5,
    totalRevenue: 9600
  },
  {
    id: "3",
    name: "Weather Alerts API",
    slug: "weather-alerts-api",
    description: "Real-time severe weather alerts and notifications",
    category: "Weather",
    status: "DRAFT",
    createdAt: "2023-11-01T15:45:00Z",
    updatedAt: "2023-11-01T15:45:00Z",
    subscribers: 0,
    averageRating: 0,
    totalRevenue: 0
  }
];

// Mock revenue data
const mockRevenueData = [
  { month: "Jun", revenue: 15000 },
  { month: "Jul", revenue: 17500 },
  { month: "Aug", revenue: 19000 },
  { month: "Sep", revenue: 21500 },
  { month: "Oct", revenue: 24500 },
  { month: "Nov", revenue: 28000 }
];

// Mock subscribers data
const mockSubscriberData = [
  { month: "Jun", subscribers: 8000 },
  { month: "Jul", subscribers: 9200 },
  { month: "Aug", subscribers: 10100 },
  { month: "Sep", subscribers: 11300 },
  { month: "Oct", subscribers: 12500 },
  { month: "Nov", subscribers: 13800 }
];

export default function ProviderDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const provider = mockProvider;
  const apiListings = mockApiListings;
  const revenueData = mockRevenueData;
  const subscriberData = mockSubscriberData;

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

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
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src={provider.image || undefined} />
                <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{provider.name}</span>
              {provider.verified && (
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
                  className="text-blue-500"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Provider Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your APIs and monitor performance
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/dashboard/provider/settings">Settings</Link>
              </Button>
              <Button asChild>
                <Link href="/dashboard/provider/create-api">Create New API</Link>
              </Button>
            </div>
          </div>

          {/* Dashboard Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-3 w-full md:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="apis">My APIs</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total APIs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {apiListings.length}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Subscribers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {apiListings.reduce((sum, api) => sum + api.subscribers, 0).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Average Rating
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold flex items-center gap-1">
                      {(apiListings.reduce((sum, api) => sum + (api.averageRating * api.subscribers), 0) / 
                        apiListings.reduce((sum, api) => sum + api.subscribers, 0)).toFixed(1)}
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
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Monthly Revenue
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      ${revenueData[revenueData.length - 1].revenue.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Top APIs */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Top APIs by Subscribers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {apiListings
                        .filter(api => api.status === "PUBLISHED")
                        .sort((a, b) => b.subscribers - a.subscribers)
                        .slice(0, 3)
                        .map((api) => (
                          <div key={api.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                                <div className="text-lg font-semibold text-brand-600">{api.name.charAt(0)}</div>
                              </div>
                              <div>
                                <h4 className="font-medium">{api.name}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline">{api.category}</Badge>
                                  <span className="text-xs text-muted-foreground">
                                    {api.subscribers.toLocaleString()} subscribers
                                  </span>
                                </div>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/dashboard/provider/apis/${api.id}`}>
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
                                >
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </Link>
                            </Button>
                          </div>
                        ))}
                    </div>
                    <div className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <Link href="#apis" onClick={() => setActiveTab("apis")}>
                          View All APIs
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Revenue Chart */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Monthly Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[200px] flex items-end gap-2">
                      {revenueData.map((month, index) => {
                        const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
                        const height = (month.revenue / maxRevenue) * 100;
                        
                        return (
                          <div key={index} className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full bg-brand-100 dark:bg-brand-900/20 rounded-sm relative" style={{ height: `${height}%` }}>
                              <div className="absolute inset-x-0 bottom-0 bg-brand-500 rounded-sm" style={{ height: `${height}%` }}></div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {month.month}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between text-sm">
                        <span>Total Revenue (YTD)</span>
                        <span className="font-medium">
                          ${revenueData.reduce((sum, month) => sum + month.revenue, 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* APIs Tab */}
            <TabsContent value="apis" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Your API Listings</CardTitle>
                    <Button asChild>
                      <Link href="/dashboard/provider/create-api">Create New API</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {apiListings.map((api) => (
                      <div key={api.id} className="border-b pb-6 last:border-0 last:pb-0">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                              <div className="text-lg font-semibold text-brand-600">{api.name.charAt(0)}</div>
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg">{api.name}</h3>
                              <div className="flex items-center gap-3 mt-1">
                                <Badge className={
                                  api.status === "PUBLISHED" ? "bg-green-500" : "bg-yellow-500"
                                }>
                                  {api.status}
                                </Badge>
                                <Badge variant="outline">{api.category}</Badge>
                                <span className="text-sm text-muted-foreground">
                                  Created {formatDate(api.createdAt)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/dashboard/provider/apis/${api.id}`}>Edit</Link>
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/apis/${api.slug}`}>View Public</Link>
                            </Button>
                            {api.status === "DRAFT" ? (
                              <Button size="sm">
                                Publish
                              </Button>
                            ) : (
                              <Button variant="destructive" size="sm">
                                Unpublish
                              </Button>
                            )}
                          </div>
                        </div>
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="flex flex-col">
                            <span className="text-sm text-muted-foreground">Subscribers</span>
                            <span className="font-medium">{api.subscribers.toLocaleString()}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm text-muted-foreground">Rating</span>
                            <span className="font-medium flex items-center gap-1">
                              {api.averageRating.toFixed(1)}
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="12"
                                height="12"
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
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm text-muted-foreground">Revenue</span>
                            <span className="font-medium">${api.totalRevenue.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="mt-6">
              <div className="grid grid-cols-1 gap-6">
                {/* Subscriber Growth Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Subscriber Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] flex items-end gap-2">
                      {subscriberData.map((month, index) => {
                        const maxSubscribers = Math.max(...subscriberData.map(d => d.subscribers));
                        const height = (month.subscribers / maxSubscribers) * 100;
                        
                        return (
                          <div key={index} className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full bg-brand-100 dark:bg-brand-900/20 rounded-sm relative" style={{ height: `${height}%` }}>
                              <div className="absolute inset-x-0 bottom-0 bg-brand-500 rounded-sm" style={{ height: `${height}%` }}></div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {month.month}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between text-sm">
                        <span>Growth Rate (Last Month)</span>
                        <span className="font-medium text-green-500">
                          +{Math.round(((subscriberData[subscriberData.length - 1].subscribers - 
                            subscriberData[subscriberData.length - 2].subscribers) / 
                            subscriberData[subscriberData.length - 2].subscribers) * 100)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* API Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle>API Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">API</th>
                            <th className="text-left py-3 px-4 font-medium">Subscribers</th>
                            <th className="text-left py-3 px-4 font-medium">Rating</th>
                            <th className="text-left py-3 px-4 font-medium">Revenue</th>
                            <th className="text-left py-3 px-4 font-medium">Growth</th>
                          </tr>
                        </thead>
                        <tbody>
                          {apiListings
                            .filter(api => api.status === "PUBLISHED")
                            .map((api) => (
                              <tr key={api.id} className="border-b last:border-0">
                                <td className="py-3 px-4">
                                  <div className="flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                                      <div className="text-sm font-semibold text-brand-600">{api.name.charAt(0)}</div>
                                    </div>
                                    <span className="font-medium">{api.name}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-4">{api.subscribers.toLocaleString()}</td>
                                <td className="py-3 px-4">
                                  <div className="flex items-center gap-1">
                                    {api.averageRating.toFixed(1)}
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="12"
                                      height="12"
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
                                  </div>
                                </td>
                                <td className="py-3 px-4">${api.totalRevenue.toLocaleString()}</td>
                                <td className="py-3 px-4">
                                  <span className="text-green-500">+12%</span>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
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
                  <Link href="/blog" className="text-gray-500 hover:text-brand-600">
                    Blog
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
