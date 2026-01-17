import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { stripe } from '@/lib/stripe';

// Define pricing plans and their types
type PlanInterval = 'month' | 'year';

interface PricingPlan {
  name: string;
  price: number;
  interval: PlanInterval;
  features: string[];
}

type PricingPlans = {
  [key: string]: PricingPlan;
};

const PRICING_PLANS: PricingPlans = {
  free: {
    name: 'Free',
    price: 0,
    interval: 'month',
    features: ['Access to free APIs', '100 requests per day', 'Basic documentation', 'Community support', '1 API key']
  },
  pro: {
    name: 'Professional',
    price: 2900, // in cents
    interval: 'month',
    features: ['Access to all APIs', '10,000 requests per day', 'Advanced documentation', 'Email support', '5 API keys', 'Usage analytics']
  },
  enterprise: {
    name: 'Enterprise',
    price: 9900, // in cents
    interval: 'month',
    features: ['Access to all APIs', 'Unlimited requests', 'Premium documentation', 'Priority support', 'Unlimited API keys', 'Advanced analytics', 'Custom rate limits', 'SLA guarantees']
  }
};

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
    const { planId } = body;
    
    // Check if the plan exists
    const plan = PRICING_PLANS[planId as keyof typeof PRICING_PLANS];
    if (!plan) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }
    
    // If it's the free plan, just return success
    if (planId === 'free') {
      return NextResponse.json({ 
        success: true,
        message: 'Free plan activated',
        url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true&plan=free`
      });
    }
    
    // Get the base URL for success and cancel redirects
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    
    // Create a checkout session with real Stripe keys
    const checkoutSession = await stripe.checkout.sessions.create({
      // Type-safe payment method types
      payment_method_types: ['card'] as const,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `APISuite - ${plan.name} Plan`,
              description: `${plan.name} subscription plan for APISuite`,
            },
            unit_amount: plan.price,
            recurring: {
              // Ensure interval is a valid Stripe interval
              interval: (plan.interval === 'month' ? 'month' : 'year'),
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout/cancel`,
      metadata: {
        userId: session.user.id,
        planId: planId,
      },
    });
    
    // Return the checkout session
    return NextResponse.json({
      success: true,
      sessionId: checkoutSession.id,
      url: checkoutSession.url,
    });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
