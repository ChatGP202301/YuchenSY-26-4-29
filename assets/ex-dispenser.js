(() => {
  const form = document.getElementById('ex-options');
  const panel = form.elements.panel;
  function sync() {
    const finish = panel.selectedIndex === 1 ? 'white' : 'silver';
    document.getElementById('hero-photo').src = '/assets/products/ex-' + finish + '.webp';
    document.getElementById('finish').textContent = panel.selectedOptions[0].textContent;
    const choices = Array.from(form.querySelectorAll('select'), field => field.value);
    form.elements.product.value = ['E600-S-EX', ...choices].join(' / ');
    form.elements['Product Slug'].value = form.elements.product_id.value;
    form.elements['Product Family'].value = 'commercial-ro-water-systems';
    form.elements['CTA Location'].value = 'product_quick_quote';
  }
  form.addEventListener('change', sync);
  form.addEventListener('submit', sync, true);
  form.addEventListener('reset', () => queueMicrotask(sync));
  window.addEventListener('pageshow', sync);
  sync();
  const error = form.querySelector('.form-error');
  new MutationObserver(() => {
    const text = error.textContent;
    if (text.startsWith('Please complete the anti-spam') && text !== form.dataset.pending) error.textContent = form.dataset.pending;
    if (text.startsWith('Verification unavailable.') || text.startsWith('We could not confirm') && text !== form.dataset.failure) error.textContent = form.dataset.failure;
  }).observe(error, { childList: true });
})();
