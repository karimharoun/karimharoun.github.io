const form = document.getElementById('contact-form');
const contactEmail = document.getElementById('contact-email');
const responseMessage = document.getElementById('response-message');
const sendButton = form.querySelector('button');

form.addEventListener('submit', async event => {
  event.preventDefault();
  sendButton.disabled = true;
  responseMessage.textContent = '';
  try {
    emailjs.init('i2q_mlbfVpC7DhLxY');
    await emailjs.send('service_nn3n8n2', 'template_mv43pa9', {
      to_email: contactEmail.textContent.trim(),
      from_name: form.elements.namedItem('name').value,
      from_email: form.elements.namedItem('email').value,
      message: form.elements.namedItem('message').value
    });
    responseMessage.textContent = 'Your message has been sent.';
    form.reset();
  } catch (error) {
    const fallback = contactEmail.cloneNode(true);
    fallback.removeAttribute('id');
    responseMessage.replaceChildren('Failed to send message. Please try again or email ', fallback, '.');
  } finally {
    sendButton.disabled = false;
  }
});

if (window.L) {
  const container = document.getElementById('mapid');
  const position = [Number(container.dataset.lat), Number(container.dataset.lng)];
  const address = document.getElementById('office-address');
  const map = L.map(container).setView(position, 16);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  L.marker(position, { alt: container.getAttribute('aria-label') })
    .addTo(map).bindPopup(address).openPopup();
}
