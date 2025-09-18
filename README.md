# Landing Page Generator

A powerful tool for business teams to create and manage professional landing pages without coding.

## Documentation for Business Teams

If you're part of the business team and need to create or edit landing pages, check out these guides:

1. [**Landing Page Generator Guide**](./docs/LANDING_PAGE_GUIDE.md) - Comprehensive explanation of how to use the system
2. [**Quick Reference Guide**](./docs/QUICK_REFERENCE.md) - Short, handy reference for common tasks
3. [**Template Guide**](./docs/TEMPLATE_GUIDE.md) - Templates and examples to get you started quickly
4. [**Live Preview Guide**](./docs/LIVE_PREVIEW_GUIDE.md) - How to use the live preview tool to see changes in real-time

## Live Preview Tool

The easiest way to create and edit landing pages:

1. Go to the [Live Preview Tool](/preview) in your browser
2. Edit the JSON on the left side
3. See your changes instantly on the right side
4. Copy the final JSON to create your landing page

## Getting Started

To create a new landing page:

1. Navigate to the `landing-defs/` directory
2. Copy one of the existing JSON files (e.g., `keyword-opportunity.json`)
3. Rename it to something descriptive for your new page
4. Edit the content to match your needs
5. Save and view your page at `/landing/your-slug` (where "your-slug" is the slug you defined in the JSON)

## Available Components

This system includes a variety of pre-built components you can use in your landing pages:

- **Hero sections** - With or without search functionality
- **Feature grids** - Showcase your services or features
- **Testimonials** - Display client reviews and success stories
- **Statistics** - Highlight key metrics and results
- **Process steps** - Explain your workflow or methodology
- **Forms** - Capture leads and inquiries
- **Call-to-action sections** - Drive conversions
- And many more!

## Viewing Your Landing Pages

All landing pages can be accessed at:

- View a specific page: `/landing/your-page-slug`
- View a list of all available landing pages: `/landing`

## Need Help?

If you encounter any issues or need assistance:

1. Review the documentation in the `docs/` folder
2. Try using the Live Preview tool to troubleshoot
3. Contact the technical team for support

---

## For Developers

### Technical Overview

This landing page generator is built with:

- Next.js (App Router)
- JSON-based configuration
- Dynamic component rendering
- Chakra UI for styling
- Server and client components architecture

### Project Structure

- `app/` - Next.js application code
  - `components/` - React components used to build landing pages
  - `landing/` - Routes for landing pages
  - `preview/` - Live preview tool
  - `api/` - API endpoints for forms and search
- `landing-defs/` - JSON definitions for landing pages
- `docs/` - Documentation files
- `public/` - Static assets (images, etc.)

### Adding New Components

To create a new component type:

1. Add your component to `app/components/Custom/` or `app/components/Landing/`
2. Reference it in landing page definitions via the `customComponents` mapping
3. Update documentation as needed

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to view the site locally.

### Deployment

This is a standard Next.js project and can be deployed on Vercel, Netlify, or any other Next.js-compatible hosting platform.

```bash
# Build for production
npm run build

# Start production server
npm start
```
