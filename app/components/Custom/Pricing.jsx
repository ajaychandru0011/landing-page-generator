"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  HStack,
  Icon,
  List,
  ListItem,
  ListIcon,
  Button,
  Badge,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  useColorModeValue,
} from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";

export default function Pricing({ heading, plans = [] }) {
  const primaryColor = useColorModeValue("primary.500", "primary.500");
  const secondaryColor = useColorModeValue("secondary.500", "secondary.500");

  return (
    <Box
      as="section"
      py={24}
      position="relative"
      overflow="hidden"
      bg="neutral.900"
    >
      {/* Background gradient effects */}
      <Box
        position="absolute"
        top="-20%"
        left="-10%"
        width="600px"
        height="600px"
        borderRadius="full"
        bg="secondary.900"
        filter="blur(120px)"
        opacity={0.1}
        zIndex={0}
      />

      <Box
        position="absolute"
        bottom="-10%"
        right="-15%"
        width="700px"
        height="700px"
        borderRadius="full"
        bg="primary.900"
        filter="blur(130px)"
        opacity={0.07}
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
          columns={{ base: 1, lg: 3 }}
          spacing={{ base: 10, lg: 0 }}
          maxW="1200px"
          mx="auto"
          alignItems="stretch"
        >
          {plans.map((plan, index) => {
            const isPopular = index === 1; // Usually the middle plan is highlighted

            return (
              <Card
                key={index}
                variant={isPopular ? "gradient" : "elevated"}
                borderWidth="1px"
                borderColor={isPopular ? "secondary.500" : "accent.400"}
                borderRadius="xl"
                bg={isPopular ? "background.card" : "background.card"}
                boxShadow={
                  isPopular
                    ? "0 8px 40px rgba(0, 0, 0, 0.3)"
                    : "0 4px 20px rgba(0, 0, 0, 0.2)"
                }
                height="100%"
                position="relative"
                transform={isPopular ? { lg: "scale(1.08)" } : "none"}
                zIndex={isPopular ? 1 : 0}
                mx={{ lg: isPopular ? -4 : 0 }}
                overflow="visible"
                transition="all 0.3s"
                _hover={{
                  transform: isPopular
                    ? { lg: "scale(1.12)" }
                    : { lg: "scale(1.04)" },
                  boxShadow: isPopular
                    ? "0 20px 60px rgba(0, 0, 0, 0.5)"
                    : "0 12px 40px rgba(0, 0, 0, 0.4)",
                }}
              >
                {isPopular && (
                  <Badge
                    position="absolute"
                    top="-6px"
                    left="50%"
                    transform="translateX(-50%)"
                    bgGradient="linear(to-r, primary.500, secondary.500)"
                    color="white"
                    rounded="full"
                    px={4}
                    py={1.5}
                    fontWeight="bold"
                    textTransform="uppercase"
                    fontSize="xs"
                    letterSpacing="wide"
                    boxShadow="0 4px 20px rgba(0, 0, 0, 0.2)"
                  >
                    Most Popular
                  </Badge>
                )}

                <CardHeader pt={8} pb={2} px={6} textAlign="center">
                  <Text
                    color="accent.400"
                    textTransform="uppercase"
                    fontWeight="bold"
                    fontSize="sm"
                    letterSpacing="wider"
                    mb={2}
                  >
                    {plan.name}
                  </Text>

                  <Text
                    fontSize={{ base: "4xl", md: "5xl" }}
                    fontWeight="bold"
                    bgGradient={
                      isPopular
                        ? "linear(to-r, primary.400, secondary.400)"
                        : "linear(to-r, white, accent.300)"
                    }
                    bgClip="text"
                    lineHeight="1"
                    mb={1}
                  >
                    {plan.price}
                  </Text>

                  <Text fontSize="sm" color="accent.400" mb={2}>
                    {plan.price === "Custom"
                      ? "Enterprise solution"
                      : "per month"}
                  </Text>

                  <Box
                    w="40px"
                    h="2px"
                    bg={isPopular ? "secondary.500" : "accent.400"}
                    mx="auto"
                    my={4}
                  />
                </CardHeader>

                <CardBody px={6} py={4}>
                  <List spacing={4} mb={6}>
                    {plan.features.map((feature, idx) => (
                      <ListItem
                        key={idx}
                        color="white"
                        display="flex"
                        alignItems="flex-start"
                      >
                        <ListIcon
                          as={CheckIcon}
                          color={isPopular ? "primary.500" : "secondary.500"}
                          mt={1}
                          mr={3}
                          boxSize={4}
                        />
                        <Text fontSize="md">{feature}</Text>
                      </ListItem>
                    ))}
                  </List>
                </CardBody>

                <CardFooter px={6} pb={8} pt={2}>
                  <Button
                    width="full"
                    variant={isPopular ? "solid" : "outline"}
                    colorScheme={isPopular ? "primary" : "accent"}
                    size="lg"
                    py={7}
                    _hover={{
                      transform: "translateY(-2px)",
                      boxShadow: isPopular
                        ? "0 8px 30px rgba(52, 168, 127, 0.4)"
                        : "0 8px 30px rgba(189, 177, 171, 0.1)",
                    }}
                    transition="all 0.3s"
                  >
                    {plan.price === "Custom" ? "Contact Us" : "Get Started"}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
