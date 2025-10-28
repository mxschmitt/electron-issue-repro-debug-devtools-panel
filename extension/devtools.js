chrome.devtools.panels.create(
  'Hello World',
  null,
  'panel.html',
  function(panel) {
    console.log('DevTools panel created');
  }
);
