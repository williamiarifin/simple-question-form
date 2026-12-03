const form = document.querySelector('#intro-form');
const successMessage = document.querySelector('#success-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const answers = new FormData(form);
  const name = String(answers.get('name')).trim();
  successMessage.textContent = `Thanks for sharing, ${name}! Your answers were received in this browser.`;
  successMessage.hidden = false;
  form.reset();
});
