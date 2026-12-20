/* English contact-page RFQ handoff; independent of the shared form runtime cache. */
(() => {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const guides = new Set(['big_blue', 'quick_connect', 'functional']);
  const englishLabels = new Set([
    'Product family', 'Length', 'Connection / format', 'Construction', 'Filter media',
    'Media weight', 'Micron rating', 'Iodine value', 'Treatment', 'Additive', 'Nominal dimensions'
  ]);
  const portugueseLabels = new Set([
    'Família do cartucho', 'Comprimento', 'Formato', 'Construção', 'Meio filtrante',
    'Peso do meio', 'Especificação (μm)', 'Índice de iodo', 'Tratamento', 'Aditivo', 'Dimensões nominais'
  ]);
  const russianLabels = new Set([
    "Серия", "Длина", "Формат", "Конструкция", "Фильтрующий материал",
    "Масса загрузки", "Тонкость фильтрации", "Йодное число", "Обработка", "Добавка", "Габариты"
  ]);
  const language = String(params.get('language') || document.documentElement?.lang || '').trim().toLowerCase();
  const labels = language === 'pt' || language.startsWith('pt-') ? portugueseLabels : language === "ru" ? russianLabels : englishLabels;
  const guide = String(params.get('rfq_guide') || '').trim().toLowerCase();
  const ids = String(params.get('rfq_ids') || '').split(',').map((value) => value.trim().toLowerCase())
    .filter((value) => /^[a-z0-9][a-z0-9-]{0,79}$/.test(value)).slice(0, 3).join(',');
  const filters = String(params.get('rfq_filters') || '').split('|').slice(0, 10).map((part) => {
    const separator = part.indexOf(':');
    if (separator < 1) return '';
    const label = part.slice(0, separator).trim();
    const raw = part.slice(separator + 1).trim().slice(0, 100);
    if (!labels.has(label) || !raw || raw.includes('@')) return '';
    const value = raw.replace(/[^\p{L}\p{N} ._~,:=()/%+×≤≥>–″\-]/gu, '').trim();
    return value ? `${label}: ${value}` : '';
  }).filter(Boolean).join(' | ').slice(0, 500);
  const safeSlug = (value, fallback = '') => {
    const text = String(value || fallback).trim().toLowerCase();
    return text.replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100);
  };
  const values = {
    'data-rfq-guide-field': guides.has(guide) ? guide : '',
    'data-rfq-ids-field': ids,
    'data-rfq-filters-field': filters,
    'data-product-family-field': safeSlug(params.get('product_family')),
    'data-cta-location-field': safeSlug(params.get('cta_location'), 'quote_form')
  };
  const configuration = String(params.get('configuration') || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f<>]/g, ' ').slice(0, 2500);

  const membraneSources = {
    'housing-bracket': '/ru/product-housing-filter.html',
    'housing-screws': '/ru/product-housing-filter.html',
    'product-smart-ro-water-purifier-400g-1200g': '/ru/product-smart-ro-water-purifier-400g-1200g.html',
    'product-pump-free-five-stage-ro-water-purifier': '/ru/product-pump-free-five-stage-ro-water-purifier.html',
    'product-ss-jumbo-housing': '/ru/product-ss-jumbo-housing.html',
    'sy-oem-027': '/ru/product-быстросменные-картриджи-для-фильтра-воды-ro.html',
    'sy-oem-032': '/ru/product-быстроразъёмное-соединение-ro.html',
    'sy-oem-037': '/ru/product-быстроразъёмное-соединение-серия-2-ro.html'
  };
  const membraneId = params.get('product_id');
  const membraneSource = membraneSources[membraneId];

  document.querySelectorAll('form.contact-form').forEach((form) => {
    if (typeof membraneSource === 'string' && params.get('source_page') === membraneSource) {
      const idField = form.querySelector('[data-membrane-product-id]');
      const sourceField = form.querySelector('[data-membrane-source-page]');
      if (idField && sourceField) {
        idField.value = membraneId;
        sourceField.value = membraneSource;
        idField.disabled = false;
        sourceField.disabled = false;
      }
    }
    Object.entries(values).forEach(([attribute, value]) => {
      form.querySelectorAll(`[${attribute}]`).forEach((field) => { field.value = value; });
    });
    form.querySelectorAll('[data-smart-ro-configuration]').forEach((field) => { field.value = configuration; });
    const message = form.querySelector('textarea[name="message"]');
    if (message && configuration && !message.value.includes(configuration)) {
      message.value = `${message.value ? `${message.value}\n\n` : ''}${document.documentElement.lang === 'ru' ? (['housing-bracket','housing-screws'].includes(membraneId) ? 'Крепёж корпуса фильтра' : membraneId === 'product-ss-jumbo-housing' ? 'Комплектация корпуса Jumbo' : 'Комплектация Smart RO') : 'Smart RO configuration'}:\n${configuration}`.slice(0, 4000);
    }
    form.dataset.ctaLocation = values['data-cta-location-field'] || 'quote_form';
    const product = String(params.get('product') || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 180);
    const productField = form.querySelector('[data-product-field]');
    if (productField && product && !productField.value) productField.value = product;
  });
})();
