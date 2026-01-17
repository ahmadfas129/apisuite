"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";

// Mock documentation sections
const documentationSections = [
  {
    id: "getting-started",
    title: "Getting Started",
    content: [
      {
        id: "introduction",
        title: "Introduction",
        content: `
# Welcome to APISuite Documentation

APISuite is a comprehensive API marketplace that connects developers with API providers. This documentation will help you get started with using our platform, whether you're a developer looking to integrate APIs into your applications or a provider looking to publish your APIs.

## What is APISuite?

APISuite is a platform that:

- Provides a centralized marketplace for discovering and subscribing to APIs
- Offers comprehensive documentation and testing tools for each API
- Manages API keys and subscriptions
- Tracks API usage and performance
- Facilitates payments between consumers and providers

## How to Use This Documentation

This documentation is organized into several sections:

- **Getting Started**: Basic information about the platform and how to set up your account
- **For Developers**: Guides for finding, testing, and integrating APIs
- **For Providers**: Instructions for publishing and managing your APIs
- **API Reference**: Detailed technical documentation for the APISuite platform API
        `
      },
      {
        id: "account-setup",
        title: "Account Setup",
        content: `
# Setting Up Your Account

To get started with APISuite, you'll need to create an account and set up your profile.

## Creating an Account

1. Click the "Sign up" button in the top-right corner of the homepage
2. Enter your email address and create a password
3. Choose your account type: Developer or Provider
4. Complete your profile information

## Account Types

APISuite supports two main account types:

### Developer Accounts

Developer accounts are for users who want to discover and use APIs in their applications. With a developer account, you can:

- Browse the API marketplace
- Subscribe to APIs
- Generate API keys
- Monitor your API usage
- Manage your subscriptions

### Provider Accounts

Provider accounts are for users who want to publish their APIs on the marketplace. With a provider account, you can:

- Publish APIs
- Define pricing plans
- Manage API documentation
- Monitor subscriber usage
- Receive payments for API usage
        `
      },
      {
        id: "authentication",
        title: "Authentication",
        content: `
# Authentication

Most actions on APISuite require authentication. Here's how authentication works on our platform.

## User Authentication

To authenticate as a user on the APISuite website, you can:

1. Log in with your email and password
2. Use OAuth with supported providers (Google, GitHub, etc.)
3. Use API tokens for programmatic access to your account

## API Authentication

When making requests to APIs you've subscribed to, you'll need to authenticate using API keys.

### API Keys

API keys are unique identifiers that authenticate your requests to an API. To use an API key:

1. Subscribe to an API in the marketplace
2. Generate an API key from your dashboard
3. Include the API key in your requests as specified in the API documentation

### Example: Including an API Key in Headers

\`\`\`javascript
fetch('https://api.example.com/data', {
  headers: {
    'x-api-key': 'your-api-key-here'
  }
})
\`\`\`

### API Key Security

Always keep your API keys secure:

- Never expose API keys in client-side code
- Don't commit API keys to public repositories
- Rotate API keys periodically
- Use different API keys for development and production
        `
      }
    ]
  },
  {
    id: "for-developers",
    title: "For Developers",
    content: [
      {
        id: "finding-apis",
        title: "Finding APIs",
        content: `
# Finding APIs

APISuite offers several ways to discover APIs that meet your needs.

## Browsing the Marketplace

The API marketplace is organized to help you find APIs quickly:

- **Categories**: Browse APIs by category (Weather, Finance, Social, etc.)
- **Featured APIs**: Discover popular and recommended APIs
- **New Arrivals**: See the latest APIs added to the platform

## Searching for APIs

Use the search functionality to find specific APIs:

1. Enter keywords in the search bar
2. Filter results by category, pricing, or features
3. Sort results by popularity, rating, or date added

## Comparing APIs

When you've found multiple APIs that might meet your needs, you can compare them:

1. Add APIs to your comparison list
2. View side-by-side comparisons of features, pricing, and performance
3. Read reviews from other developers

## Evaluating APIs

Before subscribing to an API, you should evaluate it based on:

- **Documentation quality**: Is the documentation clear and comprehensive?
- **Endpoint coverage**: Does it provide all the functionality you need?
- **Performance**: What are the response times and uptime guarantees?
- **Pricing**: Is the pricing model suitable for your usage patterns?
- **Support**: What level of support does the provider offer?
        `
      },
      {
        id: "testing-apis",
        title: "Testing APIs",
        content: `
# Testing APIs

APISuite provides tools to test APIs before integrating them into your applications.

## API Testing Console

Each API in the marketplace includes a testing console that allows you to:

1. Explore available endpoints
2. Set request parameters
3. Send test requests
4. View responses

## Using the Testing Console

To use the testing console:

1. Navigate to an API's detail page
2. Click the "Test" tab
3. Select an endpoint from the list
4. Configure request parameters
5. Click "Send Request"
6. View the response

## Test Limitations

Note that the testing console has some limitations:

- Some endpoints may require authentication
- Rate limits may apply to test requests
- Certain endpoints may not be available for testing

## Sample Code

After testing an endpoint, you can generate sample code in various programming languages:

- JavaScript
- Python
- Ruby
- PHP
- Java
- Go

This sample code includes the necessary authentication and parameters for the endpoint you tested.
        `
      },
      {
        id: "integrating-apis",
        title: "Integrating APIs",
        content: `
# Integrating APIs

Once you've found and tested an API, you can integrate it into your application.

## Subscription Process

Before integrating an API, you need to subscribe to it:

1. Navigate to the API's detail page
2. Select a pricing plan
3. Complete the subscription process
4. Generate an API key

## Integration Steps

The general steps for integrating an API are:

1. Install the appropriate client library (if available)
2. Configure the client with your API key
3. Make requests to the API endpoints
4. Handle responses and errors

## Example Integration (JavaScript)

Here's an example of integrating an API using JavaScript:

\`\`\`javascript
// Install the client library
// npm install example-api-client

// Import the client
const ExampleAPI = require('example-api-client');

// Configure the client
const client = new ExampleAPI({
  apiKey: 'your-api-key-here'
});

// Make a request
async function fetchData() {
  try {
    const response = await client.getData({
      param1: 'value1',
      param2: 'value2'
    });
    
    console.log(response);
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

fetchData();
\`\`\`

## Best Practices

When integrating APIs, follow these best practices:

- Implement proper error handling
- Cache responses when appropriate
- Respect rate limits
- Monitor your usage
- Keep client libraries updated
        `
      }
    ]
  },
  {
    id: "for-providers",
    title: "For Providers",
    content: [
      {
        id: "publishing-apis",
        title: "Publishing APIs",
        content: `
# Publishing APIs

As a provider, you can publish your APIs on APISuite to reach a wider audience of developers.

## Publication Process

The process for publishing an API includes:

1. Creating an API profile
2. Defining endpoints and parameters
3. Writing documentation
4. Setting up pricing plans
5. Submitting for review

## Creating an API Profile

To create an API profile:

1. Log in to your provider account
2. Navigate to the Provider Dashboard
3. Click "Create New API"
4. Fill in the basic information:
   - API name
   - Short description
   - Category
   - Logo

## Defining Endpoints

For each endpoint in your API, you'll need to specify:

- Path (e.g., /users/{id})
- HTTP method (GET, POST, PUT, DELETE)
- Parameters (path, query, header, body)
- Response format and status codes

## Writing Documentation

Good documentation is crucial for API adoption. Your documentation should include:

- Overview of the API's purpose and functionality
- Authentication requirements
- Detailed endpoint descriptions
- Request and response examples
- Error handling information
- Rate limiting policies

## Setting Up Pricing Plans

APISuite supports multiple pricing models:

- Free (with or without limits)
- Subscription-based (monthly or annual)
- Pay-per-request
- Tiered pricing

For each pricing plan, you can define:

- Price
- Request limits
- Features included
- Support level
        `
      },
      {
        id: "managing-apis",
        title: "Managing APIs",
        content: `
# Managing APIs

After publishing your API, you'll need to manage it effectively.

## API Dashboard

The API Dashboard provides tools to:

- Monitor usage and performance
- Track subscribers
- Manage versions
- Update documentation
- Adjust pricing plans

## Monitoring Usage

The Analytics section shows:

- Total requests over time
- Requests by endpoint
- Error rates
- Response times
- Subscriber growth

## Managing Subscribers

You can view and manage your subscribers:

- See active subscriptions
- View usage by subscriber
- Contact subscribers
- Handle support requests

## Versioning

When updating your API, follow these versioning guidelines:

- Use semantic versioning (MAJOR.MINOR.PATCH)
- Create a new version for breaking changes
- Document changes between versions
- Provide migration guides for major updates

## Support

As a provider, you're responsible for supporting your API:

- Respond to support tickets
- Address bugs and issues
- Communicate planned downtime
- Provide regular updates
        `
      }
    ]
  },
  {
    id: "api-reference",
    title: "API Reference",
    content: [
      {
        id: "platform-api",
        title: "Platform API",
        content: `
# APISuite Platform API

The APISuite Platform API allows you to interact with APISuite programmatically.

## Base URL

All API requests should be sent to:

\`\`\`
https://api.apisuite.org/v1
\`\`\`

## Authentication

Authenticate with the Platform API using an API token:

\`\`\`
Authorization: Bearer YOUR_API_TOKEN
\`\`\`

You can generate API tokens in your account settings.

## Endpoints

### Authentication

\`\`\`
POST /auth/token
\`\`\`

Generate an access token.

**Request Body:**

\`\`\`json
{
  "email": "user@example.com",
  "password": "your-password"
}
\`\`\`

**Response:**

\`\`\`json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600
}
\`\`\`

### User Management

\`\`\`
GET /users/me
\`\`\`

Get the current user's profile.

**Response:**

\`\`\`json
{
  "id": "user-123",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "role": "DEVELOPER"
}
\`\`\`

### API Management

\`\`\`
GET /apis
\`\`\`

List all APIs.

**Query Parameters:**

- \`category\`: Filter by category
- \`q\`: Search term
- \`page\`: Page number
- \`limit\`: Results per page

**Response:**

\`\`\`json
{
  "total": 100,
  "page": 1,
  "limit": 10,
  "data": [
    {
      "id": "api-123",
      "name": "Weather API",
      "description": "Get weather forecasts",
      "category": "Weather",
      "provider": {
        "id": "provider-123",
        "name": "Weather Inc."
      }
    },
    // More APIs...
  ]
}
\`\`\`
        `
      },
      {
        id: "webhooks",
        title: "Webhooks",
        content: `
# Webhooks

APISuite supports webhooks to notify your application of events.

## Setting Up Webhooks

To set up a webhook:

1. Go to your account settings
2. Navigate to the Webhooks section
3. Click "Add Webhook"
4. Enter the URL where you want to receive webhook events
5. Select the events you want to subscribe to
6. Save the webhook configuration

## Webhook Events

APISuite can send webhooks for the following events:

- Subscription created
- Subscription canceled
- Payment succeeded
- Payment failed
- API key created
- API key revoked
- Rate limit exceeded

## Webhook Format

Webhook payloads are sent as JSON in the request body:

\`\`\`json
{
  "event": "subscription.created",
  "created_at": "2023-11-15T12:30:00Z",
  "data": {
    "subscription_id": "sub_123",
    "api_id": "api_456",
    "plan_id": "plan_789",
    "user_id": "user_101"
  }
}
\`\`\`

## Webhook Security

To verify that a webhook came from APISuite:

1. APISuite includes a signature in the \`X-APISuite-Signature\` header
2. The signature is a HMAC SHA-256 hash of the request body using your webhook secret
3. Compute the signature on your server and compare it with the header value

Example verification in Node.js:

\`\`\`javascript
const crypto = require('crypto');

function verifyWebhook(body, signature, secret) {
  const computedSignature = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(computedSignature)
  );
}
\`\`\`
        `
      }
    ]
  }
];

export default function DocumentationPage() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [activeTopic, setActiveTopic] = useState("introduction");
  const [searchTerm, setSearchTerm] = useState("");
  
  // Get the current section and topic
  const currentSection = documentationSections.find(section => section.id === activeSection);
  const currentTopic = currentSection?.content.find(topic => topic.id === activeTopic);
  
  // Filter topics based on search term
  const filteredTopics = currentSection?.content.filter(topic => 
    topic.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    topic.content.toLowerCase().includes(searchTerm.toLowerCase())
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
              <Link href="/categories" className="text-sm font-medium hover:text-brand-600 transition-colors">
                Categories
              </Link>
              <Link href="/pricing" className="text-sm font-medium hover:text-brand-600 transition-colors">
                Pricing
              </Link>
              <Link href="/docs" className="text-sm font-medium text-brand-600">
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
            <h1 className="text-3xl font-bold mb-2">Documentation</h1>
            <p className="text-muted-foreground">
              Learn how to use APISuite for discovering, testing, and integrating APIs
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full lg:w-64 shrink-0">
              <div className="sticky top-8">
                <div className="mb-6">
                  <Input
                    placeholder="Search documentation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                
                <Tabs value={activeSection} onValueChange={setActiveSection} orientation="vertical" className="w-full">
                  <TabsList className="flex flex-col h-auto space-y-1 bg-transparent">
                    {documentationSections.map((section) => (
                      <TabsTrigger
                        key={section.id}
                        value={section.id}
                        className="justify-start px-3 py-2 text-left"
                      >
                        {section.title}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
                
                {currentSection && (
                  <div className="mt-6">
                    <h3 className="font-medium mb-2">{currentSection.title}</h3>
                    <ul className="space-y-1">
                      {(searchTerm && filteredTopics ? filteredTopics : currentSection?.content || []).map((topic) => (
                        <li key={topic.id}>
                          <button
                            onClick={() => setActiveTopic(topic.id)}
                            className={`w-full text-left px-3 py-1 rounded-md text-sm ${
                              activeTopic === topic.id
                                ? 'bg-brand-100 text-brand-900 dark:bg-brand-900/20 dark:text-brand-50 font-medium'
                                : 'hover:bg-muted'
                            }`}
                          >
                            {topic.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex-grow">
              {currentTopic ? (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">{currentTopic.title}</h2>
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      {currentTopic.content.split('\n').map((line, index) => {
                        // Handle headings
                        if (line.startsWith('# ')) {
                          return <h1 key={index} className="text-2xl font-bold mt-6 mb-4">{line.substring(2)}</h1>;
                        }
                        if (line.startsWith('## ')) {
                          return <h2 key={index} className="text-xl font-bold mt-6 mb-3">{line.substring(3)}</h2>;
                        }
                        if (line.startsWith('### ')) {
                          return <h3 key={index} className="text-lg font-bold mt-5 mb-2">{line.substring(4)}</h3>;
                        }
                        
                        // Handle code blocks
                        if (line.startsWith('```')) {
                          return null; // Skip the opening and closing code block markers
                        }
                        
                        // Handle empty lines
                        if (line.trim() === '') {
                          return <br key={index} />;
                        }
                        
                        // Handle regular text
                        return <p key={index} className="mb-4">{line}</p>;
                      })}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="flex items-center justify-center h-64">
                  <p className="text-muted-foreground">Select a topic from the sidebar</p>
                </div>
              )}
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
