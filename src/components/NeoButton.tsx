"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "white" | "sage";
  size?: "sm" | "md" | "lg";
  shadowSize?: "sm" | "lg";
}

export const NeoButton = ({
  children,
  className,
  variant = "primary",
  size = "md",
  shadowSize = "sm",
  ...props
}: NeoButtonProps) => {
  const variants = {
    primary: "bg-text-black text-ui-white",
    secondary: "bg-charcoal text-ui-white",
    white: "bg-ui-white text-text-black",
    sage: "bg-sage text-text-black",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const shadows = {
    sm: "shadow-brutal hover:shadow-none",
    lg: "shadow-brutal-lg hover:shadow-none",
  };

  return (
    <button
      className={cn(
        "brutal-border font-satoshi font-bold brutal-button-hover active:translate-y-1 active:translate-x-1 active:shadow-none uppercase tracking-wider",
        variants[variant],
        sizes[size],
        shadows[shadowSize],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
