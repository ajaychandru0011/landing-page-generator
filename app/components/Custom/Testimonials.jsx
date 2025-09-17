"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  Flex,
  Card,
  CardBody,
  Avatar,
  Center,
  Stack,
  useColorModeValue,
  Icon,
} from "@chakra-ui/react";
import { QuoteIcon } from "@chakra-ui/icons";

export default function Testimonials({ heading, testimonials = [] }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");
  const accentColor = useColorModeValue("accent.400", "accent.400");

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
        top="-15%"
        right="-10%"
        width="600px"
        height="600px"
        borderRadius="full"
        bg="secondary.900"
        filter="blur(120px)"
        opacity={0.05}
        zIndex={0}
      />

      <Box
        position="absolute"
        bottom="-10%"
        left="-15%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg="primary.900"
        filter="blur(100px)"
        opacity={0.05}
        zIndex={0}
      />

      <Container maxW="container.xl" px={6} position="relative" zIndex={1}>
        <Box maxW="3xl" mx="auto" textAlign="center" mb={16}>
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
        </Box>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              variant="elevated"
              bg="background.card"
              borderWidth="1px"
              borderColor="accent.400"
              borderRadius="xl"
              overflow="hidden"
              position="relative"
              transition="all 0.3s"
              _hover={{
                transform: "translateY(-8px)",
                boxShadow: "0 15px 35px rgba(0, 0, 0, 0.35)",
                borderColor:
                  index % 3 === 0
                    ? "primary.500"
                    : index % 3 === 1
                    ? "secondary.500"
                    : "accent.400",
              }}
            >
              {/* Subtle top accent */}
              <Box
                position="absolute"
                top={0}
                left={0}
                right={0}
                height="3px"
                bgGradient={
                  index % 3 === 0
                    ? "linear(to-r, primary.400, primary.600)"
                    : index % 3 === 1
                    ? "linear(to-r, secondary.400, secondary.600)"
                    : "linear(to-r, accent.300, accent.500)"
                }
              />

              {/* Quotation mark */}
              <Box
                position="absolute"
                top={6}
                left={6}
                color={
                  index % 3 === 0
                    ? "primary.900"
                    : index % 3 === 1
                    ? "secondary.900"
                    : "accent.500"
                }
                opacity={0.2}
              >
                {/* <Icon as={QuoteIcon} boxSize={8} /> */}
              </Box>

              <CardBody p={8} pt={12}>
                <Text
                  color="white"
                  fontStyle="italic"
                  mb={8}
                  fontSize="md"
                  lineHeight="tall"
                >
                  "{testimonial.quote}"
                </Text>

                <Flex
                  align="center"
                  borderTop="1px solid"
                  borderColor="whiteAlpha.200"
                  pt={4}
                  mt={2}
                >
                  <Center
                    w="44px"
                    h="44px"
                    borderRadius="full"
                    bg={
                      index % 3 === 0
                        ? "primary.700"
                        : index % 3 === 1
                        ? "secondary.700"
                        : "neutral.700"
                    }
                    color="white"
                    fontWeight="bold"
                  >
                    {testimonial.author.charAt(0)}
                  </Center>

                  <Stack ml={4} spacing={0}>
                    <Text fontWeight="semibold" color="white">
                      {testimonial.author}
                    </Text>
                    <Text fontSize="sm" color={accentColor}>
                      {testimonial.role}, {testimonial.company}
                    </Text>
                  </Stack>
                </Flex>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
