"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { StripeProvider } from "@/components/stripe-provider";
import { STRIPE_PUBLISHABLE_KEY } from "@/lib/stripe";

export default function StripeTestPage() {
  const [loading, setLoading] = useState<Record<string, boolean>>({
    free: false,
    pro: false,
    enterprise: false
  });
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stripeKey, setStripeKey] = useState<string | null>(null);

  useEffect(() => {
    // Display the Stripe publishable key (first 10 chars + last 4 chars)
    if (STRIPE_PUBLISHABLE_KEY) {
      const maskedKey = 
        STRIPE_PUBLISHABLE_KEY.substring(0, 10) + 
        "..." + 
        STRIPE_PUBLISHABLE_KEY.substring(STRIPE_PUBLISHABLE_KEY.length - 4);
      setStripeKey(maskedKey);
    }
  }, []);

  const handleCheckout = async (planId: string) => {
    setLoading({ ...loading, [planId]: true });
    setError(null);
    setResult(null);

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

      setResult(JSON.stringify(data, null, 2));

      // If it's a free plan, don't redirect
      if (planId === "free") {
        return;
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setLoading({ ...loading, [planId]: false });
    }
  };

  return (
    <StripeProvider>
      <div className="bg-background min-h-screen">
        {/* Header */}
        <header className="border-b border-border">
          <div className="container flex items-center justify-between py-4">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl font-bold text-brand-600">APISuite</span>
              </Link>
              <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 text-xs font-medium px-2.5 py-0.5 rounded">
                Stripe Test Mode
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/pricing">Back to Pricing</Link>
              </Button>
            </div>
          </div>
        </header>

        <main className="container py-12">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Stripe Integration Test</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 p-4 rounded-md">
                  <h3 className="font-medium mb-2">Stripe Configuration:</h3>
                  <p>
                    Using Stripe Publishable Key: <code>{stripeKey || "Not found"}</code>
                  </p>
                  <p className="mt-2">
                    {stripeKey 
                      ? "✅ Stripe is properly configured with real keys" 
                      : "❌ Stripe publishable key is missing"}
                  </p>
                </div>

                <p>
                  This page tests the Stripe checkout integration with real keys. Click on any of the buttons below to initiate a checkout session.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Free Plan</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">$0/month</p>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        onClick={() => handleCheckout("free")} 
                        disabled={loading.free}
                        className="w-full"
                      >
                        {loading.free ? "Processing..." : "Test Free Plan"}
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Pro Plan</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">$29/month</p>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        onClick={() => handleCheckout("pro")} 
                        disabled={loading.pro}
                        className="w-full"
                      >
                        {loading.pro ? "Processing..." : "Test Pro Plan"}
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Enterprise Plan</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">$99/month</p>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        onClick={() => handleCheckout("enterprise")} 
                        disabled={loading.enterprise}
                        className="w-full"
                      >
                        {loading.enterprise ? "Processing..." : "Test Enterprise Plan"}
                      </Button>
                    </CardFooter>
                  </Card>
                </div>

                {result && (
                  <div className="mt-6">
                    <h3 className="font-medium mb-2">API Response:</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-auto text-xs">
                      {result}
                    </pre>
                  </div>
                )}

                {error && (
                  <div className="mt-6 bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 p-4 rounded-md">
                    <h3 className="font-medium mb-2">Error:</h3>
                    <p>{error}</p>
                  </div>
                )}

                <div className="bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 p-4 rounded-md">
                  <h3 className="font-medium mb-2">Note:</h3>
                  <p>
                    This test page will redirect you to the real Stripe checkout page when you click on the Pro or Enterprise plan buttons.
                    You can use Stripe's test card numbers to complete the checkout process:
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Card number: <code>4242 4242 4242 4242</code></li>
                    <li>Expiration: Any future date</li>
                    <li>CVC: Any 3 digits</li>
                    <li>ZIP: Any 5 digits</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </StripeProvider>
  );
}
