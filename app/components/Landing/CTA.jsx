"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Link,
  useColorModeValue,
} from "@chakra-ui/react";

export default function CTA({ heading = "", paragraph = "", cta = {} }) {
  return (
    <Box
      as="section"
      py={20}
      bg="neutral.900"
      position="relative"
      overflow="hidden"
    >
      <Container
        maxW="container.xl"
        px={6}
        borderRadius="2xl"
        overflow="hidden"
        position="relative"
        bgGradient="linear(135deg, secondary.700/0.9, secondary.900/0.95)"
        boxShadow="0 20px 60px rgba(0, 0, 0, 0.5)"
        borderWidth="1px"
        borderColor="secondary.600"
      >
        {/* Decorative shape */}
        <Box position="absolute" top={0} right={0} opacity={0.1}>
          <svg
            width="400"
            height="400"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFFFFF"
              d="M41.3,-69.5C53.6,-63.5,63.5,-51.8,71,-38C78.5,-24.2,83.6,-8.1,81.8,6.8C80,21.8,71.3,35.6,60.3,45.9C49.3,56.1,36,62.8,21.9,67.2C7.8,71.5,-7.1,73.6,-20.3,69.7C-33.5,65.8,-45,56,-54,44.2C-63,32.4,-69.5,18.7,-71.1,4.1C-72.7,-10.4,-69.5,-25.7,-61.7,-37.4C-54,-49,-41.8,-56.9,-29.4,-62.6C-16.9,-68.3,-4.2,-71.8,8.8,-72.6C21.7,-73.5,29.1,-75.6,41.3,-69.5Z"
              transform="translate(100 100)"
            />
          </svg>
        </Box>

        {/* Subtle glow effect */}
        <Box
          position="absolute"
          top="30%"
          left="5%"
          width="300px"
          height="300px"
          borderRadius="full"
          bg="secondary.500"
          filter="blur(80px)"
          opacity={0.1}
          zIndex={0}
        />

        <Box
          py={16}
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={10}
          textAlign="center"
          maxW="3xl"
          mx="auto"
        >
          {heading && (
            <Heading
              as="h3"
              fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
              fontWeight="bold"
              color="white"
              letterSpacing="-0.02em"
              mb={4}
            >
              {heading}
            </Heading>
          )}

          {paragraph && (
            <Text
              mt={4}
              color="accent.400"
              fontSize={{ base: "lg", md: "xl" }}
              maxW="2xl"
              mx="auto"
              lineHeight="tall"
            >
              {paragraph}
            </Text>
          )}

          {cta?.text && (
            <Box mt={10}>
              <Button
                as={Link}
                href={cta.href || "#"}
                colorScheme="primary"
                size="lg"
                px={10}
                py={7}
                fontSize="md"
                fontWeight="bold"
                borderRadius="md"
                boxShadow="0 10px 30px rgba(52, 168, 127, 0.3)"
                _hover={{
                  boxShadow: "0 15px 35px rgba(52, 168, 127, 0.4)",
                  transform: "translateY(-2px)",
                }}
                transition="all 0.3s"
              >
                {cta.text}
              </Button>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}
