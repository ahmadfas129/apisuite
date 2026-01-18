"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { StripeProvider } from "@/components/stripe-provider";
import { Logo } from "@/components/ui/logo";

function CheckoutPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planId = searchParams.get("plan");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Define pricing plans
  const PRICING_PLANS = {
    free: {
      name: "Free",
      price: 0,
      interval: "month",
      features: ["Access to free APIs", "100 requests per day", "Basic documentation", "Community support", "1 API key"]
    },
    pro: {
      name: "Professional",
      price: 29,
      interval: "month",
      features: ["Access to all APIs", "10,000 requests per day", "Advanced documentation", "Email support", "5 API keys", "Usage analytics"]
    },
    enterprise: {
      name: "Enterprise",
      price: 99,
      interval: "month",
      features: ["Access to all APIs", "Unlimited requests", "Premium documentation", "Priority support", "Unlimited API keys", "Advanced analytics", "Custom rate limits", "SLA guarantees"]
    }
  };

  // Get the selected plan
  const selectedPlan = planId && PRICING_PLANS[planId as keyof typeof PRICING_PLANS] 
    ? PRICING_PLANS[planId as keyof typeof PRICING_PLANS] 
    : null;

  useEffect(() => {
    // If no plan is selected or invalid plan, redirect to pricing page
    if (!selectedPlan) {
      router.push("/pricing");
    }
  }, [selectedPlan, router]);

  const handleCheckout = async () => {
    if (!planId) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ planId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session");
      }

      // If it's a free plan, just redirect to the success page
      if (planId === "free") {
        router.push(data.url);
        return;
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      setError(error instanceof Error ? error.message : "An unknown error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  if (!selectedPlan) {
    return null; // Will redirect in useEffect
  }

  return (
    <StripeProvider>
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
              <Link href="/docs" className="text-sm font-medium hover:text-brand-600 transition-colors">
                Documentation
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Checkout</h1>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{selectedPlan.name} Plan</CardTitle>
              <CardDescription>
                {selectedPlan.price === 0 
                  ? "Free plan with basic features" 
                  : `$${selectedPlan.price}/${selectedPlan.interval}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-sm">
                  <h3 className="font-medium mb-2">Plan includes:</h3>
                  <ul className="space-y-2">
                    {selectedPlan.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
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
                          className="mr-2 text-green-500"
                        >
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                          <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {error && (
                  <div className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 p-3 rounded-md text-sm">
                    {error}
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button 
                onClick={handleCheckout} 
                disabled={isLoading} 
                className="w-full"
              >
                {isLoading ? "Processing..." : selectedPlan.price === 0 ? "Activate Free Plan" : "Proceed to Payment"}
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/pricing">Cancel</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
      </div>
    </StripeProvider>
  );
}
export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <CheckoutPageContent />
    </Suspense>
  );
}