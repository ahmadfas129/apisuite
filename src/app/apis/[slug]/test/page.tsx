"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock API data
const mockApiDetails = {
  id: "1",
  name: "Weather API",
  slug: "weather-api",
  description: "Get accurate weather forecasts for any location worldwide",
  shortDescription: "Global weather data and forecasts",
  logo: "/images/apis/weather.png",
  category: "Weather",
  endpoints: [
    {
      id: "1",
      name: "Current Weather",
      path: "/current",
      method: "GET",
      description: "Get current weather data for a specific location",
      parameters: [
        { name: "lat", type: "number", required: true, description: "Latitude", defaultValue: "40.7128" },
        { name: "lon", type: "number", required: true, description: "Longitude", defaultValue: "-74.0060" },
        { name: "units", type: "string", required: false, description: "Units of measurement (metric, imperial)", defaultValue: "metric" }
      ],
      headers: [
        { name: "X-API-Key", required: true, description: "Your API key", defaultValue: "demo_key_123456" }
      ],
      responseExample: `{
  "location": {
    "name": "New York",
    "region": "New York",
    "country": "United States of America",
    "lat": 40.71,
    "lon": -74.01,
    "tz_id": "America/New_York",
    "localtime": "2023-11-15 14:30"
  },
  "current": {
    "temp_c": 12.0,
    "temp_f": 53.6,
    "condition": {
      "text": "Partly cloudy",
      "icon": "//cdn.weatherapi.com/weather/64x64/day/116.png"
    },
    "wind_mph": 6.9,
    "wind_kph": 11.2,
    "wind_dir": "NW",
    "humidity": 58,
    "cloud": 25,
    "feelslike_c": 10.9,
    "feelslike_f": 51.6,
    "uv": 4.0
  }
}`
    },
    {
      id: "2",
      name: "Forecast",
      path: "/forecast",
      method: "GET",
      description: "Get weather forecast for a specific location",
      parameters: [
        { name: "lat", type: "number", required: true, description: "Latitude", defaultValue: "40.7128" },
        { name: "lon", type: "number", required: true, description: "Longitude", defaultValue: "-74.0060" },
        { name: "days", type: "number", required: false, description: "Number of days (1-15)", defaultValue: "3" },
        { name: "units", type: "string", required: false, description: "Units of measurement (metric, imperial)", defaultValue: "metric" }
      ],
      headers: [
        { name: "X-API-Key", required: true, description: "Your API key", defaultValue: "demo_key_123456" }
      ],
      responseExample: `{
  "location": {
    "name": "New York",
    "region": "New York",
    "country": "United States of America",
    "lat": 40.71,
    "lon": -74.01,
    "tz_id": "America/New_York",
    "localtime": "2023-11-15 14:30"
  },
  "forecast": {
    "forecastday": [
      {
        "date": "2023-11-15",
        "day": {
          "maxtemp_c": 14.2,
          "maxtemp_f": 57.6,
          "mintemp_c": 8.3,
          "mintemp_f": 46.9,
          "condition": {
            "text": "Sunny",
            "icon": "//cdn.weatherapi.com/weather/64x64/day/113.png"
          },
          "uv": 4.0
        },
        "astro": {
          "sunrise": "06:43 AM",
          "sunset": "04:41 PM",
          "moonrise": "08:12 PM",
          "moonset": "10:34 AM"
        },
        "hour": [
          // Hourly forecast data
        ]
      },
      // Additional forecast days
    ]
  }
}`
    },
    {
      id: "3",
      name: "Historical",
      path: "/history",
      method: "GET",
      description: "Get historical weather data for a specific location",
      parameters: [
        { name: "lat", type: "number", required: true, description: "Latitude", defaultValue: "40.7128" },
        { name: "lon", type: "number", required: true, description: "Longitude", defaultValue: "-74.0060" },
        { name: "date", type: "string", required: true, description: "Date in YYYY-MM-DD format", defaultValue: "2023-10-15" },
        { name: "units", type: "string", required: false, description: "Units of measurement (metric, imperial)", defaultValue: "metric" }
      ],
      headers: [
        { name: "X-API-Key", required: true, description: "Your API key", defaultValue: "demo_key_123456" }
      ],
      responseExample: `{
  "location": {
    "name": "New York",
    "region": "New York",
    "country": "United States of America",
    "lat": 40.71,
    "lon": -74.01,
    "tz_id": "America/New_York"
  },
  "forecast": {
    "forecastday": [
      {
        "date": "2023-10-15",
        "day": {
          "maxtemp_c": 16.5,
          "maxtemp_f": 61.7,
          "mintemp_c": 10.2,
          "mintemp_f": 50.4,
          "avgtemp_c": 13.4,
          "avgtemp_f": 56.1,
          "condition": {
            "text": "Partly cloudy",
            "icon": "//cdn.weatherapi.com/weather/64x64/day/116.png"
          },
          "uv": 3.0
        },
        "hour": [
          // Hourly historical data
        ]
      }
    ]
  }
}`
    }
  ]
};

export default function ApiTestingConsole() {
  const params = useParams();
  const slug = params.slug as string;
  
  // In a real app, we would fetch the API details based on the slug
  const api = mockApiDetails;
  
  const [selectedEndpoint, setSelectedEndpoint] = useState(api.endpoints[0].id);
  const [requestParams, setRequestParams] = useState<Record<string, string>>({});
  const [requestHeaders, setRequestHeaders] = useState<Record<string, string>>({});
  const [responseData, setResponseData] = useState<string | null>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"params" | "headers" | "body">("params");
  const [requestBody, setRequestBody] = useState("");
  
  // Get the current endpoint
  const currentEndpoint = api.endpoints.find(endpoint => endpoint.id === selectedEndpoint);
  
  // Initialize parameters and headers with default values
  useEffect(() => {
    if (currentEndpoint) {
      const params: Record<string, string> = {};
      currentEndpoint.parameters.forEach(param => {
        if (param.defaultValue) {
          params[param.name] = param.defaultValue;
        }
      });
      setRequestParams(params);
      
      const headers: Record<string, string> = {};
      currentEndpoint.headers.forEach(header => {
        if (header.defaultValue) {
          headers[header.name] = header.defaultValue;
        }
      });
      setRequestHeaders(headers);
    }
  }, [currentEndpoint]);
  
  // Handle parameter change
  const handleParamChange = (name: string, value: string) => {
    setRequestParams(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Handle header change
  const handleHeaderChange = (name: string, value: string) => {
    setRequestHeaders(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Handle endpoint change
  const handleEndpointChange = (endpointId: string) => {
    setSelectedEndpoint(endpointId);
    setResponseData(null);
    setResponseStatus(null);
    setResponseTime(null);
    
    // Reset params and headers with new endpoint's default values
    const newEndpoint = api.endpoints.find(endpoint => endpoint.id === endpointId);
    if (newEndpoint) {
      const params: Record<string, string> = {};
      newEndpoint.parameters.forEach(param => {
        if (param.defaultValue) {
          params[param.name] = param.defaultValue;
        }
      });
      setRequestParams(params);
      
      const headers: Record<string, string> = {};
      newEndpoint.headers.forEach(header => {
        if (header.defaultValue) {
          headers[header.name] = header.defaultValue;
        }
      });
      setRequestHeaders(headers);
    }
  };
  
  // Send request
  const handleSendRequest = () => {
    if (!currentEndpoint) return;
    
    setIsLoading(true);
    
    // In a real app, we would make an actual API call
    // For this demo, we'll simulate a response after a delay
    setTimeout(() => {
      setResponseData(currentEndpoint.responseExample);
      setResponseStatus(200);
      setResponseTime(Math.floor(Math.random() * 300) + 100); // Random time between 100-400ms
      setIsLoading(false);
    }, 1000);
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
          {/* API Info */}
          <div className="flex items-center gap-4">
            <Link href={`/apis/${slug}`} className="text-sm font-medium text-brand-600 hover:underline">
              &larr; Back to {api.name}
            </Link>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 items-start">
            <div className="h-12 w-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden shrink-0">
              <div className="text-lg font-semibold text-brand-600">{api.name.charAt(0)}</div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{api.name} - Testing Console</h1>
              <p className="text-muted-foreground mt-1">
                Test API endpoints and see responses in real-time
              </p>
            </div>
          </div>

          {/* Testing Console */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Request Panel */}
            <div className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Request</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Endpoint Selection */}
                    <div>
                      <label className="text-sm font-medium block mb-2">Endpoint</label>
                      <Select value={selectedEndpoint} onValueChange={handleEndpointChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an endpoint" />
                        </SelectTrigger>
                        <SelectContent>
                          {api.endpoints.map((endpoint) => (
                            <SelectItem key={endpoint.id} value={endpoint.id}>
                              <div className="flex items-center gap-2">
                                <Badge className={endpoint.method === "GET" ? "bg-green-500" : "bg-blue-500"}>
                                  {endpoint.method}
                                </Badge>
                                <span>{endpoint.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {currentEndpoint && (
                      <>
                        {/* Endpoint URL */}
                        <div>
                          <label className="text-sm font-medium block mb-2">URL</label>
                          <div className="flex items-center gap-2 bg-muted p-2 rounded-md text-sm font-mono">
                            <Badge className={currentEndpoint.method === "GET" ? "bg-green-500" : "bg-blue-500"}>
                              {currentEndpoint.method}
                            </Badge>
                            <span className="flex-1 overflow-x-auto">
                              https://api.weatherapi.com/v1{currentEndpoint.path}
                            </span>
                          </div>
                        </div>

                        {/* Tabs for Params, Headers, Body */}
                        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="params">Parameters</TabsTrigger>
                            <TabsTrigger value="headers">Headers</TabsTrigger>
                            <TabsTrigger value="body">Body</TabsTrigger>
                          </TabsList>

                          {/* Parameters Tab */}
                          <TabsContent value="params" className="space-y-4 mt-4">
                            {currentEndpoint.parameters.length > 0 ? (
                              currentEndpoint.parameters.map((param) => (
                                <div key={param.name}>
                                  <div className="flex items-center gap-2 mb-1">
                                    <label className="text-sm font-medium">{param.name}</label>
                                    {param.required && (
                                      <span className="text-red-500 text-xs">*required</span>
                                    )}
                                  </div>
                                  <Input
                                    value={requestParams[param.name] || ""}
                                    onChange={(e) => handleParamChange(param.name, e.target.value)}
                                    placeholder={param.description}
                                  />
                                  <p className="text-xs text-muted-foreground mt-1">{param.description}</p>
                                </div>
                              ))
                            ) : (
                              <p className="text-sm text-muted-foreground">No parameters required</p>
                            )}
                          </TabsContent>

                          {/* Headers Tab */}
                          <TabsContent value="headers" className="space-y-4 mt-4">
                            {currentEndpoint.headers.length > 0 ? (
                              currentEndpoint.headers.map((header) => (
                                <div key={header.name}>
                                  <div className="flex items-center gap-2 mb-1">
                                    <label className="text-sm font-medium">{header.name}</label>
                                    {header.required && (
                                      <span className="text-red-500 text-xs">*required</span>
                                    )}
                                  </div>
                                  <Input
                                    value={requestHeaders[header.name] || ""}
                                    onChange={(e) => handleHeaderChange(header.name, e.target.value)}
                                    placeholder={header.description}
                                  />
                                  <p className="text-xs text-muted-foreground mt-1">{header.description}</p>
                                </div>
                              ))
                            ) : (
                              <p className="text-sm text-muted-foreground">No headers required</p>
                            )}
                          </TabsContent>

                          {/* Body Tab */}
                          <TabsContent value="body" className="mt-4">
                            {currentEndpoint.method !== "GET" ? (
                              <div>
                                <textarea
                                  className="w-full h-40 p-2 border rounded-md font-mono text-sm bg-muted"
                                  value={requestBody}
                                  onChange={(e) => setRequestBody(e.target.value)}
                                  placeholder="Enter request body (JSON)"
                                />
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground">GET requests do not have a request body</p>
                            )}
                          </TabsContent>
                        </Tabs>

                        {/* Send Button */}
                        <Button 
                          onClick={handleSendRequest} 
                          disabled={isLoading}
                          className="w-full"
                        >
                          {isLoading ? "Sending..." : "Send Request"}
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Response Panel */}
            <div>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Response</CardTitle>
                    {responseStatus && (
                      <div className="flex items-center gap-4">
                        <Badge className={responseStatus >= 200 && responseStatus < 300 ? "bg-green-500" : "bg-red-500"}>
                          {responseStatus}
                        </Badge>
                        {responseTime && (
                          <span className="text-sm text-muted-foreground">{responseTime}ms</span>
                        )}
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {responseData ? (
                    <pre className="bg-muted p-4 rounded-md overflow-auto max-h-[500px] text-sm font-mono whitespace-pre-wrap">
                      {responseData}
                    </pre>
                  ) : (
                    <div className="flex items-center justify-center h-[500px] text-muted-foreground">
                      {isLoading ? (
                        <div className="flex flex-col items-center gap-2">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
                          <p>Sending request...</p>
                        </div>
                      ) : (
                        <p>Send a request to see the response</p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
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
