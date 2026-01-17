"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ className, size = "md", showText = true }: LogoProps) {
  // Define size dimensions
  const sizes = {
    sm: { width: 32, height: 32, textClass: "text-lg" },
    md: { width: 40, height: 40, textClass: "text-xl" },
    lg: { width: 48, height: 48, textClass: "text-2xl" }
  };
  
  const { width, height, textClass } = sizes[size];
  
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <Image
          src="/images/api-logo.svg"
          alt="APISuite Logo"
          width={width}
          height={height}
          className="rounded-full"
          priority
        />
      </div>
      {showText && (
        <span className={cn("font-bold text-brand-600", textClass)}>
          APISuite
        </span>
      )}
    </Link>
  );
}
