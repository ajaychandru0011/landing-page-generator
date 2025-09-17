"use client";

import * as React from "react";
import { Input as ChakraInput, forwardRef } from "@chakra-ui/react";

const Input = forwardRef(
  ({ className, variant = "default", type = "text", ...props }, ref) => {
    // Map our variants to Chakra UI variants
    const variantMapping = {
      default: "outline",
      filled: "filled",
      flushed: "flushed",
    };

    const chakraVariant = variantMapping[variant] || "outline";

    return (
      <ChakraInput
        type={type}
        variant={chakraVariant}
        bg="surface.1"
        borderColor="surface.3"
        color="text.primary"
        _placeholder={{ color: "text.tertiary" }}
        _hover={{ borderColor: "primary.500" }}
        _focus={{
          borderColor: "primary.500",
          boxShadow: "0 0 0 1px var(--chakra-colors-primary-500)",
        }}
        ref={ref}
        className={className}
        size="md"
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
