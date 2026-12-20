(() => {
  'use strict';
  const form = document.querySelector('[data-smart-ro-config]');
  if (!form) return;
  const isRussian = document.documentElement.lang === 'ru';
  const copy = isRussian ? {
    labels: ['Производительность', 'Ступени фильтрации', 'Мембрана обратного осмоса', 'Насос',
      'Дополнительные опции', 'Язык панели', 'Планируемое количество', 'Рынок поставки', 'Примечания'],
    pending: 'Уточняется по проекту',
    noOptions: 'Не выбраны',
    noNotes: 'Нет',
    product: 'Система обратного осмоса Smart RO 100–1600 GPD',
    opening: 'Открывается форма запроса с выбранной комплектацией.'
  } : null;
  const status = form.querySelector('[data-smart-ro-config-status]');
  const clean = value => String(value || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').trim().slice(0, 500);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const options = data.getAll('options').map(clean).join(', ') || (copy?.noOptions || 'No optional features selected');
    const summary = [
      `Capacity: ${clean(data.get('capacity')) || 'To be confirmed'}`,
      `Filter stages: ${clean(data.get('stages')) || 'Project review'}`,
      `RO membrane: ${clean(data.get('membrane')) || 'Please advise'}`,
      `Pump: ${clean(data.get('pump')) || 'To be confirmed'}`,
      `Optional features: ${options}`,
      `Panel language: ${clean(data.get('language')) || 'To be confirmed'}`,
      `Estimated quantity: ${clean(data.get('quantity')) || 'To be confirmed'}`,
      `Destination market: ${clean(data.get('market')) || 'To be confirmed'}`,
      `Project notes: ${clean(data.get('notes')) || 'None provided'}`
    ];
    const configuration = copy ? [
      ...['capacity', 'stages', 'membrane', 'pump'].map(key => clean(data.get(key)) || copy.pending),
      options,
      ...['language', 'quantity', 'market'].map(key => clean(data.get(key)) || copy.pending),
      clean(data.get('notes')) || copy.noNotes
    ].map((value, index) => copy.labels[index] + ': ' + value).join('\n') : summary.join('\n');
    try { sessionStorage.setItem('smart-ro-project-configuration', configuration); } catch (_) {}
    const lang = document.documentElement.lang || 'en';
    const url = new URL('/' + encodeURIComponent(lang) + '/contact.html', location.origin);
    url.searchParams.set('product_id', 'product-smart-ro-water-purifier-400g-1200g');
    url.searchParams.set('language', lang);
    url.searchParams.set('source_page', `product-smart-ro-water-purifier-400g-1200g.html`);
    url.searchParams.set('product', 'Smart RO Water Purifier OEM configuration');
    url.searchParams.set('configuration', configuration);
    if (copy) {
      url.searchParams.set('product', copy.product);
      url.searchParams.set('product_slug', 'product-smart-ro-water-purifier-400g-1200g');
      url.searchParams.set('product_family', 'reverse-osmosis');
      url.searchParams.set('locale', lang);
      url.searchParams.set('source_page', location.pathname);
      url.hash = 'quoteForm';
    }
    if (status) status.textContent = copy?.opening || 'Opening the inquiry form with your configuration.';
    location.href = url.href;
  });
})();
