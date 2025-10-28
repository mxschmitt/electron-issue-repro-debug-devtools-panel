document.addEventListener('DOMContentLoaded', () => {
  console.log('Hello World Extension loaded!');
  const messageElement = document.getElementById('message');
  messageElement.textContent = 'Hello World! 👋';
});
