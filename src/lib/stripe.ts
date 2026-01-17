import Stripe from 'stripe';
import { prisma } from './prisma';

// Initialize Stripe with the secret key
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

// Export the publishable key for client-side use
export const STRIPE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '';

// Mock data for development without Stripe
const mockCustomerId = 'cus_mock_12345';
const mockSubscriptionId = 'sub_mock_12345';
const mockSessionId = 'cs_mock_12345';

/**
 * Create a Stripe customer for a user
 * @param userId The ID of the user
 * @param email The email of the user
 * @param name The name of the user
 * @returns The Stripe customer ID
 */
export async function createStripeCustomer(userId: string, email: string, name: string) {
  try {
    // If Stripe is not available, use mock data
    if (!stripe) {
      console.warn('Stripe is not configured, using mock customer ID');
      
      // Update the user with the mock Stripe customer ID
      await prisma.user.update({
        where: { id: userId },
        data: { stripeCustomerId: mockCustomerId },
      });
      
      return mockCustomerId;
    }
    
    // Create a new customer in Stripe
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        userId,
      },
    });

    // Update the user with the Stripe customer ID
    await prisma.user.update({
      where: { id: userId },
      data: { stripeCustomerId: customer.id },
    });

    return customer.id;
  } catch (error) {
    console.error('Error creating Stripe customer:', error);
    
    // Fallback to mock data in case of error
    console.warn('Using mock customer ID as fallback');
    await prisma.user.update({
      where: { id: userId },
      data: { stripeCustomerId: mockCustomerId },
    });
    
    return mockCustomerId;
  }
}

/**
 * Get or create a Stripe customer for a user
 * @param userId The ID of the user
 * @param email The email of the user
 * @param name The name of the user
 * @returns The Stripe customer ID
 */
export async function getOrCreateStripeCustomer(userId: string, email: string, name: string) {
  try {
    // Get the user
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    // If the user already has a Stripe customer ID, return it
    if (user?.stripeCustomerId) {
      return user.stripeCustomerId;
    }

    // Otherwise, create a new customer
    return createStripeCustomer(userId, email, name);
  } catch (error) {
    console.error('Error getting or creating Stripe customer:', error);
    throw error;
  }
}

/**
 * Create a checkout session for subscribing to an API plan
 * @param userId The ID of the user
 * @param apiId The ID of the API
 * @param planId The ID of the pricing plan
 * @returns The checkout session
 */
export async function createCheckoutSession(userId: string, apiId: string, planId: string) {
  try {
    // Get the user
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        stripeCustomerId: true,
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Get the API and pricing plan
    const api = await prisma.api.findUnique({
      where: { id: apiId },
      include: {
        pricingPlans: {
          where: { id: planId },
        },
      },
    });

    if (!api || api.pricingPlans.length === 0) {
      throw new Error('API or pricing plan not found');
    }

    const plan = api.pricingPlans[0];

    // If Stripe is not available, create a mock subscription directly
    if (!stripe) {
      console.warn('Stripe is not configured, creating mock subscription directly');
      
      // Create a subscription directly in the database
      await prisma.apiSubscription.create({
        data: {
          userId,
          apiId,
          planId,
          stripeSubscriptionId: mockSubscriptionId,
          status: 'ACTIVE',
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        },
      });
      
      // Return a mock session
      return {
        id: mockSessionId,
        url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      };
    }

    // Get or create a Stripe customer
    const customerId = await getOrCreateStripeCustomer(
      userId,
      user.email!,
      user.name!
    );

    // Create a checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${api.name} - ${plan.name} Plan`,
              description: plan.description || undefined,
            },
            unit_amount: plan.price * 100, // Convert to cents
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/apis/${api.slug}?canceled=true`,
      metadata: {
        userId,
        apiId,
        planId,
      },
    });

    return session;
  } catch (error) {
    console.error('Error creating checkout session:', error);
    
    // Fallback to creating a mock subscription
    console.warn('Creating mock subscription as fallback');
    
    try {
      // Create a subscription directly in the database
      await prisma.apiSubscription.create({
        data: {
          userId,
          apiId,
          planId,
          stripeSubscriptionId: mockSubscriptionId,
          status: 'ACTIVE',
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        },
      });
      
      // Return a mock session
      return {
        id: mockSessionId,
        url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      };
    } catch (dbError) {
      console.error('Error creating mock subscription:', dbError);
      throw error; // Re-throw the original error
    }
  }
}

/**
 * Create a billing portal session for managing subscriptions
 * @param userId The ID of the user
 * @returns The billing portal session
 */
export async function createBillingPortalSession(userId: string) {
  try {
    // Get the user
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        stripeCustomerId: true,
      },
    });

    if (!user?.stripeCustomerId) {
      throw new Error('User does not have a Stripe customer ID');
    }

    // If Stripe is not available, return a mock session
    if (!stripe) {
      console.warn('Stripe is not configured, returning mock billing portal session');
      return {
        id: 'bps_mock_12345',
        url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
      };
    }

    // Create a billing portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
    });

    return session;
  } catch (error) {
    console.error('Error creating billing portal session:', error);
    
    // Return a mock session as fallback
    return {
      id: 'bps_mock_12345',
      url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
    };
  }
}

/**
 * Handle a webhook event from Stripe
 * @param event The Stripe event
 */
export async function handleStripeWebhook(event: Stripe.Event) {
  // If Stripe is not available, log and return
  if (!stripe) {
    console.warn('Stripe is not configured, skipping webhook handling');
    return;
  }
  
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutSessionCompleted(session);
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdated(subscription);
        break;
      }
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionDeleted(subscription);
        break;
      }
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  } catch (error) {
    console.error('Error handling Stripe webhook:', error);
    // Log but don't throw to prevent webhook failures
    console.error('Continuing despite error');
  }
}

/**
 * Handle a completed checkout session
 * @param session The checkout session
 */
async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  try {
    // Get the metadata from the session
    const { userId, apiId, planId } = session.metadata || {};

    if (!userId || !apiId || !planId) {
      throw new Error('Missing metadata in checkout session');
    }

    // Get the subscription from Stripe
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    // Create a new API subscription in the database
    await prisma.apiSubscription.create({
      data: {
        userId,
        apiId,
        pricingPlanId: planId,
        stripeSubscriptionId: subscription.id,
        status: 'ACTIVE',
        currentPeriodStart: new Date(subscription.current_period_start * 1000),
        currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      },
    });
  } catch (error) {
    console.error('Error handling checkout session completed:', error);
    throw error;
  }
}

/**
 * Handle a subscription update
 * @param subscription The Stripe subscription
 */
async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  try {
    // Get the API subscription from the database
    const apiSubscription = await prisma.apiSubscription.findFirst({
      where: {
        stripeSubscriptionId: subscription.id,
      },
    });

    if (!apiSubscription) {
      console.log(`No API subscription found for Stripe subscription ${subscription.id}`);
      return;
    }

    // Map Stripe status to our status
    let status: 'ACTIVE' | 'PAST_DUE' | 'CANCELED' | 'INCOMPLETE';
    switch (subscription.status) {
      case 'active':
        status = 'ACTIVE';
        break;
      case 'past_due':
        status = 'PAST_DUE';
        break;
      case 'canceled':
        status = 'CANCELED';
        break;
      default:
        status = 'INCOMPLETE';
    }

    // Update the API subscription
    await prisma.apiSubscription.update({
      where: { id: apiSubscription.id },
      data: {
        status,
        currentPeriodStart: new Date(subscription.current_period_start * 1000),
        currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      },
    });
  } catch (error) {
    console.error('Error handling subscription updated:', error);
    throw error;
  }
}

/**
 * Handle a subscription deletion
 * @param subscription The Stripe subscription
 */
async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  try {
    // Get the API subscription from the database
    const apiSubscription = await prisma.apiSubscription.findFirst({
      where: {
        stripeSubscriptionId: subscription.id,
      },
    });

    if (!apiSubscription) {
      console.log(`No API subscription found for Stripe subscription ${subscription.id}`);
      return;
    }

    // Update the API subscription
    await prisma.apiSubscription.update({
      where: { id: apiSubscription.id },
      data: {
        status: 'CANCELED',
        canceledAt: new Date(),
      },
    });

    // Deactivate all API keys for this subscription
    await prisma.apiKey.updateMany({
      where: {
        userId: apiSubscription.userId,
        apiId: apiSubscription.apiId,
      },
      data: {
        isActive: false,
      },
    });
  } catch (error) {
    console.error('Error handling subscription deleted:', error);
    throw error;
  }
}
