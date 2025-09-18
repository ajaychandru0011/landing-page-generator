# Live Preview Tool Guide

This guide explains how to use the Live Preview tool to instantly see changes to your landing pages as you edit the JSON.

## Accessing the Live Preview Tool

1. Open your web browser
2. Navigate to: `/preview`
3. You'll see the Live Preview interface with an editor panel on the left and a preview panel on the right

## Using the Live Preview Tool

### Basic Usage

1. **Edit JSON**: Type or paste your landing page JSON into the left panel
2. **See Changes**: The preview on the right updates automatically as you type
3. **Fix Errors**: If your JSON has errors, they'll be shown above the editor

### Helpful Features

The Live Preview tool includes several helpful features:

#### Template Selection

Use the dropdown menu to select from pre-built templates:
- **Minimal Template**: A simple landing page with Hero, Features, and CTA sections

#### Formatting Tools

- **Format Button**: Automatically formats your JSON with proper indentation and spacing
- **Copy Button**: Copies the entire JSON to your clipboard so you can paste it into your file
- **Load URL Button**: Load JSON directly from a URL (not available in static export mode)

### Static Export Mode Limitations

If the site is deployed as a static export, some features will be limited:

- **Load from URL**: This feature is disabled in static export mode
- **API Functionality**: Form submissions and search features won't work in the preview
- **Dynamic Content**: Any features that require server-side processing won't be available

You'll see a warning banner at the top of the page if you're in static export mode.

### Working with the Preview

The preview panel shows exactly how your landing page will look when published. You can:

- Scroll through the entire page
- See how components are rendered
- Test responsive behavior by resizing your browser window

## Tips for Efficient Editing

1. **Start with a Template**: Use one of the provided templates as a starting point
2. **Make Small Changes**: Edit one section at a time to easily track changes
3. **Format Regularly**: Click the "Format" button to keep your JSON neat and readable
4. **Copy When Done**: Use the "Copy" button to copy your finished JSON

## Common JSON Editing Tasks

### Changing Text Content

To change a heading or text:

```json
"Hero": {
  "heading": "Your New Headline Here",
  "subheading": "Your new subheading text here"
}
```

### Adding a New Item

To add a new feature to a list:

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

### Changing Component Order

To rearrange sections on your page:

```json
"layout": [
  "Hero",
  "Testimonials",
  "Features",
  "Form",
  "CTA"
]
```

## Troubleshooting

### JSON Syntax Errors

If you see an error message, check for:
- Missing quotes around keys and string values
- Missing or extra commas
- Unmatched brackets or braces

### Component Not Displaying

If a component isn't showing in the preview:
1. Check that it's included in the `layout` array
2. Verify it has a corresponding entry in the `components` object
3. For custom components, ensure it's properly mapped in `customComponents`

### Preview Not Updating

If the preview isn't updating:
1. Check for JSON errors in the error message area
2. Make sure you've included all required fields for your components
3. Try clicking the "Format" button to validate your JSON

## Next Steps

After finalizing your landing page in the Live Preview tool:

1. Copy the JSON using the "Copy" button
2. Create or open your landing page JSON file in the `landing-defs/` folder
3. Paste the JSON and save the file
4. Your landing page is now live at `/landing/your-slug`

For more detailed information about landing page components and options, refer to the [Landing Page Generator Guide](./LANDING_PAGE_GUIDE.md).