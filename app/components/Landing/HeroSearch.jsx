"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Input,
  FormControl,
  FormLabel,
  Card,
  CardBody,
  Flex,
  VStack,
  Image,
  Spinner,
  useColorModeValue,
  InputGroup,
  InputRightElement,
  List,
  ListItem,
  Icon,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";

/**
 * Hero component with search bar for app search functionality
 * Props:
 *  heading, subheading, backgroundImage, searchPlaceholder, searchApi, cta { text, href }
 */
export default function HeroSearch({
  heading,
  subheading,
  backgroundImage,
  searchPlaceholder = "Search for an app...",
  searchApi = "/api/app-search",
  cta = {},
}) {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  // Create a dark background with accents if no image
  const bgStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : {
        bg: "neutral.900",
        position: "relative",
        _after: {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bgGradient:
            "radial(circle at top right, secondary.900, transparent 50%)",
          opacity: 0.4,
        },
        _before: {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bgGradient:
            "radial(circle at bottom left, primary.900, transparent 60%)",
          opacity: 0.3,
        },
      };

  // Create a dark overlay for background images
  const overlayStyle = backgroundImage
    ? {
        bgGradient: "linear(to-r, neutral.900/0.9, neutral.900/0.7)",
        backdropFilter: "blur(2px)",
      }
    : null;

  const resultsBg = useColorModeValue("background.card", "background.card");
  const resultsBorderColor = useColorModeValue(
    "whiteAlpha.200",
    "whiteAlpha.200"
  );
  const resultsHoverBg = useColorModeValue(
    "background.darker",
    "background.darker"
  );

  // Handle search submission
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setShowResults(true);

    try {
      const response = await fetch(
        `${searchApi}?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".search-container") &&
        !e.target.closest(".search-results")
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <Box as="section" w="full" position="relative" overflow="hidden">
      {/* Animated background shapes */}
      <Box
        position="absolute"
        top="-10%"
        right="-5%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg="secondary.800"
        filter="blur(100px)"
        opacity={0.15}
        zIndex={0}
      />

      <Box
        position="absolute"
        bottom="-15%"
        left="-10%"
        width="600px"
        height="600px"
        borderRadius="full"
        bg="primary.800"
        filter="blur(130px)"
        opacity={0.1}
        zIndex={0}
      />

      <Box
        position="relative"
        w="full"
        h={{ base: "600px", md: "650px" }}
        bgSize="cover"
        bgPosition="center"
        display="flex"
        alignItems="center"
        overflow="hidden"
        {...bgStyle}
      >
        {backgroundImage && (
          <Box position="absolute" inset={0} opacity={0.8} {...overlayStyle} />
        )}

        <Container maxW="container.xl" px={6} position="relative" zIndex={10}>
          <Card
            variant="gradient"
            maxW="3xl"
            mx="auto"
            borderWidth="1px"
            borderColor="accent.400"
            backdropFilter="blur(16px)"
            boxShadow="0 20px 60px rgba(0, 0, 0, 0.5)"
            overflow="hidden"
            position="relative"
            _before={{
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "3px",
              bgGradient:
                "linear(to-r, primary.500, secondary.500, accent.400)",
            }}
          >
            <CardBody p={{ base: 6, md: 10 }}>
              <Heading
                as="h1"
                fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
                fontWeight="bold"
                lineHeight="1.1"
                mb={6}
                bgGradient="linear(to-r, white, accent.200)"
                bgClip="text"
                letterSpacing="-0.02em"
              >
                {heading}
              </Heading>

              {subheading && (
                <Text
                  fontSize={{ base: "lg", md: "xl" }}
                  opacity={0.8}
                  mb={8}
                  color="accent.400"
                  maxW="2xl"
                >
                  {subheading}
                </Text>
              )}

              {/* Search Form */}
              <Box mt={8} position="relative" className="search-container">
                <form onSubmit={handleSearch}>
                  <Flex gap={2} flexDir={{ base: "column", sm: "row" }}>
                    <Box flex={1}>
                      <FormControl>
                        <FormLabel htmlFor="app-search" srOnly>
                          Search for apps
                        </FormLabel>
                        <InputGroup size="lg">
                          <Input
                            id="app-search"
                            type="text"
                            placeholder={searchPlaceholder}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            w="full"
                            bg="whiteAlpha.100"
                            border="1px solid"
                            borderColor="accent.400"
                            color="white"
                            _hover={{ borderColor: "primary.500" }}
                            _focus={{
                              borderColor: "primary.500",
                              boxShadow:
                                "0 0 0 1px var(--chakra-colors-primary-500)",
                            }}
                            _placeholder={{ color: "accent.400" }}
                            fontSize="md"
                            pl={4}
                            h="56px"
                          />
                          <InputRightElement
                            h="56px"
                            w="56px"
                            pointerEvents="none"
                          >
                            <Icon
                              as={SearchIcon}
                              color="accent.400"
                              boxSize="20px"
                            />
                          </InputRightElement>
                        </InputGroup>
                      </FormControl>
                    </Box>
                    <Button
                      type="submit"
                      isLoading={isSearching}
                      loadingText="Searching..."
                      colorScheme="secondary"
                      size="lg"
                      px={8}
                      height="56px"
                      fontSize="md"
                    >
                      Search
                    </Button>
                  </Flex>
                </form>

                {/* Search Results Dropdown */}
                {showResults && (
                  <Box
                    position="absolute"
                    left={0}
                    right={0}
                    top="100%"
                    mt={2}
                    bg={resultsBg}
                    borderWidth={1}
                    borderColor={resultsBorderColor}
                    borderRadius="md"
                    boxShadow="0 4px 20px rgba(0, 0, 0, 0.4)"
                    maxH="240px"
                    overflowY="auto"
                    zIndex={20}
                    className="search-results"
                    backdropFilter="blur(16px)"
                  >
                    {isSearching ? (
                      <Flex justify="center" align="center" p={4}>
                        <Spinner size="sm" mr={2} color="primary.300" />
                        <Text color="whiteAlpha.700">Searching...</Text>
                      </Flex>
                    ) : searchResults.length > 0 ? (
                      <List spacing={0}>
                        {searchResults.map((app, index) => (
                          <ListItem
                            key={app.id || index}
                            p={3}
                            borderBottomWidth={
                              index < searchResults.length - 1 ? 1 : 0
                            }
                            borderColor={resultsBorderColor}
                            _hover={{ bg: resultsHoverBg }}
                            cursor="pointer"
                            onClick={() => window.open(app.url, "_blank")}
                            transition="all 0.2s"
                          >
                            <Flex align="center" gap={3}>
                              {app.icon && (
                                <Image
                                  src={app.icon}
                                  alt={app.name}
                                  boxSize="40px"
                                  borderRadius="lg"
                                  objectFit="cover"
                                />
                              )}
                              <Box>
                                <Text fontWeight="medium" color="white">
                                  {app.name}
                                </Text>
                                <Text
                                  fontSize="sm"
                                  color="accent.400"
                                  noOfLines={1}
                                >
                                  {app.developer}
                                </Text>
                              </Box>
                            </Flex>
                          </ListItem>
                        ))}
                      </List>
                    ) : (
                      <Box p={4} textAlign="center" color="accent.400">
                        {query.trim() ? "No results found" : "Type to search"}
                      </Box>
                    )}
                  </Box>
                )}
              </Box>

              {cta?.text && (
                <Box mt={10}>
                  <Button
                    as="a"
                    href={cta.href || "#"}
                    size="lg"
                    colorScheme="primary"
                    height="56px"
                    px={10}
                    fontSize="md"
                    fontWeight="bold"
                    boxShadow="0 4px 20px rgba(52, 168, 127, 0.3)"
                    _hover={{
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 30px rgba(52, 168, 127, 0.5)",
                    }}
                    _active={{
                      transform: "translateY(0)",
                    }}
                  >
                    {cta.text}
                  </Button>
                </Box>
              )}
            </CardBody>
          </Card>
        </Container>

        {/* Glowing gradient from bottom */}
        <Box
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          h="150px"
          bgGradient="linear(to-t, neutral.900, transparent)"
          zIndex={5}
        />
      </Box>
    </Box>
  );
}
