"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Image,
  Link,
  Card,
  CardBody,
  Stack,
  Flex,
  Icon,
  Badge,
  useColorModeValue,
} from "@chakra-ui/react";
import { ArrowForwardIcon } from "@chakra-ui/icons";

export default function CaseStudies({ heading, cases = [] }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");
  const accentColor = useColorModeValue("accent.400", "accent.400");

  return (
    <Box
      as="section"
      py={20}
      position="relative"
      bg="neutral.900"
      overflow="hidden"
    >
      {/* Background gradient effects */}
      <Box
        position="absolute"
        top="10%"
        left="-5%"
        width="400px"
        height="400px"
        borderRadius="full"
        bg="primary.900"
        filter="blur(80px)"
        opacity={0.15}
        zIndex={0}
      />

      <Box
        position="absolute"
        bottom="5%"
        right="-10%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg="secondary.900"
        filter="blur(100px)"
        opacity={0.1}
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

        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={10}>
          {cases.map((caseStudy, index) => (
            <Card
              key={index}
              direction={{ base: "column", md: "row" }}
              overflow="hidden"
              variant="elevated"
              bg="background.card"
              borderWidth="1px"
              borderColor="accent.400"
              borderRadius="xl"
              _hover={{
                transform: "translateY(-8px)",
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
                borderColor: "primary.500",
              }}
              transition="all 0.4s ease"
              position="relative"
            >
              <Box
                position="relative"
                width={{ base: "100%", md: "40%" }}
                minHeight={{ base: "200px", md: "auto" }}
              >
                <Image
                  objectFit="cover"
                  w="100%"
                  h="100%"
                  position={{ md: "absolute" }}
                  src={caseStudy.image || "https://via.placeholder.com/300x200"}
                  alt={caseStudy.title}
                  fallbackSrc="https://via.placeholder.com/300x200"
                />
                <Box
                  position="absolute"
                  inset="0"
                  bgGradient={{
                    base: "linear(to-t, background.card, transparent)",
                    md: "linear(to-l, background.card, transparent)",
                  }}
                />
              </Box>

              <Stack width={{ base: "100%", md: "60%" }}>
                <CardBody p={{ base: 6, md: 8 }}>
                  <Badge
                    mb={3}
                    px={3}
                    py={1}
                    borderRadius="full"
                    bg="primary.700"
                    color="white"
                    fontWeight="medium"
                    fontSize="sm"
                  >
                    Case Study {index + 1}
                  </Badge>

                  <Heading size="lg" mb={4} color="white" fontWeight="bold">
                    {caseStudy.title}
                  </Heading>

                  <Text
                    py={2}
                    color="accent.400"
                    fontSize="md"
                    lineHeight="tall"
                  >
                    {caseStudy.summary}
                  </Text>

                  <Link
                    href={caseStudy.link}
                    color={secondaryColor}
                    fontWeight="bold"
                    mt={6}
                    display="inline-flex"
                    alignItems="center"
                    _hover={{
                      textDecoration: "none",
                      color: "secondary.400",
                    }}
                    transition="all 0.2s"
                  >
                    Read Case Study
                    <Icon
                      as={ArrowForwardIcon}
                      ml={2}
                      transition="transform 0.2s"
                      _groupHover={{ transform: "translateX(3px)" }}
                    />
                  </Link>
                </CardBody>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
