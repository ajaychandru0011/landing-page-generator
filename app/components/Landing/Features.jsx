"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Card,
  CardHeader,
  CardBody,
  useColorModeValue,
  Text,
  Icon,
  Flex,
} from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";

export default function Features({ items = [], heading = "Features" }) {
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
      {/* Background elements */}
      <Box
        position="absolute"
        top="5%"
        left="-10%"
        width="400px"
        height="400px"
        borderRadius="full"
        bg="secondary.900"
        filter="blur(100px)"
        opacity={0.05}
        zIndex={0}
      />

      <Box
        position="absolute"
        bottom="-5%"
        right="-5%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg="primary.900"
        filter="blur(120px)"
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

        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={8}>
          {items.map((item, idx) => (
            <Card
              key={idx}
              variant="elevated"
              role="group"
              transition="all 0.3s"
              _hover={{
                transform: "translateY(-5px)",
                boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
                borderColor:
                  idx % 3 === 0
                    ? "primary.500"
                    : idx % 3 === 1
                    ? "secondary.500"
                    : "accent.400",
              }}
              bg="background.card"
              borderWidth="1px"
              borderColor="whiteAlpha.200"
              borderRadius="xl"
              overflow="hidden"
              position="relative"
            >
              {/* Subtle top accent */}
              <Box
                position="absolute"
                top={0}
                left={0}
                right={0}
                height="3px"
                bgGradient={
                  idx % 3 === 0
                    ? "linear(to-r, primary.400, primary.600)"
                    : idx % 3 === 1
                    ? "linear(to-r, secondary.400, secondary.600)"
                    : "linear(to-r, accent.300, accent.500)"
                }
              />

              <CardHeader pb={2}>
                <Heading
                  as="h3"
                  size="md"
                  color="white"
                  transition="color 0.3s"
                  _groupHover={{
                    color:
                      idx % 3 === 0
                        ? "primary.400"
                        : idx % 3 === 1
                        ? "secondary.400"
                        : "accent.300",
                  }}
                >
                  {item.title}
                </Heading>
              </CardHeader>

              <CardBody pt={0}>
                <Text color={accentColor}>{item.desc}</Text>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
