"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Image,
  useColorModeValue,
  Flex,
  Text,
} from "@chakra-ui/react";

export default function Partners({ heading, logos = [] }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");

  return (
    <Box
      as="section"
      py={24}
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

          <Text mt={8} color="accent.400" maxW="2xl" mx="auto" fontSize="lg">
            We work with industry leaders to deliver exceptional results
          </Text>
        </Box>

        <Flex
          flexWrap="wrap"
          justifyContent="center"
          alignItems="center"
          maxW="1200px"
          mx="auto"
          gap={{ base: 8, md: 12 }}
          rowGap={{ base: 12, md: 16 }}
        >
          {logos.map((logo, index) => (
            <Box
              key={index}
              position="relative"
              height="80px"
              width={{ base: "45%", md: "30%", lg: "18%" }}
              opacity={0.7}
              transition="all 0.3s"
              _hover={{
                transform: "scale(1.1)",
                opacity: 1,
              }}
              filter="grayscale(1) brightness(3)"
              _hover={{
                filter: "grayscale(0) brightness(1)",
              }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                maxH="80px"
                maxW="100%"
                objectFit="contain"
                fallbackSrc="https://via.placeholder.com/200x100?text=Partner"
              />

              {/* Reflection effect */}
              <Box
                position="absolute"
                bottom="-20px"
                left="0"
                right="0"
                height="20px"
                opacity={0.2}
                transform="scaleY(-1) perspective(1px)"
                filter="blur(4px)"
              >
                <Image
                  src={logo.src}
                  alt=""
                  maxH="80px"
                  maxW="100%"
                  objectFit="contain"
                  fallbackSrc="https://via.placeholder.com/200x100?text=Partner"
                />
              </Box>
            </Box>
          ))}
        </Flex>

        {/* Subtle divider at bottom */}
        <Box
          position="absolute"
          bottom="0"
          left="0"
          right="0"
          height="1px"
          bgGradient="linear(to-r, transparent, accent.400, transparent)"
        />
      </Container>
    </Box>
  );
}
