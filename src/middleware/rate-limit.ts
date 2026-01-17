import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

// Check if Redis credentials are available
const hasRedisCredentials = !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

// Initialize Redis client if credentials are available
let redis: Redis | null = null;
let freeTierLimiter: Ratelimit | null = null;
let standardTierLimiter: Ratelimit | null = null;
let premiumTierLimiter: Ratelimit | null = null;
let tierLimiters: Record<string, Ratelimit | null> = {};

if (hasRedisCredentials) {
  try {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL || '',
      token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
    });

    // Create different rate limiters for different tiers
    freeTierLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(100, '1 h'), // 100 requests per hour
      analytics: true,
      prefix: 'ratelimit:free',
    });

    standardTierLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(1000, '1 h'), // 1,000 requests per hour
      analytics: true,
      prefix: 'ratelimit:standard',
    });

    premiumTierLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10000, '1 h'), // 10,000 requests per hour
      analytics: true,
      prefix: 'ratelimit:premium',
    });

    // Map of tier to rate limiter
    tierLimiters = {
      free: freeTierLimiter,
      standard: standardTierLimiter,
      premium: premiumTierLimiter,
    };
  } catch (error) {
    console.error('Failed to initialize Redis:', error);
  }
}

/**
 * Rate limit middleware for API routes
 * @param req The incoming request
 * @param tier The subscription tier (free, standard, premium)
 * @returns NextResponse with appropriate headers or error
 */
export async function rateLimitRequest(req: NextRequest, tier: string = 'free') {
  // If Redis is not available, skip rate limiting
  if (!hasRedisCredentials || !redis) {
    console.warn('Rate limiting is disabled because Redis is not configured');
    return { success: true, headers: new Headers() };
  }

  try {
    const ip = req.ip || '127.0.0.1';
    const apiKey = req.headers.get('x-api-key') || '';
    
    // Use API key as identifier if available, otherwise use IP
    const identifier = apiKey || ip;
    
    // Get the appropriate rate limiter for the tier
    const limiter = tierLimiters[tier] || freeTierLimiter;
    
    if (!limiter) {
      console.warn(`Rate limiter for tier ${tier} not found, skipping rate limiting`);
      return { success: true, headers: new Headers() };
    }
    
    // Check if the request is rate limited
    const { success, limit, remaining, reset } = await limiter.limit(identifier);
    
    // Set rate limit headers
    const headers = new Headers();
    headers.set('X-RateLimit-Limit', limit.toString());
    headers.set('X-RateLimit-Remaining', remaining.toString());
    headers.set('X-RateLimit-Reset', reset.toString());
    
    // If rate limited, return 429 Too Many Requests
    if (!success) {
      return NextResponse.json(
        { error: 'Too Many Requests', message: 'Rate limit exceeded' },
        { status: 429, headers }
      );
    }
    
    // Return headers to be added to the response
    return { success: true, headers };
  } catch (error) {
    console.error('Error in rate limiting:', error);
    return { success: true, headers: new Headers() };
  }
}

/**
 * Log API usage for analytics
 * @param apiId The ID of the API
 * @param userId The ID of the user
 * @param endpoint The endpoint that was called
 * @param statusCode The status code of the response
 */
export async function logApiUsage(
  apiId: string,
  userId: string,
  endpoint: string,
  statusCode: number
) {
  // If Redis is not available, store in database instead
  if (!hasRedisCredentials || !redis) {
    try {
      // Import here to avoid circular dependencies
      const { prisma } = await import('../lib/prisma');
      
      // Store in database
      await prisma.usageAnalytic.create({
        data: {
          apiId,
          userId,
          endpoint,
          method: 'GET', // Default method
          statusCode,
          responseTime: 0, // Default response time
        },
      });
    } catch (dbError) {
      console.error('Failed to log API usage to database:', dbError);
    }
    return;
  }
  
  try {
    // Store API usage in Redis for real-time analytics
    await redis.hincrby(`api:${apiId}:usage`, 'total', 1);
    await redis.hincrby(`api:${apiId}:usage`, `status:${statusCode}`, 1);
    await redis.hincrby(`user:${userId}:usage`, 'total', 1);
    
    // Store detailed log for later processing
    await redis.lpush('api:usage:logs', JSON.stringify({
      apiId,
      userId,
      endpoint,
      statusCode,
      timestamp: Date.now(),
    }));
  } catch (error) {
    // Log error but don't fail the request
    console.error('Failed to log API usage to Redis:', error);
    
    // Try to store in database as fallback
    try {
      const { prisma } = await import('../lib/prisma');
      
      await prisma.usageAnalytic.create({
        data: {
          apiId,
          userId,
          endpoint,
          method: 'GET', // Default method
          statusCode,
          responseTime: 0, // Default response time
        },
      });
    } catch (dbError) {
      console.error('Failed to log API usage to database (fallback):', dbError);
    }
  }
}
