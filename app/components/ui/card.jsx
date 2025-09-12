"use client";

import * as React from "react";

const Card = React.forwardRef(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "section-card bg-surface-1",
      elevated: "section-card bg-surface-1 shadow-medium",
      gradient: "section-card gradient-bg",
      transparent: "border-0 shadow-none bg-transparent",
    };

    return (
      <div
        ref={ref}
        className={`rounded-lg border border-surface-3 text-text-primary transition-all duration-200 ${
          variants[variant]
        } ${className || ""}`}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

const CardHeader = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`flex flex-col space-y-1.5 p-6 border-b border-surface-3 ${
        className || ""
      }`}
      {...props}
    />
  );
});

CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <h3
      ref={ref}
      className={`text-xl font-semibold leading-none tracking-tight text-text-primary ${
        className || ""
      }`}
      {...props}
    />
  );
});

CardTitle.displayName = "CardTitle";

const CardContent = React.forwardRef(({ className, ...props }, ref) => {
  return <div ref={ref} className={`p-6 pt-0 ${className || ""}`} {...props} />;
});

CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardContent };
