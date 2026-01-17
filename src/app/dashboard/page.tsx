"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock user data
const mockUser = {
  id: "1",
  name: "John Doe",
  email: "john.doe@example.com",
  image: null,
  role: "USER",
  createdAt: "2023-10-15T12:00:00Z"
};

// Mock subscriptions data
const mockSubscriptions = [
  {
    id: "1",
    apiId: "1",
    apiName: "Weather API",
    apiLogo: null,
    planName: "Standard",
    status: "ACTIVE",
    startDate: "2023-10-20T10:30:00Z",
    endDate: null,
    price: 49,
    requestsUsed: 45678,
    requestsLimit: 100000
  },
  {
    id: "2",
    apiId: "2",
    apiName: "Payment Gateway",
    apiLogo: null,
    planName: "Premium",
    status: "ACTIVE",
    startDate: "2023-09-15T14:20:00Z",
    endDate: null,
    price: 199,
    requestsUsed: 12345,
    requestsLimit: 500000
  },
  {
    id: "3",
    apiId: "3",
    apiName: "Social Media Connector",
    apiLogo: null,
    planName: "Basic",
    status: "PAST_DUE",
    startDate: "2023-08-10T09:15:00Z",
    endDate: null,
    price: 29,
    requestsUsed: 9876,
    requestsLimit: 50000
  }
];

// Mock API keys data
const mockApiKeys = [
  {
    id: "1",
    name: "Production Key",
    key: "pk_live_123456789abcdef",
    isActive: true,
    createdAt: "2023-10-20T10:35:00Z",
    expiresAt: null
  },
  {
    id: "2",
    name: "Development Key",
    key: "pk_dev_abcdef123456789",
    isActive: true,
    createdAt: "2023-10-20T10:40:00Z",
    expiresAt: null
  },
  {
    id: "3",
    name: "Test Key",
    key: "pk_test_987654321abcdef",
    isActive: false,
    createdAt: "2023-09-15T14:25:00Z",
    expiresAt: "2023-12-15T14:25:00Z"
  }
];

// Mock usage analytics data
const mockUsageAnalytics = [
  { date: "2023-11-01", requests: 1250 },
  { date: "2023-11-02", requests: 1340 },
  { date: "2023-11-03", requests: 1100 },
  { date: "2023-11-04", requests: 1420 },
  { date: "2023-11-05", requests: 1550 },
  { date: "2023-11-06", requests: 1200 },
  { date: "2023-11-07", requests: 1300 }
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const user = mockUser;
  const subscriptions = mockSubscriptions;
  const apiKeys = mockApiKeys;
  const usageAnalytics = mockUsageAnalytics;

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  // Calculate usage percentage
  const calculateUsagePercentage = (used: number, limit: number) => {
    return Math.round((used / limit) * 100);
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
                <AvatarImage src={user.image || undefined} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{user.name}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your API subscriptions and usage
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/apis">Browse APIs</Link>
              </Button>
              <Button asChild>
                <Link href="/dashboard/settings">Settings</Link>
              </Button>
            </div>
          </div>

          {/* Dashboard Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-4 w-full md:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
              <TabsTrigger value="api-keys">API Keys</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Active Subscriptions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {subscriptions.filter(sub => sub.status === "ACTIVE").length}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Active API Keys
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {apiKeys.filter(key => key.isActive).length}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total API Requests (7d)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {usageAnalytics.reduce((sum, day) => sum + day.requests, 0).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Monthly Spend
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      ${subscriptions.reduce((sum, sub) => sum + sub.price, 0)}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Recent Subscriptions */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Recent Subscriptions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {subscriptions.slice(0, 3).map((subscription) => (
                        <div key={subscription.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                              <div className="text-lg font-semibold text-brand-600">{subscription.apiName.charAt(0)}</div>
                            </div>
                            <div>
                              <h4 className="font-medium">{subscription.apiName}</h4>
                              <p className="text-sm text-muted-foreground">{subscription.planName} Plan</p>
                            </div>
                          </div>
                          <Badge className={
                            subscription.status === "ACTIVE" ? "bg-green-500" : 
                            subscription.status === "PAST_DUE" ? "bg-yellow-500" : 
                            "bg-red-500"
                          }>
                            {subscription.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <Link href="#subscriptions" onClick={() => setActiveTab("subscriptions")}>
                          View All Subscriptions
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Usage Overview */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Usage Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {subscriptions.slice(0, 3).map((subscription) => (
                        <div key={subscription.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{subscription.apiName}</h4>
                            <span className="text-sm text-muted-foreground">
                              {subscription.requestsUsed.toLocaleString()} / {subscription.requestsLimit.toLocaleString()}
                            </span>
                          </div>
                          <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${
                                calculateUsagePercentage(subscription.requestsUsed, subscription.requestsLimit) > 90 
                                  ? "bg-red-500" 
                                  : calculateUsagePercentage(subscription.requestsUsed, subscription.requestsLimit) > 75 
                                    ? "bg-yellow-500" 
                                    : "bg-green-500"
                              }`}
                              style={{ width: `${calculateUsagePercentage(subscription.requestsUsed, subscription.requestsLimit)}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <Link href="#usage" onClick={() => setActiveTab("usage")}>
                          View Detailed Usage
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Subscriptions Tab */}
            <TabsContent value="subscriptions" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Your API Subscriptions</CardTitle>
                    <Button asChild>
                      <Link href="/apis">Add New Subscription</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {subscriptions.map((subscription) => (
                      <div key={subscription.id} className="border-b pb-6 last:border-0 last:pb-0">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                              <div className="text-lg font-semibold text-brand-600">{subscription.apiName.charAt(0)}</div>
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg">{subscription.apiName}</h3>
                              <div className="flex items-center gap-3 mt-1">
                                <Badge className={
                                  subscription.status === "ACTIVE" ? "bg-green-500" : 
                                  subscription.status === "PAST_DUE" ? "bg-yellow-500" : 
                                  "bg-red-500"
                                }>
                                  {subscription.status}
                                </Badge>
                                <span className="text-sm text-muted-foreground">
                                  {subscription.planName} Plan
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  ${subscription.price}/month
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/apis/${subscription.apiId}`}>View API</Link>
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/apis/${subscription.apiId}/test`}>Test API</Link>
                            </Button>
                            <Button variant="destructive" size="sm">
                              Cancel
                            </Button>
                          </div>
                        </div>
                        <div className="mt-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">API Usage</span>
                            <span className="text-sm text-muted-foreground">
                              {subscription.requestsUsed.toLocaleString()} / {subscription.requestsLimit.toLocaleString()} requests
                            </span>
                          </div>
                          <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${
                                calculateUsagePercentage(subscription.requestsUsed, subscription.requestsLimit) > 90 
                                  ? "bg-red-500" 
                                  : calculateUsagePercentage(subscription.requestsUsed, subscription.requestsLimit) > 75 
                                    ? "bg-yellow-500" 
                                    : "bg-green-500"
                              }`}
                              style={{ width: `${calculateUsagePercentage(subscription.requestsUsed, subscription.requestsLimit)}%` }}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Subscribed on {formatDate(subscription.startDate)}</span>
                            {subscription.endDate && (
                              <span>Expires on {formatDate(subscription.endDate)}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* API Keys Tab */}
            <TabsContent value="api-keys" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Your API Keys</CardTitle>
                    <Button>Generate New Key</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {apiKeys.map((apiKey) => (
                      <div key={apiKey.id} className="border-b pb-6 last:border-0 last:pb-0">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{apiKey.name}</h3>
                              <Badge className={apiKey.isActive ? "bg-green-500" : "bg-gray-500"}>
                                {apiKey.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono">
                                {apiKey.key.substring(0, 8)}...{apiKey.key.substring(apiKey.key.length - 4)}
                              </code>
                              <Button variant="ghost" size="sm" className="h-7 px-2">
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
                                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                                </svg>
                              </Button>
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Created on {formatDate(apiKey.createdAt)}
                              {apiKey.expiresAt && (
                                <> · Expires on {formatDate(apiKey.expiresAt)}</>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              Regenerate
                            </Button>
                            {apiKey.isActive ? (
                              <Button variant="destructive" size="sm">
                                Deactivate
                              </Button>
                            ) : (
                              <Button variant="outline" size="sm">
                                Activate
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Usage Tab */}
            <TabsContent value="usage" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>API Usage (Last 7 Days)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] flex items-end gap-2">
                      {usageAnalytics.map((day, index) => {
                        const maxRequests = Math.max(...usageAnalytics.map(d => d.requests));
                        const height = (day.requests / maxRequests) * 100;
                        
                        return (
                          <div key={index} className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full bg-brand-100 dark:bg-brand-900/20 rounded-sm relative" style={{ height: `${height}%` }}>
                              <div className="absolute inset-x-0 bottom-0 bg-brand-500 rounded-sm" style={{ height: `${height}%` }}></div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Usage Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium">Total Requests (7d)</h4>
                          <span className="text-sm font-medium">
                            {usageAnalytics.reduce((sum, day) => sum + day.requests, 0).toLocaleString()}
                          </span>
                        </div>
                        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-500" style={{ width: "100%" }}></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium">Average Daily Requests</h4>
                          <span className="text-sm font-medium">
                            {Math.round(usageAnalytics.reduce((sum, day) => sum + day.requests, 0) / usageAnalytics.length).toLocaleString()}
                          </span>
                        </div>
                        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-500" style={{ width: "70%" }}></div>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t">
                        <h4 className="text-sm font-medium mb-3">Top APIs by Usage</h4>
                        <div className="space-y-3">
                          {subscriptions.slice(0, 3).map((subscription, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                                  <div className="text-sm font-semibold text-brand-600">{subscription.apiName.charAt(0)}</div>
                                </div>
                                <span className="text-sm">{subscription.apiName}</span>
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {subscription.requestsUsed.toLocaleString()} requests
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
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
