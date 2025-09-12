"use client";

import * as React from "react";

const Button = React.forwardRef(
  (
    { className, variant = "default", size = "default", asChild, ...props },
    ref
  ) => {
    const Comp = asChild ? props.children?.type || "button" : "button";

    const variants = {
      default: "btn-gradient text-white shadow-sm",
      secondary: "bg-secondary hover:bg-secondary-600 text-white shadow-sm",
      outline: "border-2 border-primary text-primary hover:bg-primary/10",
      ghost: "bg-transparent text-primary hover:bg-primary/10",
      link: "text-primary underline-offset-4 hover:underline bg-transparent",
    };

    const sizes = {
      default: "h-10 px-4 py-2 text-sm",
      sm: "h-8 px-3 py-1 text-xs",
      lg: "h-12 px-6 py-3 text-base",
      icon: "h-10 w-10 p-2",
    };

    return (
      <Comp
        className={`inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${
          variants[variant]
        } ${sizes[size]} ${className || ""}`}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
