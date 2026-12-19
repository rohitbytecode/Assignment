const toggle = document.getElementById('theme-toggle');
const label = document.getElementById('theme-label');
const icon = document.getElementById('theme-icon');
const themeColor = document.querySelector('meta[name="theme-color"]');
const copyButton = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
const email = 'rohitmore.dev@gmail.com';
let copyTimer;

function setTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
  toggle.setAttribute('aria-pressed', String(isDark));
  toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  label.textContent = isDark ? 'Dark mode' : 'Light mode';
  themeColor.content = isDark ? '#171a18' : '#f3f2ee';
  icon.innerHTML = isDark
    ? '<path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.6 8.6 0 1 0 11.6 11.6Z"></path>'
    : '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path>';
  try {
    localStorage.setItem('profile-theme', isDark ? 'dark' : 'light');
  } catch (error) {
    // Theme still works for this visit when storage is unavailable.
  }
}

function fallbackCopy(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch (error) {
    copied = false;
  }
  field.remove();
  copyButton.focus({ preventScroll: true });
  return copied;
}

async function copyEmail() {
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
      copied = true;
    }
  } catch (error) {
    // Fall back to the temporary text field below.
  }

  if (!copied) copied = fallbackCopy(email);
  clearTimeout(copyTimer);
  if (copied) {
    copyButton.textContent = 'Copied!';
    copyStatus.textContent = 'Email copied to clipboard.';
    copyTimer = setTimeout(() => {
      copyButton.textContent = 'Copy Email';
      copyStatus.textContent = '';
    }, 2000);
  } else {
    copyButton.textContent = 'Copy Email';
    copyStatus.textContent = 'Copy failed. Select the email address to copy it.';
  }
}

setTheme(document.documentElement.classList.contains('dark'));
toggle.addEventListener('click', () => {
  setTheme(!document.documentElement.classList.contains('dark'));
});
copyButton.addEventListener('click', copyEmail);
