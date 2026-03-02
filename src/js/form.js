/** Formulario de contacto - redirect y mensaje de éxito */
export function initForm() {
  const nextInput = document.getElementById('form-next');
  if (nextInput) {
    nextInput.value = `${window.location.origin}${window.location.pathname}?enviado=1#inscribirse`;
  }

  if (window.location.search.includes('enviado=1')) {
    const formEl = document.querySelector('.contact-form');
    if (formEl) {
      const msg = document.createElement('p');
      msg.className = 'form-success';
      msg.textContent = '¡Gracias! Te contactaremos pronto.';
      msg.style.color = 'var(--color-primary)';
      msg.style.fontWeight = '600';
      formEl.insertBefore(msg, formEl.firstChild);
    }
  }
}
