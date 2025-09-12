"use client";

import * as React from "react";

const Input = React.forwardRef(
  ({ className, variant = "default", type = "text", ...props }, ref) => {
    const variants = {
      default: "border-surface-3 focus:border-primary",
      filled: "bg-surface-2 border-transparent",
      flushed: "rounded-none border-0 border-b-2 border-surface-3 px-0",
    };

    return (
      <input
        type={type}
        className={`flex h-10 w-full rounded-md border bg-surface-1 px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${
          variants[variant]
        } ${className || ""}`}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
