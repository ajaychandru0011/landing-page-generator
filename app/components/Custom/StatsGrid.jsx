"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";

export default function StatsGrid({ heading, stats = [] }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");
  const textColor = useColorModeValue("accent.400", "accent.400");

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
        top="-20%"
        left="-5%"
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
        right="-5%"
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

        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 4, md: 6 }}>
          {stats.map((stat, index) => (
            <Card
              key={index}
              textAlign="center"
              p={{ base: 4, md: 6 }}
              transition="all 0.3s"
              _hover={{
                transform: "scale(1.05)",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.3)",
                borderColor: index % 2 === 0 ? "primary.500" : "secondary.500",
              }}
              variant="elevated"
              bg="background.card"
              borderWidth="1px"
              borderColor="accent.400"
              borderRadius="xl"
            >
              <CardBody>
                <Text
                  fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                  fontWeight="bold"
                  mb={3}
                  bgGradient={
                    index % 2 === 0
                      ? "linear(to-r, primary.400, secondary.400)"
                      : "linear(to-r, secondary.400, primary.400)"
                  }
                  bgClip="text"
                  letterSpacing="-0.02em"
                >
                  {stat.value}
                </Text>
                <Text
                  color={textColor}
                  fontWeight="medium"
                  fontSize={{ base: "sm", md: "md" }}
                >
                  {stat.label}
                </Text>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
