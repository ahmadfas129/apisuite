"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Mock API data
const mockApiDetails = {
  id: "1",
  name: "Weather API",
  slug: "weather-api",
  description: "Get accurate weather forecasts for any location worldwide. Our Weather API provides real-time weather data, forecasts, historical weather information, and more. Perfect for weather apps, travel sites, and any application that needs reliable weather data.",
  shortDescription: "Global weather data and forecasts",
  logo: "/images/apis/weather.png",
  coverImage: "/images/apis/weather-cover.jpg",
  category: "Weather",
  tags: ["weather", "forecast", "geolocation", "climate", "meteorology"],
  pricing: [
    { name: "Free", price: 0, requestLimit: 1000, features: ["Current weather data", "5-day forecast", "Basic location search"] },
    { name: "Standard", price: 49, requestLimit: 100000, features: ["Everything in Free", "15-day forecast", "Historical weather data", "Advanced location search"] },
    { name: "Premium", price: 199, requestLimit: 1000000, features: ["Everything in Standard", "Minute-by-minute forecasts", "Weather alerts", "Climate analysis", "Dedicated support"] }
  ],
  averageRating: 4.7,
  totalSubscribers: 12500,
  owner: {
    name: "WeatherTech Inc.",
    logo: "/images/providers/weathertech.png",
    verified: true
  },
  endpoints: [
    {
      name: "Current Weather",
      path: "/current",
      method: "GET",
      description: "Get current weather data for a specific location",
      parameters: [
        { name: "lat", type: "number", required: true, description: "Latitude" },
        { name: "lon", type: "number", required: true, description: "Longitude" },
        { name: "units", type: "string", required: false, description: "Units of measurement (metric, imperial)" }
      ]
    },
    {
      name: "Forecast",
      path: "/forecast",
      method: "GET",
      description: "Get weather forecast for a specific location",
      parameters: [
        { name: "lat", type: "number", required: true, description: "Latitude" },
        { name: "lon", type: "number", required: true, description: "Longitude" },
        { name: "days", type: "number", required: false, description: "Number of days (1-15)" },
        { name: "units", type: "string", required: false, description: "Units of measurement (metric, imperial)" }
      ]
    },
    {
      name: "Historical",
      path: "/historical",
      method: "GET",
      description: "Get historical weather data for a specific location",
      parameters: [
        { name: "lat", type: "number", required: true, description: "Latitude" },
        { name: "lon", type: "number", required: true, description: "Longitude" },
        { name: "date", type: "string", required: true, description: "Date in YYYY-MM-DD format" },
        { name: "units", type: "string", required: false, description: "Units of measurement (metric, imperial)" }
      ]
    }
  ]
};

export default function ApiDetailPage({ params }: { params: { slug: string } }) {
  const [activeTab, setActiveTab] = useState("overview");
  const api = mockApiDetails; // In a real app, this would fetch data based on the slug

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
        {/* API Header */}
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="h-20 w-20 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden shrink-0">
            <div className="text-3xl font-semibold text-brand-600">{api.name.charAt(0)}</div>
          </div>
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold">{api.name}</h1>
                  <Badge variant="outline" className="bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300 border-brand-200 dark:border-brand-800">
                    {api.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mt-2">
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
                  <span className="text-sm text-muted-foreground">
                    {api.totalSubscribers.toLocaleString()} subscribers
                  </span>
                  <span className="text-sm text-muted-foreground">
                    By {api.owner.name}
                    {api.owner.verified && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="inline-block ml-1 text-blue-500"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    )}
                  </span>
                </div>
              </div>
              <Button>Subscribe</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {api.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8">
          <TabsList className="w-full border-b rounded-none bg-transparent justify-start">
            <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-600 data-[state=active]:bg-transparent">
              Overview
            </TabsTrigger>
            <TabsTrigger value="endpoints" className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-600 data-[state=active]:bg-transparent">
              Endpoints
            </TabsTrigger>
            <TabsTrigger value="pricing" className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-600 data-[state=active]:bg-transparent">
              Pricing
            </TabsTrigger>
            <TabsTrigger value="documentation" className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-600 data-[state=active]:bg-transparent">
              Documentation
            </TabsTrigger>
            <TabsTrigger value="examples" className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-600 data-[state=active]:bg-transparent">
              Examples
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-semibold mb-4">About {api.name}</h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p>{api.description}</p>
                  <h3>Features</h3>
                  <ul>
                    <li>Real-time weather data for any location worldwide</li>
                    <li>Accurate forecasts up to 15 days</li>
                    <li>Historical weather data</li>
                    <li>Severe weather alerts</li>
                    <li>Minute-by-minute precipitation forecasts</li>
                    <li>Air quality and UV index data</li>
                  </ul>
                  <h3>Use Cases</h3>
                  <ul>
                    <li>Weather applications for mobile and web</li>
                    <li>Travel and tourism platforms</li>
                    <li>Outdoor activity planning tools</li>
                    <li>Agriculture and farming applications</li>
                    <li>Energy consumption optimization</li>
                    <li>Emergency management systems</li>
                  </ul>
                </div>
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Start</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2">API Base URL</h4>
                        <div className="bg-muted p-2 rounded-md text-sm font-mono">
                          https://api.weatherapi.com/v1
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2">Authentication</h4>
                        <p className="text-sm text-muted-foreground">
                          API key required in header or query parameter
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2">Response Format</h4>
                        <p className="text-sm text-muted-foreground">
                          JSON (default), XML available
                        </p>
                      </div>
                      <div className="pt-2">
                        <Button size="sm" className="w-full">
                          Get API Key
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Endpoints Tab */}
          <TabsContent value="endpoints" className="mt-6">
            <h2 className="text-2xl font-semibold mb-4">API Endpoints</h2>
            <div className="space-y-6">
              {api.endpoints.map((endpoint) => (
                <Card key={endpoint.path}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{endpoint.name}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {endpoint.description}
                        </p>
                      </div>
                      <Badge className={endpoint.method === "GET" ? "bg-green-500" : "bg-blue-500"}>
                        {endpoint.method}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2">Endpoint</h4>
                        <div className="bg-muted p-2 rounded-md text-sm font-mono">
                          https://api.weatherapi.com/v1{endpoint.path}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2">Parameters</h4>
                        <div className="border rounded-md divide-y">
                          <div className="grid grid-cols-4 p-2 text-sm font-medium bg-muted">
                            <div>Name</div>
                            <div>Type</div>
                            <div>Required</div>
                            <div>Description</div>
                          </div>
                          {endpoint.parameters.map((param) => (
                            <div key={param.name} className="grid grid-cols-4 p-2 text-sm">
                              <div className="font-mono">{param.name}</div>
                              <div>{param.type}</div>
                              <div>{param.required ? "Yes" : "No"}</div>
                              <div>{param.description}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Pricing Tab */}
          <TabsContent value="pricing" className="mt-6">
            <h2 className="text-2xl font-semibold mb-4">Pricing Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {api.pricing.map((plan) => (
                <Card key={plan.name} className={plan.name === "Standard" ? "border-brand-500 shadow-md" : ""}>
                  <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    <div className="mt-2">
                      <span className="text-3xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Up to {plan.requestLimit.toLocaleString()} API calls per month
                    </p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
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
                            className="text-green-500 mt-0.5"
                          >
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6" variant={plan.name === "Standard" ? "default" : "outline"}>
                      Subscribe
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Documentation Tab */}
          <TabsContent value="documentation" className="mt-6">
            <h2 className="text-2xl font-semibold mb-4">API Documentation</h2>
            <div className="prose dark:prose-invert max-w-none">
              <p>
                Complete documentation for the Weather API. Learn how to authenticate, make requests, and handle responses.
              </p>
              
              <h3>Authentication</h3>
              <p>
                All API requests require an API key. You can include your API key in the request header or as a query parameter.
              </p>
              
              <div className="bg-muted p-4 rounded-md">
                <p className="font-mono text-sm">
                  # Header authentication<br />
                  X-API-Key: your_api_key_here
                </p>
                <p className="font-mono text-sm mt-2">
                  # Query parameter authentication<br />
                  https://api.weatherapi.com/v1/current?key=your_api_key_here&lat=40.7128&lon=-74.0060
                </p>
              </div>
              
              <h3>Rate Limiting</h3>
              <p>
                Rate limits are based on your subscription plan. If you exceed your rate limit, you'll receive a 429 Too Many Requests response.
              </p>
              
              <h3>Error Handling</h3>
              <p>
                The API uses standard HTTP status codes to indicate the success or failure of a request.
              </p>
              
              <table className="w-full">
                <thead>
                  <tr>
                    <th>Status Code</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>200</td>
                    <td>Success</td>
                  </tr>
                  <tr>
                    <td>400</td>
                    <td>Bad Request - Invalid parameters</td>
                  </tr>
                  <tr>
                    <td>401</td>
                    <td>Unauthorized - Invalid API key</td>
                  </tr>
                  <tr>
                    <td>403</td>
                    <td>Forbidden - You don't have access to this resource</td>
                  </tr>
                  <tr>
                    <td>429</td>
                    <td>Too Many Requests - Rate limit exceeded</td>
                  </tr>
                  <tr>
                    <td>500</td>
                    <td>Server Error - Something went wrong on our end</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Examples Tab */}
          <TabsContent value="examples" className="mt-6">
            <h2 className="text-2xl font-semibold mb-4">Code Examples</h2>
            
            <Tabs defaultValue="javascript" className="w-full">
              <TabsList>
                <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
                <TabsTrigger value="curl">cURL</TabsTrigger>
              </TabsList>
              
              <TabsContent value="javascript" className="mt-4">
                <div className="bg-muted p-4 rounded-md">
                  <pre className="text-sm font-mono whitespace-pre-wrap">
{`// Get current weather data
const apiKey = 'your_api_key_here';
const lat = 40.7128;
const lon = -74.0060;

fetch(\`https://api.weatherapi.com/v1/current?key=\${apiKey}&lat=\${lat}&lon=\${lon}\`)
  .then(response => response.json())
  .then(data => {
    console.log('Current weather:', data);
  })
  .catch(error => {
    console.error('Error fetching weather data:', error);
  });`}
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="python" className="mt-4">
                <div className="bg-muted p-4 rounded-md">
                  <pre className="text-sm font-mono whitespace-pre-wrap">
{`# Get current weather data
import requests

api_key = 'your_api_key_here'
lat = 40.7128
lon = -74.0060

url = f'https://api.weatherapi.com/v1/current'
params = {
    'key': api_key,
    'lat': lat,
    'lon': lon
}

response = requests.get(url, params=params)
data = response.json()

print('Current weather:', data)`}
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="curl" className="mt-4">
                <div className="bg-muted p-4 rounded-md">
                  <pre className="text-sm font-mono whitespace-pre-wrap">
{`# Get current weather data
curl -X GET "https://api.weatherapi.com/v1/current?key=your_api_key_here&lat=40.7128&lon=-74.0060" \\
  -H "Accept: application/json"`}
                  </pre>
                </div>
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>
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
