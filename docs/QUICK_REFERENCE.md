# Landing Page Generator Quick Reference Guide

## Overview

This quick reference guide provides simple instructions for business teams to create and edit landing pages without technical knowledge.

## Creating a New Landing Page

1. **Copy an existing template**:

   - Go to the `landing-defs/` folder
   - Duplicate an existing JSON file (like `keyword-opportunity.json`)
   - Rename it to match your new page (e.g., `digital-marketing.json`)

2. **Edit basic information**:

   - Open the file in any text editor
   - Change the `slug` to a URL-friendly name (e.g., `digital-marketing`)
   - Update the `title` and `meta` information

3. **Customize the layout**:

   - The `layout` array controls which sections appear and in what order
   - Add, remove, or rearrange section names as needed

4. **Update the content**:

   - Edit the content in the `components` section
   - Each component has its own set of fields to customize

5. **Save and view**:
   - Save the file and view your page at `/landing/your-slug`

## Quick Component Reference

### Available Section Types

| Section Type   | Description                       | Required in `customComponents`? |
| -------------- | --------------------------------- | ------------------------------- |
| `Hero`         | Simple hero section with headline | No                              |
| `HeroSearch`   | Hero with search functionality    | No                              |
| `Features`     | Grid of features or services      | Yes                             |
| `StatsGrid`    | Statistics in a grid layout       | Yes                             |
| `Testimonials` | Client testimonials               | Yes                             |
| `Process`      | Step-by-step process              | Yes                             |
| `CaseStudies`  | Portfolio or case studies         | Yes                             |
| `FAQ`          | Frequently asked questions        | Yes                             |
| `Pricing`      | Pricing plans                     | Yes                             |
| `Partners`     | Partner/client logos              | Yes                             |
| `Form`         | Contact or lead form              | No                              |
| `CTA`          | Call to action section            | No                              |

### Common Field Types

| Field             | Description                       | Example                                        |
| ----------------- | --------------------------------- | ---------------------------------------------- |
| `heading`         | Section headline                  | `"Our Services"`                               |
| `subheading`      | Supporting text under headline    | `"How we can help you grow"`                   |
| `items`           | Array of items for a list or grid | `[{"title": "Item 1", "desc": "Description"}]` |
| `cta`             | Call to action button             | `{"text": "Get Started", "href": "#contact"}`  |
| `backgroundImage` | Path to background image          | `"/images/hero-bg.jpg"`                        |

## Common Edits

### Change a headline or text

```json
"Hero": {
  "heading": "Your New Headline Here",
  "subheading": "Your new subheading text here"
}
```

### Add a new feature

```json
"Features": {
  "heading": "Our Services",
  "items": [
    {
      "title": "Existing Service",
      "desc": "Description"
    },
    {
      "title": "New Service",
      "desc": "Description of your new service"
    }
  ]
}
```

### Update a call-to-action button

```json
"cta": {
  "text": "New Button Text",
  "href": "#new-section-id"
}
```

### Add a new testimonial

```json
"testimonials": [
  {
    "quote": "Existing testimonial text...",
    "author": "Existing Author",
    "role": "Role",
    "company": "Company"
  },
  {
    "quote": "This is my new testimonial text...",
    "author": "New Client Name",
    "role": "Client Position",
    "company": "Client Company"
  }
]
```

### Change section order

Change the order of items in the `layout` array:

```json
"layout": [
  "Hero",
  "Testimonials",
  "Features",
  "Form",
  "CTA"
]
```

## Troubleshooting Tips

### JSON Format Rules

- Always use double quotes (`"`) for keys and string values
- Add commas between items in arrays and objects, but not after the last item
- Make sure all opening brackets/braces have matching closing ones

### Common Errors

| Problem                | Solution                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------- |
| Page not found         | Check that the `slug` in the file matches the URL you're trying to visit              |
| Section not displaying | Verify the section is in your `layout` array and has a matching entry in `components` |
| JSON syntax error      | Check for missing quotes, commas, or brackets                                         |
| Images not showing     | Make sure the image path is correct and the file exists in the `public` folder        |

## Example of a Minimal Landing Page

```json
{
  "slug": "minimal-page",
  "title": "Minimal Landing Page",
  "meta": {
    "title": "Minimal Landing Page — Quick Example",
    "description": "A simple example landing page"
  },
  "layout": ["Hero", "Features", "CTA"],
  "components": {
    "Hero": {
      "heading": "Simple Landing Page",
      "subheading": "Just the essentials to get you started",
      "cta": { "text": "Learn More", "href": "#features" }
    },
    "Features": {
      "heading": "Key Features",
      "items": [
        {
          "title": "Easy to Use",
          "desc": "Simple and intuitive interface"
        },
        {
          "title": "Customizable",
          "desc": "Adapt to your specific needs"
        },
        {
          "title": "Fast Setup",
          "desc": "Get up and running quickly"
        }
      ]
    },
    "CTA": {
      "heading": "Ready to Get Started?",
      "paragraph": "Join thousands of satisfied customers today",
      "cta": { "text": "Sign Up Now", "href": "#signup" }
    }
  },
  "customComponents": {
    "Features": "Landing/Features"
  }
}
```

For more detailed information, refer to the [Landing Page Generator Guide](./LANDING_PAGE_GUIDE.md) or [Template Guide](./TEMPLATE_GUIDE.md).
