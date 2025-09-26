# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Local Development Server
```bash
# Using Python 3 (most common)
python -m http.server 8000

# Using Node.js http-server (if available)
npx http-server

# Using PHP built-in server
php -S localhost:8000
```

### File Watching and Auto-Reload
Since this is a static website, use browser developer tools to disable cache during development:
- Chrome/Edge: F12 → Network tab → "Disable cache" checkbox
- Firefox: F12 → Settings (gear icon) → "Disable HTTP Cache"

### Testing and Validation
```bash
# Check HTML validity (if w3c validator is installed)
curl -H "Content-Type: text/html; charset=utf-8" --data-binary @index.html https://validator.w3.org/nu/?out=text

# Check for broken links (if linkchecker is available)
linkchecker http://localhost:8000

# Basic file structure validation
find . -name "*.html" -exec echo "Checking: {}" \; -exec grep -l "<!DOCTYPE" {} \;
```

### Asset Optimization
```bash
# Optimize images (if imageoptim-cli is installed)
imageoptim images/

# Minify CSS (if csso is installed)
csso css/style.css --output css/style.min.css

# Minify JavaScript (if uglify-js is installed)  
uglifyjs js/script.js --output js/script.min.js
```

## Code Architecture

### Project Structure
```
honey-marketing-website/
├── css/style.css          # Single CSS file with all styles
├── js/script.js           # Single JavaScript file with all functionality  
├── images/                # Product and content images
├── assets/                # Additional assets
└── index.html             # Single-page application structure
```

### Architecture Pattern
This is a **single-page application (SPA)** built with vanilla HTML/CSS/JavaScript using a **section-based layout** pattern:

- **Single HTML file**: All content sections are in `index.html`
- **CSS Grid & Flexbox**: Modern layout system for responsive design
- **Vanilla JavaScript**: No frameworks, pure DOM manipulation
- **Mobile-first responsive**: Breakpoint-based responsive design
- **Component-like sections**: Each major section (hero, about, products, process, contact) is self-contained

### Key JavaScript Modules
The `script.js` file contains several distinct functional modules:

1. **Navigation System**: Mobile hamburger menu, smooth scrolling, active link highlighting
2. **Scroll Effects**: Header transparency, intersection observer animations
3. **Form Handling**: Contact form validation and submission simulation
4. **Image Loading**: Progressive image loading with fade-in effects
5. **Animation Engine**: Scroll-triggered animations for content reveals

### CSS Architecture
The stylesheet follows a **progressive enhancement** approach:

1. **CSS Reset**: Universal box-sizing and margin/padding reset
2. **Base Styles**: Typography and color system using honey-themed palette (`#d4a574`)
3. **Layout Components**: Grid and flexbox utilities for major sections
4. **Interactive Elements**: Hover effects, transitions, and animations
5. **Responsive Breakpoints**: Mobile-first media queries

### Color System
- **Primary**: `#d4a574` (honey gold)
- **Background**: `#fefefe` (off-white)
- **Text**: `#333` (dark gray)
- **Accent**: `#f9f7f4` (warm cream)

### Important Implementation Details

**Navigation**: Uses smooth scrolling with offset calculation to account for fixed header (70px height).

**Form Handling**: Currently client-side only with simulation. For production, integrate with Formspree, Netlify Forms, or custom backend.

**Images**: All images are currently placeholder paths in the `images/` directory. The site uses lazy loading and fade-in effects.

**Mobile Navigation**: Toggle-based hamburger menu that closes when nav links are clicked.

**Animation System**: Uses Intersection Observer API for scroll-triggered animations on product cards and process steps.

### Content Sections
Each section serves a specific business purpose:
- **Hero**: Value proposition and primary call-to-action
- **About**: Company story and credibility building  
- **Products**: Product showcase with pricing
- **Process**: Trust-building through transparency
- **Contact**: Location, hours, and inquiry form

### SEO Structure
- Semantic HTML5 elements (`<main>`, `<section>`, `<header>`, `<footer>`)
- Proper heading hierarchy (h1 → h2 → h3)
- Meta descriptions and viewport tags
- Alt text structure ready for real images

### Performance Considerations
- Single CSS/JS files to minimize HTTP requests
- CSS-only icons using Unicode characters (🍯, 📍, ⏰, 📞, etc.)
- Optimized CSS with efficient selectors
- JavaScript event delegation where appropriate
- Intersection Observer for performant scroll animations