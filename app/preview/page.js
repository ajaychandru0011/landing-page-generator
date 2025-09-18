"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  Button,
  useToast,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Code,
  Textarea,
  FormControl,
  FormLabel,
  Select,
  Alert,
  AlertIcon,
  Divider,
  HStack,
  IconButton,
  Tooltip,
} from "@chakra-ui/react";

// Dynamically import the LandingRenderer to avoid SSR issues
const LandingRenderer = dynamic(() => import("../components/Landing/Factory"), {
  ssr: false,
});

// Sample templates
const SAMPLE_TEMPLATES = {
  minimal: {
    slug: "minimal-page",
    title: "Minimal Landing Page",
    meta: {
      title: "Minimal Landing Page — Quick Example",
      description: "A simple example landing page",
    },
    layout: ["Hero", "Features", "CTA"],
    components: {
      Hero: {
        heading: "Simple Landing Page",
        subheading: "Just the essentials to get you started",
        cta: { text: "Learn More", href: "#features" },
      },
      Features: {
        heading: "Key Features",
        items: [
          {
            title: "Easy to Use",
            desc: "Simple and intuitive interface",
          },
          {
            title: "Customizable",
            desc: "Adapt to your specific needs",
          },
          {
            title: "Fast Setup",
            desc: "Get up and running quickly",
          },
        ],
      },
      CTA: {
        heading: "Ready to Get Started?",
        paragraph: "Join thousands of satisfied customers today",
        cta: { text: "Sign Up Now", href: "#signup" },
      },
    },
    customComponents: {
      Features: "Landing/Features",
    },
  },
};

export default function PreviewPage() {
  const toast = useToast();
  const [jsonInput, setJsonInput] = useState("");
  const [landingData, setLandingData] = useState(null);
  const [error, setError] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState("minimal");
  const [isLoading, setIsLoading] = useState(false);

  // Load sample template on initial render
  useEffect(() => {
    loadTemplate(selectedTemplate);
  }, []);

  // Function to load a template
  const loadTemplate = (templateName) => {
    const template = SAMPLE_TEMPLATES[templateName];
    if (template) {
      const formattedJson = JSON.stringify(template, null, 2);
      setJsonInput(formattedJson);
      setLandingData(template);
      setError(null);
      setSelectedTemplate(templateName);
    }
  };

  // Function to handle JSON changes
  const handleJsonChange = (e) => {
    setJsonInput(e.target.value);
    try {
      const parsed = JSON.parse(e.target.value);
      setLandingData(parsed);
      setError(null);
    } catch (err) {
      setError(`JSON Error: ${err.message}`);
    }
  };

  // Function to format JSON
  const formatJson = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, 2));
      toast({
        title: "JSON formatted",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (err) {
      setError(`Cannot format: ${err.message}`);
    }
  };

  // Function to save JSON to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(jsonInput);
    toast({
      title: "Copied to clipboard",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  // Function to load JSON from a URL
  const loadFromUrl = async () => {
    const url = prompt("Enter the URL of a JSON file to load:");
    if (!url) return;

    setIsLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch JSON");
      const data = await response.json();
      setJsonInput(JSON.stringify(data, null, 2));
      setLandingData(data);
      setError(null);
      toast({
        title: "JSON loaded successfully",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (err) {
      setError(`Failed to load JSON: ${err.message}`);
      toast({
        title: "Error loading JSON",
        description: err.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box bg="neutral.900" minH="100vh" color="white">
      <Container maxW="container.xl" py={8}>
        <Heading as="h1" mb={2} fontSize="3xl">
          Landing Page Live Preview
        </Heading>
        <Text mb={6} color="whiteAlpha.800">
          Edit the JSON on the left and see your landing page preview update in
          real-time.
        </Text>

        <Tabs
          variant="enclosed"
          colorScheme="primary"
          bg="neutral.800"
          borderRadius="md"
        >
          <TabList>
            <Tab>Editor</Tab>
            <Tab>Help</Tab>
          </TabList>

          <TabPanels>
            <TabPanel p={0}>
              <Flex
                direction={{ base: "column", lg: "row" }}
                gap={4}
                h={{ base: "auto", lg: "calc(100vh - 220px)" }}
              >
                {/* JSON Editor Panel */}
                <Box
                  w={{ base: "100%", lg: "40%" }}
                  h={{ base: "400px", lg: "100%" }}
                  bg="neutral.800"
                  p={4}
                  borderRadius="md"
                  borderWidth="1px"
                  borderColor="neutral.700"
                >
                  <Flex justify="space-between" mb={4}>
                    <FormControl w="auto" maxW="200px">
                      <Select
                        size="sm"
                        value={selectedTemplate}
                        onChange={(e) => loadTemplate(e.target.value)}
                        bg="neutral.700"
                      >
                        <option value="minimal">Minimal Template</option>
                      </Select>
                    </FormControl>

                    <HStack>
                      <Tooltip label="Format JSON">
                        <Button
                          size="sm"
                          onClick={formatJson}
                          colorScheme="primary"
                          variant="outline"
                        >
                          Format
                        </Button>
                      </Tooltip>

                      <Tooltip label="Copy JSON">
                        <Button
                          size="sm"
                          onClick={copyToClipboard}
                          colorScheme="primary"
                          variant="outline"
                        >
                          Copy
                        </Button>
                      </Tooltip>

                      <Tooltip label="Load from URL">
                        <Button
                          size="sm"
                          onClick={loadFromUrl}
                          colorScheme="primary"
                          variant="outline"
                          isLoading={isLoading}
                        >
                          Load URL
                        </Button>
                      </Tooltip>
                    </HStack>
                  </Flex>

                  {error && (
                    <Alert status="error" mb={4} borderRadius="md">
                      <AlertIcon />
                      {error}
                    </Alert>
                  )}

                  <Textarea
                    value={jsonInput}
                    onChange={handleJsonChange}
                    fontFamily="mono"
                    fontSize="sm"
                    h="calc(100% - 70px)"
                    bg="neutral.900"
                    color="whiteAlpha.900"
                    borderColor="neutral.700"
                    _hover={{ borderColor: "primary.500" }}
                    _focus={{
                      borderColor: "primary.500",
                      boxShadow: "0 0 0 1px var(--chakra-colors-primary-500)",
                    }}
                    spellCheck="false"
                    resize="none"
                  />
                </Box>

                {/* Preview Panel */}
                <Box
                  w={{ base: "100%", lg: "60%" }}
                  h={{ base: "600px", lg: "100%" }}
                  bg="white"
                  color="black"
                  borderRadius="md"
                  overflow="auto"
                  position="relative"
                >
                  {landingData ? (
                    <Box className="preview-container">
                      <LandingRenderer
                        layout={landingData.layout || []}
                        components={landingData.components || {}}
                        apis={landingData.apis || {}}
                        customComponents={landingData.customComponents || {}}
                      />
                    </Box>
                  ) : (
                    <Flex
                      justify="center"
                      align="center"
                      h="100%"
                      bg="neutral.100"
                    >
                      <Text>Enter valid JSON to see preview</Text>
                    </Flex>
                  )}
                </Box>
              </Flex>
            </TabPanel>

            <TabPanel>
              <Box bg="neutral.800" p={6} borderRadius="md">
                <Heading as="h2" size="lg" mb={4}>
                  How to Use the Live Preview Tool
                </Heading>

                <Text mb={4}>
                  This tool allows you to preview your landing page as you edit
                  the JSON configuration.
                </Text>

                <Heading as="h3" size="md" mb={2} mt={6}>
                  Quick Tips:
                </Heading>

                <Box as="ul" pl={5} mb={6}>
                  <Box as="li" mb={2}>
                    Edit the JSON in the left panel and see changes in real-time
                  </Box>
                  <Box as="li" mb={2}>
                    Use the "Format" button to properly format your JSON
                  </Box>
                  <Box as="li" mb={2}>
                    Click "Copy" to copy the JSON to clipboard when you're done
                  </Box>
                  <Box as="li" mb={2}>
                    Choose from templates using the dropdown menu
                  </Box>
                </Box>

                <Heading as="h3" size="md" mb={2} mt={6}>
                  Common Components:
                </Heading>

                <Code
                  p={4}
                  display="block"
                  whiteSpace="pre"
                  mb={6}
                  bg="neutral.900"
                  color="white"
                  borderRadius="md"
                >
                  {`// Basic structure
{
  "slug": "page-slug",
  "title": "Page Title",
  "layout": ["Hero", "Features", "CTA"],
  "components": {
    "Hero": {
      "heading": "Main Headline",
      "subheading": "Supporting text"
    }
  },
  "customComponents": {
    "Features": "Landing/Features"
  }
}`}
                </Code>

                <Text>
                  For more detailed information, refer to the{" "}
                  <Button
                    as="a"
                    href="/docs/LANDING_PAGE_GUIDE.md"
                    target="_blank"
                    variant="link"
                    colorScheme="primary"
                  >
                    Landing Page Generator Guide
                  </Button>
                </Text>
              </Box>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Container>
    </Box>
  );
}
