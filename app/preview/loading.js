"use client";

import React from "react";
import { Box, Container, Spinner, Text, Center } from "@chakra-ui/react";

export default function Loading() {
  return (
    <Box bg="neutral.900" minH="100vh">
      <Container maxW="container.xl" py={16}>
        <Center flexDirection="column" h="50vh">
          <Spinner
            thickness="4px"
            speed="0.65s"
            emptyColor="gray.700"
            color="primary.500"
            size="xl"
          />
          <Text mt={6} color="white" fontSize="lg">
            Loading Preview Tool...
          </Text>
        </Center>
      </Container>
    </Box>
  );
}
