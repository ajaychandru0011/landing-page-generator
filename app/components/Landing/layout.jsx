"use client";

import React from "react";
import { Box, Container, Text, useColorModeValue } from "@chakra-ui/react";

/**
 * Layout wrapper for landing pages
 * Provides consistent container and spacing
 */
export default function LandingLayout({ children }) {
  const footerBg = useColorModeValue("gray.50", "gray.900");
  const footerTextColor = useColorModeValue("gray.500", "gray.400");
  const borderColor = useColorModeValue("gray.200", "gray.700");

  return (
    <Box className="landing-page-wrapper">
      {children}

      <Box
        as="footer"
        bg={footerBg}
        py={8}
        borderTopWidth={1}
        borderColor={borderColor}
        mt={16}
      >
        <Container maxW="container.xl" px={6} textAlign="center">
          <Text fontSize="sm" color={footerTextColor}>
            &copy; {new Date().getFullYear()} Landing Page Generator. All rights
            reserved.
          </Text>
        </Container>
      </Box>
    </Box>
  );
}
