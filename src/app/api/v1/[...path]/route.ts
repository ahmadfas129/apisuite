import { NextRequest, NextResponse } from 'next/server';
import { validateApiKey } from '@/lib/api-keys';
import { rateLimitRequest, logApiUsage } from '@/middleware/rate-limit';
import { prisma } from '@/lib/prisma';

// Define type guard for rate limit results
interface RateLimitResult {
  success: boolean;
  headers: Headers;
}

// Type guard function for rate limit results
const isRateLimitResult = (obj: any): obj is RateLimitResult => {
  return obj && typeof obj === 'object' && 'success' in obj && 'headers' in obj;
};

/**
 * This is the main API gateway that handles all API requests
 * It validates API keys, applies rate limiting, and forwards requests to the appropriate API
 */
export async function GET(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return handleApiRequest(req, params.path, 'GET');
}

export async function POST(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return handleApiRequest(req, params.path, 'POST');
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return handleApiRequest(req, params.path, 'PUT');
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return handleApiRequest(req, params.path, 'PATCH');
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return handleApiRequest(req, params.path, 'DELETE');
}

async function handleApiRequest(
  req: NextRequest,
  pathSegments: string[],
  method: string
) {
  try {
    // Extract API key from headers or query parameters
    const apiKey = req.headers.get('x-api-key') || req.nextUrl.searchParams.get('key');
    
    // If no API key is provided, return 401 Unauthorized
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Unauthorized', message: 'API key is required' },
        { status: 401 }
      );
    }
    
    // Validate the API key
    const apiKeyRecord = await validateApiKey(apiKey);
    
    // If the API key is invalid, return 401 Unauthorized
    if (!apiKeyRecord) {
      return NextResponse.json(
        { error: 'Unauthorized', message: 'Invalid API key' },
        { status: 401 }
      );
    }
    
    // Get the API slug from the first path segment
    const apiSlug = pathSegments[0];
    
    // Get the API details
    const api = await prisma.api.findFirst({
      where: { slug: apiSlug },
      include: {
        endpoints: true,
      },
    });
    
    // If the API is not found, return 404 Not Found
    if (!api) {
      return NextResponse.json(
        { error: 'Not Found', message: 'API not found' },
        { status: 404 }
      );
    }
    
    // Check if the API key is for this API
    if (apiKeyRecord.apiId !== api.id) {
      return NextResponse.json(
        { error: 'Forbidden', message: 'API key is not valid for this API' },
        { status: 403 }
      );
    }
    
    // Get the subscription for the user
    const subscription = await prisma.apiSubscription.findFirst({
      where: {
        userId: apiKeyRecord.userId,
        apiId: api.id,
        status: 'ACTIVE',
      },
      include: {
        pricingPlan: true,
      },
    });
    
    // If there's no active subscription, return 403 Forbidden
    if (!subscription) {
      return NextResponse.json(
        { error: 'Forbidden', message: 'No active subscription for this API' },
        { status: 403 }
      );
    }
    
    // Apply rate limiting based on the subscription tier
    const tier = subscription.pricingPlan.name.toLowerCase();
    const rateLimitResult = await rateLimitRequest(req, tier);
    
    // If rate limited, return the response from the rate limiter
    if (isRateLimitResult(rateLimitResult) && !rateLimitResult.success) {
      // Create a proper NextResponse with the rate limit result data
      return NextResponse.json(
        { error: 'Rate limited', message: 'Too many requests' },
        { status: 429, headers: rateLimitResult.headers }
      );
    }
    
    // Get the remaining path segments for the endpoint
    const endpointPath = `/${pathSegments.slice(1).join('/')}`;
    
    // Find the matching endpoint
    const endpoint = api.endpoints.find((e: any) => e.path === endpointPath && e.method === method);
    
    // If the endpoint is not found, return 404 Not Found
    if (!endpoint) {
      return NextResponse.json(
        { error: 'Not Found', message: 'Endpoint not found' },
        { status: 404 }
      );
    }
    
    // In a real implementation, we would forward the request to the actual API
    // For this demo, we'll just return a mock response
    const mockResponse = {
      success: true,
      message: `Request to ${method} ${api.name}${endpointPath} processed successfully`,
      data: {
        timestamp: new Date().toISOString(),
        requestId: Math.random().toString(36).substring(2, 15),
      },
    };
    
    // Create the response with rate limit headers
    const response = NextResponse.json(mockResponse, {
      status: 200,
      headers: rateLimitResult.headers,
    });
    
    // Log the API usage asynchronously (don't await)
    logApiUsage(api.id, apiKeyRecord.userId, endpointPath, 200);
    
    return response;
  } catch (error) {
    console.error('Error handling API request:', error);
    return NextResponse.json(
      { error: 'Internal Server Error', message: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
