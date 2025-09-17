# Landing Page Generator: User Guide

## Introduction

Welcome to our Landing Page Generator system! This guide explains how to create and customize professional landing pages without any coding knowledge. Our system uses simple JSON files to define the structure and content of your landing pages, making it easy for business teams to create and update marketing pages.

## Getting Started

### What You Can Create

This system allows you to create complete landing pages with multiple sections including:

- Hero sections with eye-catching headlines
- Service descriptions
- Testimonials
- Statistics and results
- Case studies
- Process steps
- FAQ sections
- Pricing plans
- Contact forms
- Call-to-action sections
- And more!

### How It Works

1. Each landing page is defined by a JSON file in the `landing-defs/` folder
2. The JSON file contains all the content, layout, and configuration for your landing page
3. The system automatically renders a professional, responsive page based on this definition
4. No coding required - just edit the JSON file!

## Creating a New Landing Page

### Step 1: Create a New JSON File

1. Go to the `landing-defs/` folder
2. Create a new file with a descriptive name (e.g., `my-new-service.json`)
3. Use an existing file as a template (e.g., copy `keyword-opportunity.json`)

### Step 2: Edit the Basic Information

Update these required fields at the top of your JSON file:

```json
{
  "slug": "my-new-service",
  "title": "My New Service — Your Company Name",
  "meta": {
    "title": "My New Service — SEO-friendly title",
    "description": "A compelling description for search engines and social sharing"
  }
}
```

- **slug**: The URL path for your page (e.g., `/landing/my-new-service`)
- **title**: The title shown at the top of the browser
- **meta**: SEO information for your page

### Step 3: Define Your Page Layout

The `layout` array determines what sections appear on your page and in what order:

```json
"layout": [
  "Hero",
  "Services",
  "Results",
  "Testimonials",
  "Process",
  "Form",
  "CTA"
]
```

You can:

- Add or remove sections
- Rearrange the order
- Use any of our built-in or custom components

### Step 4: Configure Each Section

For each section in your layout, add a corresponding entry in the `components` object:

```json
"components": {
  "Hero": {
    "heading": "Your Main Headline Here",
    "subheading": "A compelling subheading to explain your offer",
    "backgroundImage": "/images/your-image.jpg",
    "cta": { "text": "Get Started", "href": "#contact" }
  },

  "Services": {
    "heading": "Our Services",
    "items": [
      {
        "title": "Service One",
        "desc": "Description of your first service offering"
      },
      {
        "title": "Service Two",
        "desc": "Description of your second service offering"
      }
    ]
  }
}
```

Each component has different configuration options based on its purpose.

### Step 5: Connect Custom Components (Optional)

If you're using custom components (sections beyond the standard ones), you need to tell the system where to find them:

```json
"customComponents": {
  "Services": "Landing/Features",
  "Results": "Custom/StatsGrid",
  "Testimonials": "Custom/Testimonials"
}
```

This maps your section name to the actual component file.

### Step 6: Save and View Your Page

After saving your JSON file, you can view your landing page at:
`https://your-website.com/landing/your-slug`

## Available Components

### Standard Components (No Custom Mapping Required)

These components work without any extra configuration:

1. **Hero** - A simple hero section with headline, subheading, and call-to-action
2. **HeroSearch** - Hero section with an added search box
3. **Features** - Display your service features or benefits
4. **Form** - Contact or lead capture form
5. **CTA** - Call-to-action section

### Common Custom Components

These components require a mapping in the `customComponents` section:

1. **StatsGrid** - Display statistics and results in a grid layout
2. **ProcessSteps** - Show a step-by-step process or workflow
3. **Testimonials** - Display client testimonials and reviews
4. **CaseStudies** - Showcase your success stories
5. **FAQ** - Frequently asked questions section
6. **Pricing** - Display pricing plans
7. **Partners** - Show partner or client logos
8. **ResourceList** - List related resources or articles

## Component Configuration Guide

### Hero Component

```json
"Hero": {
  "heading": "Main Headline",
  "subheading": "Supporting subheading text",
  "cta": { "text": "Button Text", "href": "#section-id" }
}
```

### HeroSearch Component

```json
"HeroSearch": {
  "heading": "Search Headline",
  "subheading": "Explain what users can search for",
  "searchPlaceholder": "Search for...",
  "searchApi": "/api/search",
  "cta": { "text": "Button Text", "href": "#section-id" }
}
```

### Features/Services Component

```json
"Services": {
  "heading": "Our Services",
  "items": [
    {
      "title": "Service Name",
      "desc": "Service description"
    }
  ]
}
```

### StatsGrid Component

```json
"Results": {
  "component": "StatsGrid",
  "heading": "Our Results",
  "stats": [
    { "value": "250+", "label": "Happy Clients" },
    { "value": "87%", "label": "Success Rate" }
  ]
}
```

### Testimonials Component

```json
"Testimonials": {
  "heading": "What Our Clients Say",
  "testimonials": [
    {
      "quote": "This service transformed our business...",
      "author": "Jane Smith",
      "role": "Marketing Director",
      "company": "Company Name"
    }
  ]
}
```

### Form Component

```json
"Form": {
  "heading": "Contact Us",
  "subheading": "Fill out the form below",
  "api": "leadForm"
}
```

### CTA Component

```json
"CTA": {
  "heading": "Ready to Get Started?",
  "paragraph": "Take the next step today.",
  "cta": { "text": "Contact Us", "href": "#contact" }
}
```

## Tips for Success

1. **Focus on Benefits**: Make sure your headings and content focus on benefits to your customers, not just features.

2. **Keep it Concise**: Short, impactful headlines and clear descriptions work best.

3. **Use Real Testimonials**: Authentic testimonials with real names and companies build trust.

4. **Logical Flow**: Arrange your sections in a logical flow that guides visitors toward your call-to-action.

5. **Clear Call-to-Action**: Every landing page should have at least one clear call-to-action.

6. **Consistent Branding**: Use language and messaging that matches your brand voice.

## Common Issues and Solutions

### My landing page isn't showing up

- Check that your JSON file has the correct format with no syntax errors
- Verify that the `slug` in your JSON matches the URL you're trying to access
- Make sure the file has a `.json` extension

### A section isn't displaying properly

- Check that the component name in your layout array matches the key in your components object
- Verify that any required fields for that component are filled in
- If it's a custom component, ensure it's properly mapped in the `customComponents` section

### Images aren't showing up

- Make sure image paths start with `/` and are relative to the `public` folder
- Check that the image files exist in the specified location
- Verify that image filenames match exactly (case-sensitive)

## Getting Help

If you encounter any issues or need assistance creating your landing pages, please contact your technical team for support.

---

Happy landing page creating!
