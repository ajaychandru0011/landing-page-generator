# Multi-Landing Site Generator

A powerful Next.js application that generates multiple landing pages from JSON definition files. Create beautiful, customizable landing pages without writing code.

## Features

- **JSON-Driven:** Create landing pages by simply defining JSON files
- **Component Library:** Pre-built components for common landing page sections
- **Dynamic Routing:** Each landing page gets its own URL based on the slug
- **Form Handling:** Built-in API for handling lead forms
- **Responsive Design:** All pages look great on any device
- **SEO Optimized:** Automatic metadata generation from JSON definitions

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the home page.

## Creating Landing Pages

Landing pages are defined by JSON files in the `landing-defs/` directory. Each JSON file represents one landing page.

### JSON Structure

```json
{
  "slug": "unique-page-slug",
  "title": "Landing Page Title",
  "meta": {
    "title": "SEO Title",
    "description": "SEO Description"
  },
  "layout": ["Hero", "Features", "Form", "CTA"],
  "components": {
    "Hero": {
      "heading": "Main Headline",
      "subheading": "Supporting text",
      "backgroundImage": "/images/my-image.jpg",
      "cta": { "text": "Button Text", "href": "/action-url" }
    },
    "Features": {
      "heading": "Features Heading",
      "items": [
        { "title": "Feature 1", "desc": "Description 1" },
        { "title": "Feature 2", "desc": "Description 2" }
      ]
    },
    "Form": {
      "api": "leadForm"
    },
    "CTA": {
      "heading": "Call to action heading",
      "paragraph": "Supporting text",
      "cta": { "text": "Button Text", "href": "/action-url" }
    }
  },
  "apis": {
    "leadForm": { "endpoint": "/api/leads" }
  }
}
```

### Available Components

1. **Hero** - Main banner with heading and CTA

   - `heading` - Main headline
   - `subheading` - Supporting text
   - `backgroundImage` - URL to background image
   - `cta` - Button configuration

2. **Features** - Grid of feature items

   - `heading` - Section heading
   - `items` - Array of feature objects with title and desc

3. **Form** - Lead capture form

   - `api` - API endpoint configuration

4. **CTA** - Call to action section
   - `heading` - CTA heading
   - `paragraph` - Supporting text
   - `cta` - Button configuration

## Extending the System

### Adding New Components

1. Create a new component in `app/components/Landing/`
2. Add it to the `COMPONENT_MAP` in `Factory.jsx`
3. Use it in your JSON layout

### Customizing Styles

All components use shadcn/ui primitives and Tailwind CSS for styling.

## Deployment

Deploy to Vercel or your preferred hosting platform for static sites.

```bash
npm run build
```

## License

MIT
