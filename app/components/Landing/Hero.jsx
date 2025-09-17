"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Link,
  Flex,
  Stack,
  useColorModeValue,
  Icon,
  keyframes,
  Badge,
} from "@chakra-ui/react";

/**
 * Props:
 *  heading, subheading, backgroundImage, cta { text, href }
 */
export default function Hero({ heading, subheading, cta = {} }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");
  const accentColor = useColorModeValue("accent.400", "accent.400");

  // Animation keyframes
  const float = keyframes`
    0% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
    100% { transform: translateY(0px); }
  `;

  const pulse = keyframes`
    0% { transform: scale(1); opacity: 0.8; }
    50% { transform: scale(1.05); opacity: 0.4; }
    100% { transform: scale(1); opacity: 0.8; }
  `;

  const floatAnimation = `${float} 6s ease-in-out infinite`;
  const pulseAnimation = `${pulse} 10s ease-in-out infinite`;

  return (
    <Box
      as="section"
      w="full"
      bg="neutral.900"
      position="relative"
      overflow="hidden"
      pt={{ base: 20, md: 32 }}
      pb={{ base: 24, md: 32 }}
    >
      {/* Animated background elements */}
      <Box
        position="absolute"
        top="-30%"
        right="5%"
        width="700px"
        height="700px"
        borderRadius="full"
        bg="primary.900"
        filter="blur(120px)"
        opacity={0.08}
        zIndex={0}
        animation={pulseAnimation}
      />

      <Box
        position="absolute"
        bottom="-20%"
        left="-10%"
        width="600px"
        height="600px"
        borderRadius="full"
        bg="secondary.900"
        filter="blur(130px)"
        opacity={0.07}
        zIndex={0}
      />

      {/* Abstract shapes */}
      <Box
        position="absolute"
        top="15%"
        right="15%"
        width="300px"
        height="300px"
        opacity={0.1}
        zIndex={0}
        animation={floatAnimation}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            fill={primaryColor}
            d="M40.8,-62.6C52.9,-53.5,62.9,-41.6,68.7,-27.8C74.6,-14,76.3,1.8,73.2,17.3C70.1,32.9,62.3,48.2,50.1,58.9C37.9,69.6,21.3,75.8,3.7,71.1C-13.9,66.4,-32.7,50.9,-48.5,34.9C-64.3,18.9,-77.2,2.5,-77,-13.7C-76.9,-29.8,-63.6,-45.8,-48.1,-55.1C-32.5,-64.3,-14.7,-66.8,-0.4,-66.2C13.9,-65.6,28.7,-61.8,40.8,-52.6Z"
            transform="translate(100 100)"
          />
        </svg>
      </Box>

      <Box
        position="absolute"
        bottom="15%"
        left="10%"
        width="200px"
        height="200px"
        opacity={0.1}
        zIndex={0}
        animation={floatAnimation}
        style={{ animationDelay: "2s" }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            fill={secondaryColor}
            d="M49.1,-77.7C63.6,-69.2,75.5,-56.3,82.5,-41.2C89.5,-26.2,91.6,-9.1,86.9,5.6C82.2,20.3,70.7,32.7,58.5,41.4C46.4,50.2,33.6,55.4,19.9,62.2C6.3,69.1,-8.3,77.5,-21.2,75.2C-34.1,72.8,-45.3,59.6,-55.5,46.9C-65.6,34.2,-74.7,22,-77.9,7.7C-81,-6.5,-78.2,-22.8,-70.6,-36.7C-63,-50.6,-50.6,-62,-36.8,-69.5C-22.9,-76.9,-7.7,-80.4,7,-87.4C21.6,-94.4,43.2,-101,58.8,-94.9C74.3,-88.9,84,-86.3,86.2,-77.1C88.3,-67.9,82.9,-52.1,71.7,-39C60.4,-25.9,43.5,-15.6,38.3,-3.1C33.2,9.4,39.9,24.2,37.2,34.6C34.5,45,22.5,51.2,10.2,51.7C-2.1,52.3,-14.7,47.3,-23.1,39.7C-31.5,32.1,-35.7,22,-41.2,11.7C-46.7,1.4,-53.5,-9.1,-54.4,-22.2C-55.3,-35.4,-50.3,-51.1,-40.2,-60.9C-30.2,-70.7,-15.1,-74.5,0.4,-75.1C15.9,-75.7,31.7,-73.2,42.4,-65C53.1,-56.7,58.5,-42.8,69.2,-29.2C79.8,-15.7,95.5,-2.6,97.2,9.3C98.8,21.1,86.3,31.7,74.5,40.8C62.6,49.9,51.4,57.6,38.4,61C25.4,64.5,10.8,63.8,-1.2,65.7C-13.3,67.5,-22.8,71.9,-32.8,70.6C-42.8,69.4,-53.3,62.5,-62.7,53.4C-72.1,44.2,-80.5,32.9,-81.3,20.5C-82.1,8.2,-75.4,-5.2,-66.6,-14.3C-57.8,-23.4,-46.9,-28.2,-38.4,-37.2C-29.9,-46.2,-23.7,-59.4,-13.7,-69.8C-3.7,-80.2,10.1,-87.8,24.2,-86.4C38.3,-85,52.7,-74.6,66.6,-62.9C80.5,-51.2,93.8,-38.1,96.7,-23C99.6,-7.9,92,8.2,85.2,24.2C78.5,40.3,72.6,56.2,61.6,65.5C50.6,74.8,34.6,77.4,18.7,80.3C2.8,83.2,-13.1,86.3,-27.7,83.3C-42.2,80.3,-55.5,71.1,-66.6,59.6C-77.7,48.1,-86.6,34.3,-89,19.5C-91.5,4.8,-87.5,-10.9,-81.2,-25.3C-74.9,-39.7,-66.2,-52.8,-54.3,-63.9C-42.4,-75.1,-27.3,-84.3,-10.8,-86.1C5.7,-88,23.6,-82.6,38.6,-73.5C53.6,-64.5,65.8,-51.9,75.1,-37.3C84.4,-22.6,90.9,-5.9,88.9,9C86.9,24,76.5,37.2,64.7,47.8C52.9,58.5,39.6,66.6,25.1,73.2C10.7,79.8,-5,84.9,-19.2,82.5C-33.4,80,-46.1,70,-57.2,58.5C-68.4,47,-77.9,34.1,-82.1,19.7C-86.2,5.2,-84.9,-10.7,-78.2,-23.9C-71.6,-37,-59.6,-47.4,-46.6,-56.6C-33.5,-65.8,-19.4,-73.7,-3.2,-76.6C13,-79.5,31.4,-77.2,45.9,-69.1C60.5,-61,71.1,-47.1,77.5,-31.8C83.9,-16.5,86,-0.1,82.1,13.9C78.2,28,68.3,39.9,57.3,50.3C46.3,60.8,34.2,69.9,20.3,73.6C6.4,77.3,-9.4,75.7,-24.4,71.9C-39.4,68.1,-53.7,62.1,-64.5,51.9C-75.3,41.7,-82.8,27.3,-86.9,11.7C-91.1,-3.9,-92,-20.7,-86.1,-35.3C-80.3,-49.9,-67.7,-62.2,-52.9,-72C-38.1,-81.9,-21,-89.2,-2.9,-87.7C15.3,-86.2,34.5,-75.8,48.3,-62.2C62.1,-48.6,70.3,-31.8,76.3,-13.7C82.2,4.4,85.7,24,80.7,40.2C75.7,56.5,62.1,69.4,46.6,75.8C31.1,82.3,13.8,82.3,-0.9,83.7C-15.6,85.1,-27.6,88,-39.1,84.7C-50.5,81.3,-61.3,71.8,-70.6,60.3C-80,48.9,-87.8,35.6,-90.2,21C-92.5,6.5,-89.4,-9.2,-83.3,-22.8C-77.1,-36.5,-67.9,-48,-56.1,-56.9C-44.3,-65.9,-29.9,-72.3,-14.5,-76.1C0.9,-80,17.3,-81.3,32.8,-77.7C48.3,-74,62.8,-65.5,73.6,-53.5C84.4,-41.5,91.4,-25.9,93.9,-9.6C96.4,6.7,94.3,23.7,87.2,38.2C80.1,52.7,68.1,64.7,53.8,70.7C39.5,76.7,23,76.7,7.3,77.2C-8.4,77.7,-23.4,78.6,-36.8,74.6C-50.2,70.5,-62.1,61.4,-69.7,49.6C-77.3,37.7,-80.6,23.1,-81.6,8.8C-82.6,-5.5,-81.4,-19.5,-75.6,-31.7C-69.9,-43.9,-59.6,-54.3,-47.2,-61.7C-34.9,-69.1,-20.5,-73.5,-5,-74.6C10.5,-75.8,27.1,-73.8,41.4,-67.6C55.7,-61.3,67.8,-50.7,75.8,-37.7C83.9,-24.6,87.9,-9.1,86.9,5.9C85.9,20.9,79.8,35.3,70.7,47.2C61.7,59.1,49.7,68.3,36.1,74.8C22.6,81.2,7.7,84.9,-6.2,85.6C-20.1,86.3,-33,84.1,-44.5,78.4C-56.1,72.7,-66.3,63.5,-73.4,51.9C-80.5,40.4,-84.5,26.4,-86.3,12.1C-88,2.2,-89.8,-7.7,-87,-16.8Z"
            transform="translate(100 100)"
          />
        </svg>
      </Box>

      <Container maxW="container.xl" px={6} position="relative" zIndex={1}>
        <Flex
          direction={{ base: "column", lg: "row" }}
          align="center"
          justify="space-between"
          gap={{ base: 12, lg: 8 }}
        >
          <Stack maxW={{ base: "full", lg: "3xl" }} spacing={8}>
            <Box>
              <Badge
                mb={3}
                px={3}
                py={1.5}
                colorScheme="teal"
                bg="primary.900"
                color="primary.300"
                borderRadius="full"
                fontWeight="medium"
                fontSize="sm"
              >
                Premium SaaS Solution
              </Badge>

              <Heading
                as="h1"
                fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }}
                fontWeight="bold"
                lineHeight={{ base: "1.2", md: "1.1" }}
                bgGradient={`linear(to-r, white, ${accentColor})`}
                bgClip="text"
                letterSpacing="-0.02em"
                mb={6}
              >
                {heading}
              </Heading>

              {subheading && (
                <Text
                  fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
                  color={accentColor}
                  fontWeight="medium"
                  maxW="2xl"
                  lineHeight="tall"
                >
                  {subheading}
                </Text>
              )}
            </Box>

            {cta?.text && (
              <Flex wrap="wrap" gap={4} align="center" pt={2}>
                <Button
                  as={Link}
                  href={cta.href || "#"}
                  size="lg"
                  height="60px"
                  px={8}
                  fontSize="md"
                  fontWeight="bold"
                  colorScheme="primary"
                  bgGradient={`linear(to-r, ${primaryColor}, ${secondaryColor})`}
                  _hover={{
                    bgGradient: `linear(to-r, ${primaryColor}, ${secondaryColor})`,
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 25px rgba(52, 168, 127, 0.4)",
                  }}
                  _active={{
                    transform: "translateY(0)",
                  }}
                  transition="all 0.3s"
                >
                  {cta.text}
                </Button>

                <Link
                  href="#features"
                  fontSize="md"
                  fontWeight="medium"
                  color="white"
                  display="inline-flex"
                  alignItems="center"
                  _hover={{ color: "primary.400", textDecoration: "none" }}
                >
                  Learn more
                  <Icon viewBox="0 0 24 24" ml={1} boxSize={5}>
                    <path
                      fill="currentColor"
                      d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
                    />
                  </Icon>
                </Link>
              </Flex>
            )}
          </Stack>

          {/* Decorative Element */}
          <Box
            width={{ base: "300px", md: "400px" }}
            height={{ base: "300px", md: "400px" }}
            position="relative"
            animation={floatAnimation}
            display={{ base: "none", md: "block" }}
          >
            <Box
              position="absolute"
              inset="0"
              borderRadius="full"
              bg="whiteAlpha.100"
              border="1px solid"
              borderColor="whiteAlpha.200"
              zIndex={1}
            />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%)"
              width="80%"
              height="80%"
              borderRadius="full"
              bgGradient={`linear(to-br, ${primaryColor}30, ${secondaryColor}30)`}
              filter="blur(20px)"
              zIndex={0}
            />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%) rotate(25deg)"
              width="70%"
              height="70%"
              borderRadius="full"
              border="2px solid"
              borderColor="primary.500"
              opacity={0.3}
            />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%) rotate(-15deg)"
              width="85%"
              height="85%"
              borderRadius="full"
              border="2px solid"
              borderColor="secondary.500"
              opacity={0.2}
            />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%) rotate(45deg)"
              width="55%"
              height="55%"
              borderRadius="full"
              border="2px solid"
              borderColor="accent.400"
              opacity={0.3}
            />
          </Box>
        </Flex>
      </Container>

      {/* Bottom fade effect */}
      <Box
        position="absolute"
        bottom="-1px"
        left={0}
        right={0}
        height="150px"
        bgGradient="linear(to-t, neutral.900, transparent)"
        zIndex={2}
      />
    </Box>
  );
}
