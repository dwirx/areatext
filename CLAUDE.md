# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

textarea.my is a minimalist browser-based text editor that stores all content in the URL hash using deflate compression. The codebase has been refactored into a modular architecture with separate JavaScript modules, CSS files, and theme support.

## Architecture

### Modular Structure

The application is organized into separate modules for better maintainability:

**JavaScript Modules** (in `js/` directory):
1. **app.js** - Main entry point, coordinates all modules
2. **editor.js** - Custom contenteditable editor with:
   - Cursor position tracking and restoration across DOM mutations
   - Custom undo/redo history (max 10,000 entries)
   - Debounced syntax highlighting (30ms)
   - Selection state management using text offsets
3. **markdown.js** - Live markdown parser with regex matchers
4. **storage.js** - URL hash and localStorage management
5. **download.js** - HTML/TXT file download functionality
6. **ui.js** - Menu, notifications, and ripple effects
7. **theme.js** - Theme switcher (light/dark/auto modes)
8. **utils.js** - Utility functions (compress, decompress, debounce)
9. **qrcode.min.js** - QR code generation library

**CSS** (in `css/` directory):
- **styles.css** - All styles with CSS variables for theming

**Other Files**:
- **index.html** - Main page (modular, links to CSS and JS modules)
- **qr.html** - QR code generator page
- **icons.svg** - SVG icon sprite definitions
- **sw.js** - Service worker for offline support
- **manifest.json** - PWA manifest

### Theme System

The app now supports three theme modes:
- **Light**: Fixed light theme
- **Dark**: Fixed dark theme
- **Auto**: Respects system preference (default)

Theme preference is stored in localStorage (`textarea-theme` key). CSS variables in `:root` and `[data-theme="dark"]` control all colors.

### Key Patterns

- **ES6 Modules**: JavaScript uses import/export for modular code
- **No frameworks**: Pure vanilla JavaScript, no build process
- **URL as database**: All state encoded in URL hash
- **Event-driven**: Heavy use of debouncing for performance (save: 500ms, highlight: 30ms)
- **CSS Variables**: Theming through custom properties
- **Progressive enhancement**: Works without JavaScript for basic text display

### Module Dependencies

```
app.js
├── utils.js (compress, decompress, debounce)
├── markdown.js (parseMarkdown)
├── editor.js → utils.js (Editor class)
├── storage.js → utils.js (hash management)
├── download.js → storage.js (file downloads)
├── ui.js → download.js (menu, notifications)
└── theme.js → ui.js (theme switcher)
```

## Development Commands

This is a static site with no build process. Changes are made directly to source files.

### Testing Locally

```bash
# Any static file server works:
python3 -m http.server 8000
# or
npx serve
```

Then visit http://localhost:8000

**Important**: ES6 modules require a proper web server (not file:// protocol).

### Deployment

Deployment is automatic via GitHub Actions to Cloudflare Pages on push to master:
```bash
git push origin master
```

Manual deployment (requires Cloudflare credentials):
```bash
wrangler pages deploy . --project-name=textarea-my --branch=main
```

## Common Modifications

### Adding New Theme Colors

Edit `css/styles.css`:
```css
:root {
  --new-color: #value;
}

[data-theme="dark"] {
  --new-color: #dark-value;
}
```

### Adding New Theme Mode

1. Edit `js/theme.js` and add new theme to `THEMES` object
2. Update `cycleTheme()` function logic
3. Add new `[data-theme="..."]` section in `css/styles.css`

### Updating Markdown Syntax

Edit `js/markdown.js` and modify the `matchers` array in `parseMarkdown()`:
```javascript
{name: 'md-custom', re: /pattern/y}
```

Add corresponding CSS in `css/styles.css`:
```css
.md-custom {
  /* styles */
}
```

### Changing Editor Behavior

Edit `js/editor.js`. Key functions:
- `save()`: Captures cursor position as text offsets
- `restore()`: Reconstructs cursor position after DOM changes
- `recordHistory()`: Saves state for undo/redo
- Event listeners in the main Editor function

### Adding New Menu Item

1. Add HTML in `index.html` menu section:
```html
<button class="item" id="new-action" role="menuitem">
  <svg>...</svg>
  New Action
</button>
```

2. Add handler in `js/ui.js` `initUI()` function:
```javascript
const newAction = document.querySelector('#new-action')
newAction.addEventListener('click', event => {
  event.preventDefault()
  // your code
  hideMenu()
})
```

### Service Worker Cache Updates

When making changes, update CACHE_NAME in `sw.js`:
- Current: `'textarea-2026-01-09-modular'`
- Add any new files to the `ASSETS` array
- Old caches are automatically deleted on activation

## File Structure

```
.
├── css/
│   └── styles.css       # All CSS with theming variables
├── js/
│   ├── app.js          # Main application entry
│   ├── editor.js       # Editor functionality
│   ├── markdown.js     # Markdown parser
│   ├── storage.js      # Storage management
│   ├── download.js     # Download functionality
│   ├── ui.js           # UI components
│   ├── theme.js        # Theme switcher
│   ├── utils.js        # Utilities
│   └── qrcode.min.js   # QR library
├── index.html          # Main app
├── qr.html            # QR code generator
├── icons.svg          # Icon sprite
├── sw.js              # Service worker
├── manifest.json      # PWA manifest
├── 404.html           # Error page
└── favicon.*          # Favicons
```

Backup files (can be deleted):
- `index-old.html` - Original monolithic version
- `qr-old.html` - Original QR page

## Important Implementation Details

1. **ES6 Modules**: Code uses ES6 module syntax. Must be served via HTTP server (not file:// protocol).

2. **URL Length Limits**: Browsers typically support ~2000 char URLs. The app can exceed this with large documents due to compression, but sharing may fail.

3. **Page Title**: Automatically extracted from first line if it starts with `# Title` (see `storage.js` `updateTitle()`).

4. **Custom Styles**: Users can add a `style` attribute to the `<article>` element via DevTools. It gets saved in the URL after the content, separated by `\x00`.

5. **Theme Persistence**: Theme preference stored in localStorage key `textarea-theme`. Values: `light`, `dark`, or `auto`.

6. **Keyboard Shortcuts**:
   - Cmd/Ctrl+S: Download HTML
   - Cmd/Ctrl+Z: Undo (custom implementation)
   - Cmd/Ctrl+Shift+Z: Redo (custom implementation)

7. **Menu System**: Floating action button triggers menu with theme switcher, QR code, share, and download options.

## Testing Considerations

Manual testing required for:
- Cursor position preservation during markdown rendering
- Undo/redo with various editing operations
- Compression/decompression round-trips
- URL sharing across different browsers
- Offline functionality via service worker
- Mobile touch interactions
- Theme switching (light/dark/auto modes)
- Module loading (must use HTTP server)
