"use client";

import * as React from "react";
import { Button as ChakraButton, forwardRef } from "@chakra-ui/react";

const Button = forwardRef(
  (
    { className, variant = "default", size = "default", asChild, ...props },
    ref
  ) => {
    const Comp = asChild
      ? ChakraButton.withComponent(props.children?.type || "button")
      : ChakraButton;

    // Map our custom variants to Chakra UI variants
    const variantMapping = {
      default: { colorScheme: "primary", variant: "solid" },
      secondary: { colorScheme: "secondary", variant: "solid" },
      outline: { colorScheme: "primary", variant: "outline" },
      ghost: { colorScheme: "primary", variant: "ghost" },
      link: { colorScheme: "primary", variant: "link" },
    };

    // Map our custom sizes to Chakra UI sizes
    const sizeMapping = {
      default: "md",
      sm: "sm",
      lg: "lg",
      icon: { h: "10", w: "10", p: "2" },
    };

    const chakraVariant = variantMapping[variant]?.variant || "solid";
    const chakraColorScheme = variantMapping[variant]?.colorScheme || "primary";
    const chakraSize =
      typeof sizeMapping[size] === "string" ? sizeMapping[size] : "md";
    const additionalProps =
      typeof sizeMapping[size] === "object" ? sizeMapping[size] : {};

    return (
      <Comp
        colorScheme={chakraColorScheme}
        variant={chakraVariant}
        size={chakraSize}
        {...additionalProps}
        className={className}
        ref={ref}
        {...props}
        transition="all 0.2s"
        _hover={{ transform: "translateY(-1px)" }}
        _active={{ transform: "translateY(0)" }}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
