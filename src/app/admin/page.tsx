"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

// Mock admin data
const mockAdmin = {
  id: "1",
  name: "Admin User",
  email: "admin@apisuite.org",
  image: null,
  role: "ADMIN",
  createdAt: "2023-09-01T10:00:00Z"
};

// Mock users data
const mockUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "USER",
    createdAt: "2023-09-15T12:30:00Z",
    status: "ACTIVE"
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "PROVIDER",
    createdAt: "2023-09-20T14:45:00Z",
    status: "ACTIVE"
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "USER",
    createdAt: "2023-10-05T09:15:00Z",
    status: "SUSPENDED"
  },
  {
    id: "4",
    name: "Alice Williams",
    email: "alice.williams@example.com",
    role: "PROVIDER",
    createdAt: "2023-10-10T16:20:00Z",
    status: "ACTIVE"
  },
  {
    id: "5",
    name: "Charlie Brown",
    email: "charlie.brown@example.com",
    role: "ADMIN",
    createdAt: "2023-08-25T11:10:00Z",
    status: "ACTIVE"
  }
];

// Mock APIs data
const mockApis = [
  {
    id: "1",
    name: "Weather API",
    providerId: "2",
    providerName: "WeatherTech Inc.",
    category: "Weather",
    status: "PUBLISHED",
    createdAt: "2023-09-15T10:30:00Z",
    subscribers: 12500
  },
  {
    id: "2",
    name: "Payment Gateway",
    providerId: "4",
    providerName: "FinPay Solutions",
    category: "Finance",
    status: "PUBLISHED",
    createdAt: "2023-09-25T14:20:00Z",
    subscribers: 8700
  },
  {
    id: "3",
    name: "Social Media Connector",
    providerId: "2",
    providerName: "WeatherTech Inc.",
    category: "Social",
    status: "PUBLISHED",
    createdAt: "2023-10-05T09:15:00Z",
    subscribers: 5300
  },
  {
    id: "4",
    name: "E-commerce API",
    providerId: "4",
    providerName: "FinPay Solutions",
    category: "E-commerce",
    status: "PENDING_REVIEW",
    createdAt: "2023-10-15T11:40:00Z",
    subscribers: 0
  },
  {
    id: "5",
    name: "Image Recognition",
    providerId: "2",
    providerName: "WeatherTech Inc.",
    category: "AI",
    status: "DRAFT",
    createdAt: "2023-10-20T15:50:00Z",
    subscribers: 0
  }
];

// Mock categories data
const mockCategories = [
  { id: "1", name: "Weather", apiCount: 3 },
  { id: "2", name: "Finance", apiCount: 5 },
  { id: "3", name: "Social", apiCount: 2 },
  { id: "4", name: "E-commerce", apiCount: 4 },
  { id: "5", name: "AI", apiCount: 7 },
  { id: "6", name: "Maps", apiCount: 3 },
  { id: "7", name: "Communication", apiCount: 4 },
  { id: "8", name: "Health", apiCount: 2 }
];

// Mock platform stats
const mockPlatformStats = {
  totalUsers: 1250,
  totalProviders: 45,
  totalApis: 87,
  totalSubscriptions: 24500,
  monthlyRevenue: 125000,
  monthlyApiCalls: 15000000
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const admin = mockAdmin;
  
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  // Filter users based on search term
  const filteredUsers = mockUsers.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter APIs based on search term
  const filteredApis = mockApis.filter(api => 
    api.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    api.providerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    api.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-brand-600">APISuite</span>
            </Link>
            <span className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 text-xs font-medium px-2.5 py-0.5 rounded">
              Admin Panel
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src={admin.image || undefined} />
                <AvatarFallback>{admin.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{admin.name}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">
                Manage users, APIs, and platform settings
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/admin/settings">Platform Settings</Link>
              </Button>
              <Button asChild>
                <Link href="/">Return to Site</Link>
              </Button>
            </div>
          </div>

          {/* Dashboard Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-4 w-full md:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="apis">APIs</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Users
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockPlatformStats.totalUsers.toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Including {mockPlatformStats.totalProviders} API providers
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total APIs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockPlatformStats.totalApis.toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Across {mockCategories.length} categories
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Active Subscriptions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockPlatformStats.totalSubscriptions.toLocaleString()}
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
                      ${mockPlatformStats.monthlyRevenue.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Monthly API Calls
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockPlatformStats.monthlyApiCalls.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Pending Reviews
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockApis.filter(api => api.status === "PENDING_REVIEW").length}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      APIs awaiting approval
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Recent Users */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Recent Users</CardTitle>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="#users" onClick={() => setActiveTab("users")}>
                          View All
                        </Link>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockUsers.slice(0, 5).map((user) => (
                        <div key={user.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-medium">{user.name}</h4>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={
                              user.role === "ADMIN" ? "bg-red-500" : 
                              user.role === "PROVIDER" ? "bg-blue-500" : 
                              "bg-green-500"
                            }>
                              {user.role}
                            </Badge>
                            <Badge variant="outline" className={
                              user.status === "ACTIVE" ? "text-green-500 border-green-200 dark:border-green-800" : 
                              "text-yellow-500 border-yellow-200 dark:border-yellow-800"
                            }>
                              {user.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent APIs */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Recent APIs</CardTitle>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="#apis" onClick={() => setActiveTab("apis")}>
                          View All
                        </Link>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockApis.slice(0, 5).map((api) => (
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
                                  by {api.providerName}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge className={
                            api.status === "PUBLISHED" ? "bg-green-500" : 
                            api.status === "PENDING_REVIEW" ? "bg-yellow-500" : 
                            "bg-gray-500"
                          }>
                            {api.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <CardTitle>User Management</CardTitle>
                    <div className="flex items-center gap-4">
                      <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full md:w-64"
                      />
                      <Button>Add User</Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-medium">User</th>
                          <th className="text-left py-3 px-4 font-medium">Email</th>
                          <th className="text-left py-3 px-4 font-medium">Role</th>
                          <th className="text-left py-3 px-4 font-medium">Status</th>
                          <th className="text-left py-3 px-4 font-medium">Joined</th>
                          <th className="text-left py-3 px-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map((user) => (
                          <tr key={user.id} className="border-b">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="font-medium">{user.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">{user.email}</td>
                            <td className="py-3 px-4">
                              <Badge className={
                                user.role === "ADMIN" ? "bg-red-500" : 
                                user.role === "PROVIDER" ? "bg-blue-500" : 
                                "bg-green-500"
                              }>
                                {user.role}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              <Badge variant="outline" className={
                                user.status === "ACTIVE" ? "text-green-500 border-green-200 dark:border-green-800" : 
                                "text-yellow-500 border-yellow-200 dark:border-yellow-800"
                              }>
                                {user.status}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">{formatDate(user.createdAt)}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">Edit</Button>
                                {user.status === "ACTIVE" ? (
                                  <Button variant="destructive" size="sm">Suspend</Button>
                                ) : (
                                  <Button variant="outline" size="sm">Activate</Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* APIs Tab */}
            <TabsContent value="apis" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <CardTitle>API Management</CardTitle>
                    <div className="flex items-center gap-4">
                      <Input
                        placeholder="Search APIs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full md:w-64"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-medium">API</th>
                          <th className="text-left py-3 px-4 font-medium">Provider</th>
                          <th className="text-left py-3 px-4 font-medium">Category</th>
                          <th className="text-left py-3 px-4 font-medium">Status</th>
                          <th className="text-left py-3 px-4 font-medium">Subscribers</th>
                          <th className="text-left py-3 px-4 font-medium">Created</th>
                          <th className="text-left py-3 px-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApis.map((api) => (
                          <tr key={api.id} className="border-b">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                                  <div className="text-lg font-semibold text-brand-600">{api.name.charAt(0)}</div>
                                </div>
                                <span className="font-medium">{api.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">{api.providerName}</td>
                            <td className="py-3 px-4">
                              <Badge variant="outline">{api.category}</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className={
                                api.status === "PUBLISHED" ? "bg-green-500" : 
                                api.status === "PENDING_REVIEW" ? "bg-yellow-500" : 
                                "bg-gray-500"
                              }>
                                {api.status}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">{api.subscribers.toLocaleString()}</td>
                            <td className="py-3 px-4">{formatDate(api.createdAt)}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">View</Button>
                                {api.status === "PENDING_REVIEW" && (
                                  <Button size="sm">Approve</Button>
                                )}
                                {api.status === "PUBLISHED" && (
                                  <Button variant="destructive" size="sm">Unpublish</Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Categories Tab */}
            <TabsContent value="categories" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Categories</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockCategories.map((category) => (
                        <div key={category.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                          <div>
                            <h4 className="font-medium">{category.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {category.apiCount} APIs
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button variant="destructive" size="sm">Delete</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Add New Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium block mb-2">Category Name</label>
                        <Input placeholder="Enter category name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-2">Description (Optional)</label>
                        <Input placeholder="Enter category description" />
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-2">Icon (Optional)</label>
                        <Input type="file" />
                      </div>
                      <Button className="w-full">Add Category</Button>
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
        <div className="container px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-brand-600">APISuite</span>
              <span className="text-xs text-muted-foreground">Admin Panel</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} APISuite. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
