// On a computer, a phone number is easier to copy than to call. Everything else works without this file.
for (const button of document.querySelectorAll('[data-copy]')) button.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = 'Number copied'; } catch { button.textContent = button.dataset.copy; }
});
