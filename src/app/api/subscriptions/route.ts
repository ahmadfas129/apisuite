import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { createCheckoutSession, createBillingPortalSession } from '@/lib/stripe';

// Schema for creating a checkout session
const checkoutSessionSchema = z.object({
  apiId: z.string().uuid('Invalid API ID'),
  planId: z.string().uuid('Invalid plan ID'),
});

// Schema for creating a billing portal session
const billingPortalSchema = z.object({
  returnUrl: z.string().url().optional(),
});

// GET /api/subscriptions - Get all subscriptions for the current user
export async function GET(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get the API ID from the query parameters
    const { searchParams } = new URL(req.url);
    const apiId = searchParams.get('apiId');
    const status = searchParams.get('status');
    
    // Build the query
    const query: any = {
      where: {
        userId: session.user.id,
      },
      include: {
        api: {
          select: {
            id: true,
            name: true,
            slug: true,
            logo: true,
          },
        },
        pricingPlan: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    };
    
    // Add API ID filter if provided
    if (apiId) {
      query.where.apiId = apiId;
    }
    
    // Add status filter if provided
    if (status) {
      query.where.status = status;
    }
    
    // Get the subscriptions
    const subscriptions = await prisma.apiSubscription.findMany(query);
    
    // Return the subscriptions
    return NextResponse.json(subscriptions);
  } catch (error) {
    console.error('Error getting subscriptions:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/subscriptions/checkout - Create a checkout session for a subscription
export async function POST(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Parse the request body
    const body = await req.json();
    
    // Validate the request body
    const result = checkoutSessionSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error.format() }, { status: 400 });
    }
    
    const { apiId, planId } = result.data;
    
    // Check if the API and plan exist
    const api = await prisma.api.findUnique({
      where: { id: apiId },
      include: {
        pricingPlans: {
          where: { id: planId },
        },
      },
    });
    
    if (!api) {
      return NextResponse.json({ error: 'API not found' }, { status: 404 });
    }
    
    if (api.pricingPlans.length === 0) {
      return NextResponse.json({ error: 'Pricing plan not found' }, { status: 404 });
    }
    
    // Check if the user already has an active subscription to this API
    const existingSubscription = await prisma.apiSubscription.findFirst({
      where: {
        userId: session.user.id,
        apiId,
        status: 'ACTIVE',
      },
    });
    
    if (existingSubscription) {
      return NextResponse.json(
        { error: 'You already have an active subscription to this API' },
        { status: 400 }
      );
    }
    
    // Create a checkout session
    const checkoutSession = await createCheckoutSession(
      session.user.id,
      apiId,
      planId
    );
    
    // Return the checkout session
    return NextResponse.json({
      sessionId: checkoutSession.id,
      url: checkoutSession.url,
    });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/subscriptions/portal - Create a billing portal session
export async function PATCH(req: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);
    
    // Check if the user is authenticated
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Parse the request body
    const body = await req.json();
    
    // Validate the request body
    const result = billingPortalSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error.format() }, { status: 400 });
    }
    
    // Create a billing portal session
    const portalSession = await createBillingPortalSession(session.user.id);
    
    // Return the billing portal session
    return NextResponse.json({
      sessionId: portalSession.id,
      url: portalSession.url,
    });
  } catch (error) {
    console.error('Error creating billing portal session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
