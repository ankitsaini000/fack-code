# Typography System Guide

## Font Families

### Primary Fonts
- **Plus Jakarta Sans** - Main body text, UI elements, and general content (friendly, modern)
- **Outfit** - Display text and brand elements (bold, attractive)
- **Space Grotesk** - Headings and modern text (geometric, clean)
- **DM Sans** - Elegant text for special content (refined, sophisticated)
- **Playfair Display** - Serif text for special occasions (elegant, decorative)
- **JetBrains Mono** - Code and monospace content (technical, clear)

## Usage Classes

### Font Family Classes
```css
.font-sans      /* Plus Jakarta Sans - Default body font */
.font-display   /* Outfit - Display text */
.font-heading   /* Space Grotesk - Headings */
.font-body      /* Plus Jakarta Sans - Body text */
.font-brand     /* Outfit - Brand elements */
.font-elegant   /* DM Sans - Elegant text */
.font-modern    /* Space Grotesk - Modern text */
.font-friendly  /* Plus Jakarta Sans - Friendly text */
.font-serif     /* Playfair Display - Serif text */
.font-mono      /* JetBrains Mono - Monospace */
```

### Display Text (Large Headlines)
```css
.text-display-2xl  /* 4.5rem, 800 weight, Outfit */
.text-display-xl   /* 3.75rem, 700 weight, Outfit */
.text-display-lg   /* 3rem, 700 weight, Outfit */
.text-display-md   /* 2.25rem, 600 weight, Outfit */
.text-display-sm   /* 1.875rem, 600 weight, Outfit */
```

### Headings
```css
.text-heading-xl   /* 1.25rem, 600 weight, Space Grotesk */
.text-heading-lg   /* 1.125rem, 600 weight, Space Grotesk */
.text-heading-md   /* 1rem, 600 weight, Space Grotesk */
.text-heading-sm   /* 0.875rem, 600 weight, Space Grotesk */
```

### Body Text
```css
.text-body-xl     /* 1.25rem, 400 weight, Plus Jakarta Sans */
.text-body-lg     /* 1.125rem, 400 weight, Plus Jakarta Sans */
.text-body-md     /* 1rem, 400 weight, Plus Jakarta Sans */
.text-body-sm     /* 0.875rem, 400 weight, Plus Jakarta Sans */
.text-body-xs     /* 0.75rem, 400 weight, Plus Jakarta Sans */
```

### Brand Text
```css
.text-brand-xl    /* 1.25rem, 700 weight, Outfit */
.text-brand-lg    /* 1.125rem, 700 weight, Outfit */
.text-brand-md    /* 1rem, 700 weight, Outfit */
.text-brand-sm    /* 0.875rem, 700 weight, Outfit */
```

### Elegant Text
```css
.text-elegant-xl  /* 1.25rem, 500 weight, DM Sans */
.text-elegant-lg  /* 1.125rem, 500 weight, DM Sans */
.text-elegant-md  /* 1rem, 500 weight, DM Sans */
```

### Modern Text
```css
.text-modern-xl   /* 1.25rem, 500 weight, Space Grotesk */
.text-modern-lg   /* 1.125rem, 500 weight, Space Grotesk */
.text-modern-md   /* 1rem, 500 weight, Space Grotesk */
```

### Friendly Text
```css
.text-friendly-xl /* 1.25rem, 500 weight, Plus Jakarta Sans */
.text-friendly-lg /* 1.125rem, 500 weight, Plus Jakarta Sans */
.text-friendly-md /* 1rem, 500 weight, Plus Jakarta Sans */
```

### Special Text
```css
.text-caption     /* 0.75rem, 500 weight, Plus Jakarta Sans - Small captions */
.text-overline    /* 0.75rem, 600 weight, Space Grotesk - Uppercase labels */
```

## Examples

### Page Title
```jsx
<h1 className="text-display-xl font-display text-gray-900">
  Welcome to Our Platform
</h1>
```

### Section Heading
```jsx
<h2 className="text-heading-lg font-heading text-gray-800">
  Featured Creators
</h2>
```

### Body Text
```jsx
<p className="text-body-md font-body text-gray-600">
  This is regular body text that's easy to read.
</p>
```

### Brand Text
```jsx
<span className="text-brand-md font-brand text-purple-600">
  Brand Name
</span>
```

### Elegant Text
```jsx
<p className="text-elegant-lg font-elegant text-gray-700">
  Sophisticated and refined content
</p>
```

### Modern Text
```jsx
<h3 className="text-modern-xl font-modern text-gray-900">
  Modern Interface
</h3>
```

### Friendly Text
```jsx
<p className="text-friendly-md font-friendly text-gray-600">
  Warm and approachable content
</p>
```

### Card Title
```jsx
<h3 className="text-heading-md font-heading text-gray-900">
  Creator Profile
</h3>
```

### Small Caption
```jsx
<p className="text-caption text-gray-500">
  Last updated 2 hours ago
</p>
```

### Button Text
```jsx
<button className="text-brand-sm font-brand">
  Get Started
</button>
```

## Responsive Typography

The system is designed to work well across all screen sizes. For mobile-specific adjustments, use the existing Tailwind responsive prefixes:

```jsx
<h1 className="text-display-lg md:text-display-xl lg:text-display-2xl">
  Responsive Heading
</h1>
```

## Best Practices

1. **Use Outfit for display text** - Bold and attractive for headlines
2. **Use Space Grotesk for headings** - Clean, geometric, modern look
3. **Use Plus Jakarta Sans for body text** - Friendly and highly readable
4. **Use DM Sans for elegant content** - Sophisticated and refined
5. **Use Playfair Display sparingly** - For special emphasis only
6. **Use JetBrains Mono for code** - Clear monospace font
7. **Maintain consistent spacing** - Use the predefined line heights
8. **Consider contrast** - Ensure good color contrast with backgrounds
9. **Mix font styles thoughtfully** - Combine different fonts for visual interest
10. **Test on different devices** - Ensure fonts render well across all screens

## Font Loading

All fonts are loaded with `display: swap` for optimal performance and user experience. The fonts will load progressively without blocking text rendering.
