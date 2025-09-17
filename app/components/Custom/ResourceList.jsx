"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Link,
  Icon,
  HStack,
  Card,
  CardBody,
  useColorModeValue,
  Flex,
  Badge,
} from "@chakra-ui/react";
import { ArrowForwardIcon } from "@chakra-ui/icons";

export default function ResourceList({ heading, articles = [] }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");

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
        top="-30%"
        right="-20%"
        width="600px"
        height="600px"
        borderRadius="full"
        bg="primary.900"
        filter="blur(120px)"
        opacity={0.06}
        zIndex={0}
      />

      <Box
        position="absolute"
        bottom="-5%"
        left="-10%"
        width="400px"
        height="400px"
        borderRadius="full"
        bg="secondary.900"
        filter="blur(90px)"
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

        <SimpleGrid
          columns={{ base: 1, md: 3 }}
          spacing={8}
          maxW="1200px"
          mx="auto"
        >
          {articles.map((article, index) => (
            <Card
              key={index}
              bg="background.card"
              variant="elevated"
              borderWidth="1px"
              borderColor="neutral.800"
              transition="all 0.3s"
              _hover={{
                transform: "translateY(-8px)",
                boxShadow: "0 12px 40px rgba(0, 0, 0, 0.4)",
                borderColor: "accent.400",
              }}
              position="relative"
              overflow="hidden"
              borderRadius="xl"
              h="100%"
            >
              <Box
                position="absolute"
                top="0"
                left="0"
                right="0"
                height="6px"
                bgGradient={`linear(to-r, primary.${
                  500 + index * 100
                }, secondary.${500 - index * 100})`}
              />

              <CardBody p={6}>
                <Badge
                  mb={4}
                  px={3}
                  py={1}
                  borderRadius="full"
                  bg="neutral.800"
                  color="accent.400"
                  fontSize="xs"
                  fontWeight="medium"
                >
                  Resource {index + 1}
                </Badge>

                <Heading
                  size="md"
                  lineHeight="1.4"
                  mb={6}
                  color="white"
                  fontWeight="semibold"
                >
                  {article.title}
                </Heading>

                <Link
                  href={article.link}
                  color={secondaryColor}
                  fontWeight="semibold"
                  display="flex"
                  alignItems="center"
                  mt="auto"
                  pt={4}
                  borderTopWidth="1px"
                  borderColor="neutral.800"
                  _hover={{
                    textDecoration: "none",
                    color: "secondary.400",
                  }}
                >
                  Read Article
                  <Icon
                    as={ArrowForwardIcon}
                    ml={2}
                    transition="transform 0.2s"
                    _groupHover={{ transform: "translateX(3px)" }}
                  />
                </Link>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
