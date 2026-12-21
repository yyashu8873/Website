const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Replace this address with the official PLAYWORK enquiry email before publishing.
const ENQUIRY_EMAIL = 'YOUR-EMAIL@example.com';
document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim();
  const email = form.get('email').trim();
  const organisation = form.get('organisation').trim() || 'Not provided';
  const eventType = form.get('eventType');
  const message = form.get('message').trim() || 'No additional details provided.';
  const subject = encodeURIComponent(`PLAYWORK event enquiry — ${eventType}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nOrganisation: ${organisation}\nEvent type: ${eventType}\n\nEvent details:\n${message}`);
  document.getElementById('formStatus').textContent = `Opening your email app. If it does not open, email ${ENQUIRY_EMAIL} directly.`;
  window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${subject}&body=${body}`;
});
