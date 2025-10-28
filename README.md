# Electron App with Chrome Extension DevTools Panel

This is a minimal Electron application with a Chrome extension that attempts to add a custom DevTools panel displaying "Hello World".

### Issue: ⚠️ Debugging DevTools Panel Not Working

The Chrome extension's custom DevTools panel is **not functional** in Electron. When you press **⌘ + ⌥ + J** (or **Ctrl + Shift + J** on Windows/Linux) to open DevTools, the custom "Hello World" tab does not appear alongside the standard Console, Sources, and other tabs.

#### Expected Behavior
In Google Chrome, a custom DevTools panel added via `chrome.devtools.panels.create()` would appear as a new tab in the DevTools interface.

## Setup

```bash
npm install
npm start
```
