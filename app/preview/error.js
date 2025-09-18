"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Center,
} from "@chakra-ui/react";

export default function Error({ error, reset }) {
  return (
    <Box bg="neutral.900" minH="100vh" color="white">
      <Container maxW="container.xl" py={16}>
        <Center flexDirection="column" h="50vh">
          <Heading as="h2" mb={4} color="red.400">
            Something went wrong
          </Heading>
          <Text mb={8} maxW="lg" textAlign="center">
            {error?.message ||
              "An error occurred while loading the preview tool."}
          </Text>
          <Button onClick={() => reset()} colorScheme="primary" size="lg">
            Try Again
          </Button>
        </Center>
      </Container>
    </Box>
  );
}
