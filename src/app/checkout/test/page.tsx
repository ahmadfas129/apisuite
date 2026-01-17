"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function CheckoutTestPage() {
  const [loading, setLoading] = useState<Record<string, boolean>>({
    free: false,
    pro: false,
    enterprise: false
  });
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

      // If it's a free plan or we're in test mode, don't redirect
      if (planId !== "free" && !window.location.href.includes("test")) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setLoading({ ...loading, [planId]: false });
    }
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-brand-600">APISuite</span>
            </Link>
            <span className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 text-xs font-medium px-2.5 py-0.5 rounded">
              Test Mode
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
              <CardTitle className="text-2xl">Stripe Checkout Test</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p>
                This page allows you to test the Stripe checkout integration without actually leaving the site.
                Click on any of the buttons below to initiate a checkout session for that plan.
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
                  In a production environment, clicking on the Pro or Enterprise plan buttons would redirect you to the Stripe checkout page.
                  Since we're in test mode, we're just showing the API response instead.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
