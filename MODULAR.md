# Modular Architecture Guide

## Overview

The codebase has been restructured into a modular architecture for better maintainability, scalability, and code organization.

## File Structure

```
textarea/
├── css/
│   └── styles.css          # All CSS with CSS variables for theming
├── js/
│   ├── app.js             # Main application entry point
│   ├── editor.js          # Editor functionality (cursor, undo/redo)
│   ├── markdown.js        # Markdown parser
│   ├── storage.js         # Storage management (URL hash, localStorage)
│   ├── download.js        # Download functionality (HTML/TXT)
│   ├── ui.js              # UI components (menu, notifications, ripple)
│   ├── theme.js           # Theme switcher (light/dark/auto)
│   ├── utils.js           # Utility functions (compress, decompress, debounce)
│   └── qrcode.min.js      # QR code library
├── index.html             # Main page (now modular)
├── qr.html                # QR code generator page
├── icons.svg              # SVG icon definitions
├── sw.js                  # Service worker
└── manifest.json          # PWA manifest
```

## Key Features

### 1. Theme Switcher
Users can now switch between light, dark, and auto (system) themes:
- Click the "Theme" button in the menu
- Cycles through: Light → Dark → Auto
- Preference is saved in localStorage
- Auto mode respects system preferences

### 2. Modular JavaScript
All JavaScript is separated into logical modules:
- **ES6 Modules**: Using import/export syntax
- **Separation of Concerns**: Each file has a specific responsibility
- **Reusability**: Functions can be easily reused across components

### 3. CSS Variables
Theming is handled through CSS custom properties:
```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #161616;
  /* ... */
}

[data-theme="dark"] {
  --bg-primary: #000000;
  --text-primary: #ffffff;
  /* ... */
}
```

## Development

### Adding New Features

1. **New Markdown Syntax**:
   Edit `js/markdown.js` and add matcher to the `matchers` array

2. **New Theme**:
   Edit `css/styles.css` and add new `[data-theme="..."]` section

3. **New Menu Item**:
   - Add HTML in `index.html` menu section
   - Add event listener in `js/ui.js`

### Module Dependencies

```
app.js
├── utils.js
├── markdown.js
├── editor.js (depends on utils.js)
├── storage.js (depends on utils.js)
├── download.js (depends on storage.js)
├── ui.js (depends on download.js)
└── theme.js (depends on ui.js)
```

## Testing

Test the application locally:
```bash
python3 -m http.server 8000
# or
npx serve
```

Visit: http://localhost:8000

## Migration from Old Version

The old monolithic files are backed up as:
- `index-old.html` - Original single-file app
- `qr-old.html` - Original QR code page

All functionality remains the same, just better organized!

## Benefits

1. **Maintainability**: Easier to find and fix bugs
2. **Scalability**: Easy to add new features
3. **Performance**: Browser can cache individual modules
4. **Collaboration**: Multiple developers can work on different modules
5. **Testing**: Individual modules can be tested in isolation
6. **Theme Support**: Easy to customize colors and add new themes
