"use client";

import * as React from "react";
import { FormLabel, Text, forwardRef } from "@chakra-ui/react";

const Label = forwardRef(({ className, required, ...props }, ref) => {
  return (
    <FormLabel
      ref={ref}
      className={className}
      fontSize="sm"
      fontWeight="medium"
      color="text.secondary"
      mb={2}
      opacity={props.disabled ? 0.7 : 1}
      cursor={props.disabled ? "not-allowed" : "default"}
      {...props}
    >
      {props.children}
      {required && (
        <Text as="span" color="red.500" ml={1}>
          *
        </Text>
      )}
    </FormLabel>
  );
});

Label.displayName = "Label";

export { Label };
