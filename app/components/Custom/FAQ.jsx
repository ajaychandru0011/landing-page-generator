"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  useColorModeValue,
} from "@chakra-ui/react";

export default function FAQ({ heading, items = [] }) {
  const headingColor = useColorModeValue("text.primary", "text.primary");
  const primaryColor = useColorModeValue("primary.500", "primary.300");
  const accordionBg = useColorModeValue("white", "gray.800");
  const accordionBorderColor = useColorModeValue("gray.200", "gray.600");

  return (
    <Box as="section" py={16}>
      <Container maxW="container.xl" px={6}>
        <Box maxW="3xl" mx="auto" textAlign="center" mb={12}>
          <Heading
            as="h2"
            fontSize="3xl"
            fontWeight="bold"
            position="relative"
            display="inline-block"
            color={headingColor}
            _after={{
              content: '""',
              position: "absolute",
              bottom: "-8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "33%",
              height: "4px",
              bg: primaryColor,
              borderRadius: "full",
            }}
          >
            {heading}
          </Heading>
        </Box>

        <Box maxW="3xl" mx="auto">
          <Accordion allowToggle>
            {items.map((faq, index) => (
              <AccordionItem
                key={index}
                borderWidth="1px"
                borderColor={accordionBorderColor}
                bg={accordionBg}
                mb={3}
                borderRadius="md"
              >
                <h3>
                  <AccordionButton
                    py={4}
                    px={5}
                    _hover={{ bg: "transparent" }}
                    _expanded={{ bg: "transparent", color: primaryColor }}
                  >
                    <Box flex="1" textAlign="left" fontWeight="600">
                      {faq.q}
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                </h3>
                <AccordionPanel pb={4} px={5} color="text.secondary">
                  {faq.a}
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Box>
      </Container>
    </Box>
  );
}
