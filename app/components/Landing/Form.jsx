"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  FormControl,
  FormLabel,
  Input,
  Button,
  Card,
  CardBody,
  Flex,
  Alert,
  AlertIcon,
  useColorModeValue,
  Stack,
  Textarea,
} from "@chakra-ui/react";

/**
 * api: { endpoint: string }
 */
export default function LandingForm({
  api = { endpoint: "/api/leads" },
  successText = "Thanks!",
  heading = "Get in Touch",
  subheading = "Fill out the form below and we'll get back to you shortly.",
}) {
  const [status, setStatus] = useState("idle");
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");
  const accentColor = useColorModeValue("accent.400", "accent.400");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    const form = Object.fromEntries(new FormData(e.target));

    try {
      const res = await fetch(api.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(Object.entries(form))),
      });

      if (!res.ok) throw new Error("Network response not ok");
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <Box
      as="section"
      py={20}
      bg="neutral.900"
      position="relative"
      overflow="hidden"
    >
      {/* Background gradient effects */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        height="1px"
        bgGradient="linear(to-r, transparent, accent.400, transparent)"
        opacity={0.3}
      />

      <Box
        position="absolute"
        bottom="0"
        left="0"
        right="0"
        height="1px"
        bgGradient="linear(to-r, transparent, accent.400, transparent)"
        opacity={0.3}
      />

      <Box
        position="absolute"
        top="-20%"
        right="-10%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg="primary.900"
        filter="blur(100px)"
        opacity={0.05}
        zIndex={0}
      />

      <Container maxW="container.xl" px={6} position="relative" zIndex={1}>
        <Box maxW="xl" mx="auto" textAlign="center" mb={12}>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="bold"
            position="relative"
            display="inline-block"
            color="white"
            letterSpacing="-0.02em"
            _after={{
              content: '""',
              position: "absolute",
              bottom: "-16px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "80px",
              height: "4px",
              bgGradient: `linear(to-r, ${primaryColor}, ${secondaryColor})`,
              borderRadius: "full",
            }}
          >
            {heading}
          </Heading>
          <Text mt={8} color={accentColor} fontSize={{ base: "md", md: "lg" }}>
            {subheading}
          </Text>
        </Box>

        <Box maxW="lg" mx="auto">
          <Card
            bg="background.card"
            variant="elevated"
            borderWidth="1px"
            borderColor="accent.400"
            borderRadius="xl"
            boxShadow="0 10px 30px rgba(0, 0, 0, 0.25)"
          >
            <CardBody p={{ base: 6, md: 8 }}>
              <form onSubmit={onSubmit}>
                <Stack spacing={6}>
                  <FormControl isRequired>
                    <FormLabel
                      htmlFor="name"
                      fontWeight="medium"
                      color="white"
                      fontSize="sm"
                    >
                      Name
                    </FormLabel>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      bg="whiteAlpha.50"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _hover={{ borderColor: primaryColor }}
                      _focus={{
                        borderColor: primaryColor,
                        boxShadow: `0 0 0 1px ${primaryColor}`,
                      }}
                      _placeholder={{ color: "whiteAlpha.500" }}
                      size="lg"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel
                      htmlFor="email"
                      fontWeight="medium"
                      color="white"
                      fontSize="sm"
                    >
                      Email
                    </FormLabel>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      bg="whiteAlpha.50"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _hover={{ borderColor: primaryColor }}
                      _focus={{
                        borderColor: primaryColor,
                        boxShadow: `0 0 0 1px ${primaryColor}`,
                      }}
                      _placeholder={{ color: "whiteAlpha.500" }}
                      size="lg"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel
                      htmlFor="phone"
                      fontWeight="medium"
                      color="white"
                      fontSize="sm"
                    >
                      Phone (optional)
                    </FormLabel>
                    <Input
                      id="phone"
                      name="phone"
                      placeholder="Your phone number"
                      bg="whiteAlpha.50"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _hover={{ borderColor: primaryColor }}
                      _focus={{
                        borderColor: primaryColor,
                        boxShadow: `0 0 0 1px ${primaryColor}`,
                      }}
                      _placeholder={{ color: "whiteAlpha.500" }}
                      size="lg"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel
                      htmlFor="message"
                      fontWeight="medium"
                      color="white"
                      fontSize="sm"
                    >
                      Message (optional)
                    </FormLabel>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="How can we help you?"
                      bg="whiteAlpha.50"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _hover={{ borderColor: primaryColor }}
                      _focus={{
                        borderColor: primaryColor,
                        boxShadow: `0 0 0 1px ${primaryColor}`,
                      }}
                      _placeholder={{ color: "whiteAlpha.500" }}
                      size="lg"
                      resize="vertical"
                      minH="100px"
                    />
                  </FormControl>

                  <Flex
                    align="center"
                    justify="space-between"
                    mt={4}
                    flexDir={{ base: "column", md: "row" }}
                    gap={{ base: 4, md: 0 }}
                  >
                    <Button
                      type="submit"
                      size="lg"
                      colorScheme="primary"
                      isLoading={status === "loading"}
                      loadingText="Sending…"
                      w={{ base: "full", md: "auto" }}
                      px={8}
                      py={6}
                      fontSize="md"
                      fontWeight="bold"
                      _hover={{
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 20px rgba(52, 168, 127, 0.4)",
                      }}
                    >
                      Request Quote
                    </Button>

                    {status === "success" && (
                      <Alert
                        status="success"
                        variant="subtle"
                        ml={{ base: 0, md: 4 }}
                        borderRadius="md"
                        bg="primary.900"
                        color="green.200"
                        borderWidth="1px"
                        borderColor="green.500"
                      >
                        <AlertIcon color="green.400" />
                        {successText}
                      </Alert>
                    )}

                    {status === "error" && (
                      <Alert
                        status="error"
                        variant="subtle"
                        ml={{ base: 0, md: 4 }}
                        borderRadius="md"
                        bg="red.900"
                        color="red.200"
                        borderWidth="1px"
                        borderColor="red.500"
                      >
                        <AlertIcon color="red.400" />
                        Submission failed
                      </Alert>
                    )}
                  </Flex>
                </Stack>
              </form>
            </CardBody>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
