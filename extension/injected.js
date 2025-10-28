// This script runs in the page context and can access window.__ELECTRON_DEVTOOLS_API__
window.__HELLO_WORLD_PANEL__ = {
  name: 'Hello World Panel',
  message: 'Hello World!',
  version: '1.0'
};

console.log('Hello World Panel Injected!');
