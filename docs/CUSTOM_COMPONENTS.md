# Custom Components in Landing Pages

This document explains how to create and use custom components in your landing page definitions.

## Overview

The landing page generator supports two types of components:

1. **Standard Components**: Built-in components that are always available (Hero, HeroSearch, Features, CTA, Form)
2. **Custom Components**: Your own components that can be referenced in landing page definitions

## Using Custom Components

To use custom components in your landing page definition:

1. Add the component name to your layout array
2. Add the component properties in the `components` object
3. Define the path to your component in the `customComponents` object

### Example JSON Structure

```json
{
  "slug": "example-landing",
  "title": "Example Landing Page",
  "layout": ["Hero", "CustomSection", "Form", "CTA"],
  "components": {
    "Hero": {
      "heading": "Welcome to our landing page",
      "subheading": "This is an example"
    },
    "CustomSection": {
      "heading": "This is a custom section",
      "items": [
        { "title": "Item 1", "description": "Description 1" },
        { "title": "Item 2", "description": "Description 2" }
      ]
    },
    "Form": {
      "api": "leadForm"
    },
    "CTA": {
      "heading": "Ready to get started?"
    }
  },
  "customComponents": {
    "CustomSection": "Custom/MyCustomSection"
  },
  "apis": {
    "leadForm": { "endpoint": "/api/leads" }
  }
}
```

## Creating Custom Components

1. Create your component in the `app/components/Custom` directory (or anywhere under `app/components`)
2. Export it as the default export
3. Reference it in your landing page definition

### Example Custom Component

```jsx
// app/components/Custom/MyCustomSection.jsx
import React from "react";
import { Card } from "../../components/ui/card";

export default function MyCustomSection({ heading, items = [] }) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">{heading}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, index) => (
            <Card key={index} className="p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## How It Works

In the `Factory.jsx` component:

1. First, it checks if the component exists in the standard `COMPONENT_MAP`
2. If not found, it looks for the component path in `customComponents`
3. It uses Next.js dynamic import to load the custom component
4. If the component can't be found in either place, it displays an error message in development or renders nothing in production

## Best Practices

1. Keep all custom components in the `app/components/Custom` directory for organization
2. Use consistent naming conventions for your components
3. Follow the same props structure as the built-in components
4. Always test your custom components with different screen sizes for responsiveness
5. Consider adding TypeScript types for your component props

## Error Handling

If a custom component fails to load:

- In development: An error message will be displayed in the UI
- In production: The component will be skipped
- Check the browser console for error messages
