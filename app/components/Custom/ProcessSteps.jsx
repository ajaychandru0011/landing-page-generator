"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  Flex,
  useColorModeValue,
  Center,
  Card as ChakraCard,
  CardBody,
} from "@chakra-ui/react";

export default function ProcessSteps({ heading, steps = [] }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");
  const textColor = useColorModeValue("accent.400", "accent.400");

  return (
    <Box
      as="section"
      py={16}
      bg="neutral.900"
      position="relative"
      overflow="hidden"
    >
      {/* Background gradient effects */}
      <Box
        position="absolute"
        top="10%"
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

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {steps.map((step, index) => (
            <ChakraCard
              key={index}
              position="relative"
              transition="transform 0.3s"
              _hover={{ transform: "translateY(-8px)" }}
              variant="outline"
              bg="background.card"
              borderColor="accent.400"
              boxShadow="0 4px 20px rgba(0, 0, 0, 0.3)"
              role="group"
            >
              {/* Number indicator */}
              <Box
                position="absolute"
                top="-16px"
                left="-16px"
                w="48px"
                h="48px"
                borderRadius="full"
                bg={index % 2 === 0 ? "primary.500" : "secondary.500"}
                boxShadow="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
                color="white"
                fontWeight="bold"
                fontSize="lg"
                transition="transform 0.3s"
                _groupHover={{ transform: "scale(1.1)" }}
              >
                {index + 1}
              </Box>

              <CardBody pt={8} p={6}>
                <Heading
                  as="h3"
                  fontSize="xl"
                  fontWeight="bold"
                  mb={3}
                  color="white"
                  transition="color 0.3s"
                  _groupHover={{
                    color: index % 2 === 0 ? "primary.400" : "secondary.400",
                  }}
                >
                  {step.title}
                </Heading>
                <Text color={textColor}>{step.description}</Text>
              </CardBody>

              {/* Connection line except for the last item */}
              {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
                <Box
                  display={{ base: "none", lg: "block" }}
                  position="absolute"
                  top="50%"
                  right="-16px"
                  w="32px"
                  h="2px"
                  bg={index % 2 === 0 ? "primary.500" : "secondary.500"}
                  opacity={0.5}
                />
              )}

              {/* Connection line for rows */}
              {index < steps.length - 3 && (
                <Box
                  display={{ base: "none", lg: "block" }}
                  position="absolute"
                  left="50%"
                  bottom="-16px"
                  h="32px"
                  w="2px"
                  bg={index % 2 === 0 ? "primary.500" : "secondary.500"}
                  opacity={0.5}
                />
              )}
            </ChakraCard>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
