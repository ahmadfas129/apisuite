"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/ui/logo";

function CheckoutSuccessPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const planId = searchParams.get("plan");
  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] = useState<any>(null);
  
  useEffect(() => {
    // In a real app, we would verify the session with Stripe
    // and retrieve the subscription details
    
    // For now, we'll just simulate a successful subscription
    const simulateSubscriptionData = () => {
      const planNames: Record<string, string> = {
        free: "Free",
        pro: "Professional",
        enterprise: "Enterprise"
      };
      
      const planName = planId && planNames[planId] ? planNames[planId] : "Unknown";
      
      setTimeout(() => {
        setSubscription({
          plan: planName,
          status: "active",
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          sessionId: sessionId || "mock_session"
        });
        setLoading(false);
      }, 1000);
    };
    
    simulateSubscriptionData();
  }, [sessionId, planId]);
  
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
              <Link href="/docs" className="text-sm font-medium hover:text-brand-600 transition-colors">
                Documentation
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-green-600 dark:text-green-400"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <CardTitle className="text-2xl">Payment Successful!</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-center">
                    Thank you for subscribing to APISuite. Your subscription is now active.
                  </p>
                  
                  <div className="bg-muted p-4 rounded-md">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-muted-foreground">Plan:</div>
                      <div className="font-medium">{subscription.plan}</div>
                      
                      <div className="text-muted-foreground">Status:</div>
                      <div className="font-medium">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          {subscription.status}
                        </span>
                      </div>
                      
                      <div className="text-muted-foreground">Current Period Ends:</div>
                      <div className="font-medium">{subscription.currentPeriodEnd}</div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button asChild>
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <CheckoutSuccessPageContent />
    </Suspense>
  );
}
