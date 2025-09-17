"use client";

import * as React from "react";
import {
  Box,
  Card as ChakraCard,
  CardHeader as ChakraCardHeader,
  CardBody,
  Heading,
  forwardRef,
  useStyleConfig,
} from "@chakra-ui/react";

const Card = forwardRef(({ className, variant = "default", ...props }, ref) => {
  // Map our variants to Chakra UI styles
  const variantMapping = {
    default: { variant: "outline", bg: "surface.1" },
    elevated: { variant: "elevated", bg: "surface.1" },
    gradient: {
      variant: "outline",
      bgGradient: "linear(to-r, primary.500, primary.300)",
    },
    transparent: { variant: "unstyled", bg: "transparent" },
  };

  const chakraVariant = variantMapping[variant]?.variant || "outline";
  const bg = variantMapping[variant]?.bg;
  const bgGradient = variantMapping[variant]?.bgGradient;

  return (
    <ChakraCard
      ref={ref}
      variant={chakraVariant}
      bg={bg}
      bgGradient={bgGradient}
      borderColor="surface.3"
      color="text.primary"
      className={className}
      transition="all 0.2s"
      {...props}
    />
  );
});

Card.displayName = "Card";

const CardHeader = forwardRef(({ className, ...props }, ref) => {
  return (
    <ChakraCardHeader
      ref={ref}
      className={className}
      borderBottomWidth="1px"
      borderColor="surface.3"
      pb={4}
      {...props}
    />
  );
});

CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef(({ className, ...props }, ref) => {
  return (
    <Heading
      ref={ref}
      size="md"
      as="h3"
      fontWeight="semibold"
      letterSpacing="tight"
      color="text.primary"
      className={className}
      {...props}
    />
  );
});

CardTitle.displayName = "CardTitle";

const CardContent = forwardRef(({ className, ...props }, ref) => {
  return <CardBody ref={ref} pt={0} className={className} {...props} />;
});

CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardContent };
