const form = document.querySelector('.signup');
const message = document.getElementById('msg');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailInput = form.querySelector('input[type="email"]');

  if (!emailInput.value.trim()) {
    message.textContent = 'Indtast venligst en gyldig e-mail.';
    return;
  }

  message.textContent = 'Tak! Du er nu skrevet op til alvær-nyhedsbrevet.';
  form.reset();
});
