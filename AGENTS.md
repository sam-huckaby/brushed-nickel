# Agent Guidelines for Brushed Nickel Chrome Extension

## Build/Run Commands
- No build system configured (no package.json)
- Load extension in Chrome: Navigate to `chrome://extensions/`, enable Developer mode, click "Load unpacked", select project directory
- Test commands: Manually test hotkeys in browser (Ctrl+Shift+E to copy URL)

## Code Style Guidelines

### JavaScript
- Use modern async/await syntax for asynchronous operations
- Use `const` for variables, `let` only when reassignment needed
- Error handling: Use try/catch blocks with console.error for logging
- Chrome APIs: Use chrome.* APIs directly (tabs, offscreen, runtime, commands)
- Functions: Define with `async` when using await
- Logging: Use console.log for success, console.error for errors

### Structure
- background.js: Service worker for command handling
- offscreen.js: DOM manipulation for clipboard operations
- offscreen.html: Minimal HTML wrapper for offscreen document
- manifest.json: Extension configuration (v3)

### Naming
- Functions: camelCase (ensureOffscreen, onCommand listener)
- Variables: camelCase (tab, command, msg)
- Files: lowercase with .js/.html extensions

### Best Practices
- Keep code minimal and focused on single responsibilities
- Use offscreen documents for DOM operations (clipboard)
- Handle optional chaining (?.) for API responses
- Return true from message listeners to keep sendResponse alive