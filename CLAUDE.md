# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

textarea.my is a minimalist browser-based text editor that stores all content in the URL hash using deflate compression. It's a single-file application with no build process or dependencies.

## Architecture

### Core Components

**Single HTML File (index.html)**
The entire application is contained in one self-contained HTML file with inline CSS and JavaScript. Key subsystems:

1. **Editor System** (lines 620-896): Custom contenteditable editor with:
   - Cursor position tracking and restoration across DOM mutations
   - Custom undo/redo history (max 10,000 entries)
   - Debounced syntax highlighting (30ms)
   - Selection state management using text offsets rather than DOM positions

2. **Markdown Parser** (lines 475-548): Live markdown rendering using regex matchers:
   - Applies CSS classes to markdown syntax (headers, bold, italic, code blocks, links)
   - Renders as styled spans/elements without modifying underlying text
   - Links are clickable but open in new tabs

3. **Compression System** (lines 381-398):
   - Uses native browser CompressionStream/DecompressionStream with deflate-raw
   - Encodes to base64url for URL compatibility
   - Content and style attribute stored separately, joined with `\x00` delimiter

4. **Storage Layer**:
   - Primary: URL hash (shareable)
   - Fallback: localStorage (for persistence)
   - Both updated on every change

**QR Code Page (qr.html)**
Separate page that generates QR codes for sharing the current document URL. Uses minified qrcode library (lines 62-63).

**Service Worker (sw.js)**
Basic offline caching for PWA support. Update CACHE_NAME when making changes that should invalidate the cache.

### Key Patterns

- **No frameworks**: Pure vanilla JavaScript, no dependencies
- **URL as database**: All state encoded in URL hash
- **Event-driven**: Heavy use of debouncing for performance (save: 500ms, highlight: 30ms)
- **CSS-in-JS**: No external stylesheets, everything inline for portability
- **Progressive enhancement**: Works without JavaScript for basic text display

## Development Commands

This is a static site with no build process. Changes are made directly to HTML files.

### Testing Locally

```bash
# Any static file server works, for example:
python3 -m http.server 8000
# or
npx serve
```

Then visit http://localhost:8000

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

### Updating Markdown Syntax

Edit the `matchers` array in `parseMarkdown()` (index.html:479-495). Each matcher needs:
- `name`: CSS class to apply
- `re`: Regex with `y` flag (sticky) for sequential matching
- Order matters: earlier matchers have priority

Add corresponding CSS for the new class in the `<style>` block.

### Changing Editor Behavior

The `Editor()` function (index.html:620-896) handles:
- `save()`: Captures cursor position as text offsets
- `restore()`: Reconstructs cursor position after DOM changes
- `recordHistory()`: Saves state for undo/redo
- Event listeners on lines 651-672

### Modifying Compression

The `compress()`/`decompress()` functions (lines 381-398) use browser-native APIs. If changing compression format, ensure backwards compatibility for existing URLs or provide migration path.

### Service Worker Cache Updates

When making breaking changes, increment the CACHE_NAME in sw.js (currently 'textarea-2026-01-07'). Old caches are automatically deleted on activation.

## File Structure

```
.
├── index.html          # Main app (all code in one file)
├── qr.html            # QR code generator page
├── sw.js              # Service worker for offline support
├── manifest.json      # PWA manifest
├── 404.html           # Error page
├── favicon.ico/png    # Favicons
└── icon.png           # PWA icon
```

## Important Implementation Details

1. **URL Length Limits**: Browsers typically support ~2000 char URLs. The app can exceed this with large documents due to compression, but sharing may fail.

2. **Page Title**: Automatically extracted from first line if it starts with `# Title` (index.html:376-378).

3. **Custom Styles**: Users can add a `style` attribute to the `<article>` element via DevTools. It gets saved in the URL after the content, separated by `\x00`.

4. **Keyboard Shortcuts**:
   - Cmd/Ctrl+S: Download HTML
   - Cmd/Ctrl+Z: Undo (custom implementation)
   - Cmd/Ctrl+Shift+Z: Redo (custom implementation)

5. **Menu System**: Floating action button (lines 266-274) triggers menu (lines 275-312) with options for new doc, QR code, share, and download.

## Testing Considerations

Manual testing required for:
- Cursor position preservation during markdown rendering
- Undo/redo with various editing operations
- Compression/decompression round-trips
- URL sharing across different browsers
- Offline functionality via service worker
- Mobile touch interactions
