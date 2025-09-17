# Landing Page Template Guide

This guide provides a starter template and examples to help you quickly create new landing pages.

## Quick Start Template

Copy and paste this template to create a new landing page definition file in the `landing-defs/` directory:

```json
{
  "slug": "your-page-slug",
  "title": "Your Page Title — Your Company",
  "meta": {
    "title": "SEO-Friendly Title for Your Page",
    "description": "A compelling description for search engines and social sharing (150-160 characters)"
  },
  "layout": [
    "Hero",
    "Features",
    "StatsGrid",
    "Testimonials",
    "Process",
    "Form",
    "CTA"
  ],
  "components": {
    "Hero": {
      "heading": "Your Main Headline Goes Here",
      "subheading": "A supporting statement that explains your value proposition",
      "cta": { "text": "Get Started", "href": "#contact" }
    },
    "Features": {
      "heading": "Our Services",
      "items": [
        {
          "title": "Service One",
          "desc": "Description of your first service"
        },
        {
          "title": "Service Two",
          "desc": "Description of your second service"
        },
        {
          "title": "Service Three",
          "desc": "Description of your third service"
        }
      ]
    },
    "StatsGrid": {
      "heading": "Our Results",
      "stats": [
        { "value": "95%", "label": "Customer Satisfaction" },
        { "value": "500+", "label": "Projects Completed" },
        { "value": "10+", "label": "Years of Experience" },
        { "value": "24/7", "label": "Customer Support" }
      ]
    },
    "Testimonials": {
      "heading": "What Our Clients Say",
      "testimonials": [
        {
          "quote": "Working with this team was a game-changer for our business. The results exceeded our expectations.",
          "author": "Jane Smith",
          "role": "Marketing Director",
          "company": "ABC Corp"
        },
        {
          "quote": "Professional service with outstanding results. Highly recommended for anyone looking to grow their business.",
          "author": "John Johnson",
          "role": "CEO",
          "company": "XYZ Industries"
        },
        {
          "quote": "The team's expertise and dedication made all the difference. We'll definitely be working with them again.",
          "author": "Sarah Williams",
          "role": "Operations Manager",
          "company": "Acme Co"
        }
      ]
    },
    "Process": {
      "heading": "Our Process",
      "steps": [
        {
          "title": "1. Discovery",
          "description": "We learn about your business goals and challenges"
        },
        {
          "title": "2. Strategy",
          "description": "We develop a custom plan tailored to your needs"
        },
        {
          "title": "3. Implementation",
          "description": "Our team executes the strategy with precision"
        },
        {
          "title": "4. Optimization",
          "description": "We continuously improve for maximum results"
        }
      ]
    },
    "Form": {
      "heading": "Get in Touch",
      "subheading": "Fill out the form below and we'll get back to you within 24 hours",
      "api": "leadForm"
    },
    "CTA": {
      "heading": "Ready to Transform Your Business?",
      "paragraph": "Take the first step toward achieving your goals today",
      "cta": { "text": "Schedule a Free Consultation", "href": "#contact" }
    }
  },
  "customComponents": {
    "Features": "Landing/Features",
    "StatsGrid": "Custom/StatsGrid",
    "Testimonials": "Custom/Testimonials",
    "Process": "Custom/ProcessSteps"
  },
  "apis": {
    "leadForm": { "endpoint": "/api/leads" }
  }
}
```

## Step-by-Step Guide

1. **Save as a new file**: Create a new file in the `landing-defs/` directory with a descriptive name (e.g., `digital-marketing.json`)

2. **Update basic information**:

   - Change `slug` to a URL-friendly name for your page
   - Update `title` and meta information for SEO

3. **Customize layout**:

   - Rearrange, add, or remove sections as needed
   - Ensure each section in the layout has a corresponding entry in `components`

4. **Customize content**:

   - Replace placeholder text with your actual content
   - Add or remove items in lists as needed
   - Update CTAs with meaningful action text

5. **Map custom components**:
   - Ensure each non-standard component has a mapping in the `customComponents` section

## Example Page Layouts

### Service Business Landing Page

```json
"layout": [
  "Hero",
  "Features",
  "Process",
  "Testimonials",
  "FAQ",
  "CTA",
  "Form"
]
```

### Product Showcase Landing Page

```json
"layout": [
  "Hero",
  "Features",
  "StatsGrid",
  "CaseStudies",
  "Pricing",
  "Testimonials",
  "CTA",
  "Form"
]
```

### Event Landing Page

```json
"layout": [
  "Hero",
  "StatsGrid",
  "Schedule",
  "Speakers",
  "Pricing",
  "Partners",
  "FAQ",
  "Form",
  "CTA"
]
```

## Component Variations

### Hero Variations

**Standard Hero**:

```json
"Hero": {
  "heading": "Your Headline",
  "subheading": "Your subheading",
  "cta": { "text": "Button Text", "href": "#link" }
}
```

**Hero with Background Image**:

```json
"Hero": {
  "heading": "Your Headline",
  "subheading": "Your subheading",
  "backgroundImage": "/images/your-image.jpg",
  "cta": { "text": "Button Text", "href": "#link" }
}
```

**Hero with Search**:

```json
"HeroSearch": {
  "heading": "Your Headline",
  "subheading": "Your subheading",
  "searchPlaceholder": "Search for...",
  "searchApi": "/api/search-endpoint",
  "cta": { "text": "Button Text", "href": "#link" }
}
```

### CTA Variations

**Standard CTA**:

```json
"CTA": {
  "heading": "Call to Action Headline",
  "paragraph": "Supporting text for your call to action",
  "cta": { "text": "Button Text", "href": "#link" }
}
```

**CTA with Background Color**:

```json
"CTA": {
  "heading": "Call to Action Headline",
  "paragraph": "Supporting text for your call to action",
  "cta": { "text": "Button Text", "href": "#link" },
  "bgColor": "primary"
}
```

## Tips for Writing Effective Landing Page Content

### Headlines

- Keep headlines under 10 words
- Focus on the main benefit
- Consider using numbers or asking questions
- Example: "Increase Your Website Traffic by 200% in 90 Days"

### Subheadings

- Provide more detail about the main benefit
- Address the "how" or "why"
- Example: "Our data-driven approach focuses on sustainable growth strategies that deliver long-term results"

### Feature Descriptions

- Start with the benefit, then explain the feature
- Keep descriptions concise (1-2 sentences)
- Use active voice
- Example: "Save hours of manual work with our automated reporting system"

### Testimonials

- Include specific results when possible
- Use the customer's job title and company for credibility
- Keep quotes authentic sounding
- Example: "We saw a 43% increase in conversions within the first month"

### Call to Actions

- Use action verbs
- Be specific about what happens next
- Create urgency when appropriate
- Example: "Start Your Free Trial" instead of "Submit"

---

For more detailed information, see the main [Landing Page Generator Guide](./LANDING_PAGE_GUIDE.md).
