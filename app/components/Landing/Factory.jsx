"use client";

import React from "react";
import { Box, Center, Alert, AlertIcon, AlertTitle } from "@chakra-ui/react";
import Hero from "./Hero";
import HeroSearch from "./HeroSearch";
import Features from "./Features";
import CTA from "./CTA";
import LandingForm from "./Form";
import dynamic from "next/dynamic";

// Standard components that are always available
const COMPONENT_MAP = {
  Hero,
  HeroSearch,
  Features,
  CTA,
  Form: LandingForm,
};

export default function LandingRenderer({
  layout = [],
  components = {},
  apis = {},
  customComponents = {},
}) {
  return layout.map((name, i) => {
    // Check if it's a standard component
    let Comp = COMPONENT_MAP[name];

    // If not found in standard components, check for custom components
    if (!Comp && typeof customComponents[name] === "string") {
      // Format for custom component path: "path/to/Component"
      try {
        const componentPath = customComponents[name];
        // Use dynamic import for custom components
        Comp = dynamic(() => import(`@/app/components/${componentPath}`), {
          loading: () => (
            <Center p={4} textAlign="center">
              Loading component...
            </Center>
          ),
          ssr: true,
        });
      } catch (error) {
        console.error(`Failed to load custom component: ${name}`, error);
        return (
          <Alert
            key={name + i}
            status="error"
            variant="subtle"
            borderRadius="md"
          >
            <AlertIcon />
            <AlertTitle>Error loading component: {name}</AlertTitle>
          </Alert>
        );
      }
    }

    // If component not found in either place, render a placeholder in development or null in production
    if (!Comp) {
      if (process.env.NODE_ENV === "development") {
        return (
          <Alert
            key={name + i}
            status="warning"
            variant="subtle"
            borderRadius="md"
            borderWidth="1px"
            borderColor="yellow.200"
          >
            <AlertIcon />
            <AlertTitle>Component not found: {name}</AlertTitle>
          </Alert>
        );
      }
      return null;
    }

    // Allow passing api names from JSON: e.g. components.Form.api = "leadForm"
    const compProps = { ...(components[name] || {}) };

    if (compProps.api && typeof compProps.api === "string") {
      compProps.api = apis[compProps.api] || compProps.api;
    }

    return <Comp key={name + i} {...compProps} />;
  });
}
