(() => {
  const copy = {"da": {"sending": "Sender forespørgslen…", "fetching": "Henter kataloget…", "invalid_submission": "Kontrollér oplysningerne og dit samtykke.", "invalid_whatsapp": "Husk landekode", "turnstile": "Gennemfør sikkerhedskontrollen.", "rate_limited": "For mange forsøg. Vent et øjeblik, og prøv igen.", "network": "Kontrollér forbindelsen, og prøv igen.", "setup": "Formularen er midlertidigt utilgængelig.", "catalog_unavailable": "Kataloget er midlertidigt utilgængeligt. Prøv igen senere.", "done": "Download af kataloget er startet."}};
  const config = window.YUCHEN_CATALOG_CONFIG || {};
  const form = document.querySelector('[data-catalog-form]');
  if (!form) return;
  const locale = form.dataset.locale || 'en';
  const strings = copy[locale];
  if (!strings || form.dataset.catalogId !== 'laboratory-water-treatment-2026-'+locale || location.pathname.split('/')[1] !== locale) {form.inert=true;return;}
  const interestLabels = {pp:'PP Sediment','gac-udf':'GAC / UDF',cto:'CTO Carbon Block',t33:'T33 Inline',ro:'RO Membrane',uf:'UF Membrane',specialty:'Resin / Specialty Media'};
  const localizedInterestLabels = locale === 'pt'
    ? {pp:'Cartuchos filtrantes para sedimentos (PP)','gac-udf':'GAC / UDF',cto:'Bloco de carvão CTO',t33:'Cartucho T33 em linha',ro:'Membrana RO',uf:'Membrana UF',specialty:'Resinas e meios filtrantes especiais'}
    : interestLabels;
  const laboratoryCatalog = /^laboratory-water-treatment-2026-[a-z]{2,3}(?:-[a-z]{2})?$/.test(form.dataset.catalogId) &&
    form.dataset.catalogId === `laboratory-water-treatment-2026-${locale}`;
  const requestedInterest = new URLSearchParams(location.search).get('interest');
  if (['en', 'pt'].includes(locale) && form.dataset.catalogId === `filter-cartridges-2026-${locale}` && localizedInterestLabels[requestedInterest]) {
    const input = form.querySelector(`input[name="interests"][value="${CSS.escape(requestedInterest)}"]`);
    if (input) input.checked = true;
    const context = document.createElement('p');
    context.dataset.catalogInterestContext = requestedInterest;
    context.className = 'catalog-form-status';
    context.textContent = locale === 'pt'
      ? `Família de produto selecionada: ${localizedInterestLabels[requestedInterest]}. O catálogo completo de cartuchos filtrantes também inclui as restantes famílias listadas.`
      : `Selected product interest: ${localizedInterestLabels[requestedInterest]}. The full Filter Cartridge Catalog also includes the other listed filter families.`;
    form.insertAdjacentElement('beforebegin', context);
  }
  const message = form.querySelector('[data-form-status]');
  const button = form.querySelector('button[type="submit"]');
  const turnstileMount = form.querySelector('[data-turnstile]');
  const retryLink = laboratoryCatalog ? form.querySelector('[data-catalog-retry]') : null;
  let retryUrl;
  let widgetId = null;
  let submissionId = crypto.randomUUID();

  const consent = form.querySelector('.catalog-consent');
  if (consent && !form.querySelector('[data-catalog-data-notice]')) {
    const notice = document.createElement('p');
    notice.dataset.catalogDataNotice = '';
    notice.className = 'catalog-form-status';
    notice.textContent = locale === 'pt'
      ? 'Os dados profissionais de contacto e as informações do projeto que enviar são guardados sem prazo automático de eliminação. O sistema tenta encaminhar os dados por e-mail à equipa comercial da Yuchen Water. Pode pedir a retificação ou eliminação através de expresswater025@gmail.com.'
      : locale === 'ru'
        ? 'Переданные вами деловые контактные данные и сведения о проекте хранятся в закрытом виде без автоматического срока удаления и направляются по электронной почте в отдел продаж Yuchen Water. Вы можете запросить исправление или удаление данных, написав на expresswater025@gmail.com.'
        : 'Your submitted business contact and project information is stored privately without automatic expiry and emailed to Yuchen Water sales. You may request correction or deletion at expresswater025@gmail.com.';
    consent.insertAdjacentElement('afterend', notice);
  }

  const setStatus = (text, state = '') => {
    message.textContent = text;
    message.dataset.state = state;
    message.setAttribute('role', state === 'error' ? 'alert' : 'status');
  };
  const resetStartedAt = () => { form.elements.formStartedAt.value = String(Date.now()); };
  const selectedInterests = () => Array.from(form.querySelectorAll('input[name="interests"]:checked'), input => input.value);
  const plausibleWhatsApp = value => /^\+[0-9][0-9\s().-]{6,24}$/.test(value.trim()) && value.replace(/\D/g, '').length <= 15;
  const firstTouch = () => {
    try { return JSON.parse(sessionStorage.getItem('yuchen_first_touch_v1') || '{}'); }
    catch (error) { return {}; }
  };
  const sourcePage = () => {
    const params = new URLSearchParams(location.search);
    const candidate = params.get('yw_source_page') || params.get('source_page') || location.pathname;
    try {
      const resolved = new URL(candidate, location.origin);
      if (resolved.origin === location.origin && !/[@\\]/.test(resolved.pathname)) return location.origin + resolved.pathname.slice(0, 240);
    } catch (error) { /* Use the current public catalog page. */ }
    return location.origin + location.pathname;
  };
  const configured = Boolean(config.apiBase && config.turnstileSiteKey && !String(config.turnstileSiteKey).startsWith('REPLACE_'));

  const renderTurnstile = () => {
    if (!window.turnstile || widgetId !== null || !turnstileMount) return false;
    widgetId = window.turnstile.render(turnstileMount, {
      sitekey: config.turnstileSiteKey,
      action: 'oem_catalog_download',
      size: 'flexible',
      callback: () => {
        if (message.dataset.state === 'error' && message.textContent === strings.turnstile) setStatus('');
      }
    });
    return true;
  };

  resetStartedAt();
  if (!configured) {
    button.disabled = true;
    setStatus(strings.setup, 'setup');
  } else if (!renderTurnstile()) {
    const poll = window.setInterval(() => {
      if (renderTurnstile()) window.clearInterval(poll);
    }, 250);
    window.setTimeout(() => window.clearInterval(poll), 60000);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!configured) return setStatus(strings.setup, 'error');
    if (!form.checkValidity() || (!laboratoryCatalog && !selectedInterests().length)) {
      form.reportValidity();
      return setStatus(strings.invalid_submission, 'error');
    }
    const whatsapp = form.elements.whatsapp;
    if (whatsapp && (whatsapp.required || whatsapp.value.trim()) && !plausibleWhatsApp(whatsapp.value)) {
      form.elements.whatsapp.setCustomValidity(strings.invalid_whatsapp);
      form.elements.whatsapp.reportValidity();
      form.elements.whatsapp.setCustomValidity('');
      return setStatus(strings.invalid_whatsapp, 'error');
    }
    const widgetToken = widgetId === null || !window.turnstile ? '' : window.turnstile.getResponse(widgetId);
    const turnstileToken = widgetToken || form.querySelector('input[name="cf-turnstile-response"]')?.value || '';
    if (!turnstileToken) {
      renderTurnstile();
      turnstileMount?.scrollIntoView({ block: 'center' });
      return setStatus(strings.turnstile, 'error');
    }

    const data = new FormData(form);
    const params = new URLSearchParams(location.search);
    const attribution = firstTouch();
    const payload = {
      submissionId,
      catalogId: form.dataset.catalogId,
      locale,
      sourcePage: sourcePage(),
      firstLandingPage: attribution.landingPage || location.pathname,
      referrerDomain: attribution.referrerDomain || '',
      name: data.get('name'),
      company: data.get('company'),
      companyWebsite: data.get('companyWebsite'),
      specificProduct: data.get('specificProduct'),
      email: data.get('email'),
      whatsapp: data.get('whatsapp'),
      country: data.get('country'),
      buyerType: data.get('buyerType'),
      interests: selectedInterests(),
      estimatedQuantity: data.get('estimatedQuantity'),
      message: window.YuchenJourney ? window.YuchenJourney.message(data.get('message')) : data.get('message'),
      consent: data.get('consent') === 'yes',
      website: data.get('website'),
      formStartedAt: Number(data.get('formStartedAt')),
      turnstileToken,
      utmSource: params.get('utm_source') || attribution.utmSource || '',
      utmMedium: params.get('utm_medium') || attribution.utmMedium || '',
      utmCampaign: params.get('utm_campaign') || attribution.utmCampaign || '',
      utmTerm: params.get('utm_term') || attribution.utmTerm || '',
      utmContent: params.get('utm_content') || attribution.utmContent || ''
    };

    button.disabled = true;
    setStatus(strings.sending, 'progress');
    try {
      const response = await fetch(`${config.apiBase}/v1/catalog/oem-products/download`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/pdf' },
        body: JSON.stringify(payload),
        cache: 'no-store'
      });
      if (!response.ok) {
        const problem = await response.json().catch(() => ({}));
        throw new Error(problem.code || 'network');
      }
      setStatus(strings.fetching, 'progress');
      const contentType = String(response.headers.get('content-type') || '').toLowerCase();
      const receipt = response.headers.get('x-catalog-receipt') || '';
      const blob = await response.blob();
      if (!(response.headers.get('content-disposition') || '').endsWith('filename="Yuchen_Laboratory_Water_Treatment_Catalog_2026_'+locale+'.pdf"')) throw new Error('catalog_unavailable');
      if (!contentType.includes('application/pdf') || !blob.size || !receipt) throw new Error('catalog_unavailable');

      const expectedHashes = {"da": "150219a461259b8508952a6737f18a92bd9e7ff58457b518aad00a8abcd45b92"};
      const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
      const actualHash = Array.from(new Uint8Array(digest), n=>n.toString(16).padStart(2,'0')).join('');
      if (actualHash !== expectedHashes[locale]) throw new Error('catalog_unavailable');
      document.dispatchEvent(new CustomEvent('yuchen:catalog-submit-success', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));
      document.dispatchEvent(new CustomEvent('yuchen:catalog-pdf-verified', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = form.dataset.downloadFilename || (laboratoryCatalog
        ? `Yuchen_Laboratory_Water_Treatment_Catalog_2026_${locale}.pdf`
        : 'Yuchen_Water_OEM_Product_Catalog_2026.pdf');
      document.body.appendChild(link);
      link.click();
      document.dispatchEvent(new CustomEvent('yuchen:catalog-download-started', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));

      link.remove();
      if (retryLink) {
        if (retryUrl) URL.revokeObjectURL(retryUrl);
        retryUrl = objectUrl;
        retryLink.href = objectUrl;
        retryLink.download = link.download;
        retryLink.hidden = false;
      } else {
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
      }
      const receiptPayload = { submissionId, catalogId: form.dataset.catalogId, receipt };
      if (window.YuchenDownloadReceipts) window.YuchenDownloadReceipts.report({ apiBase: config.apiBase, payload: receiptPayload });
      else fetch(`${config.apiBase}/v1/catalog/download-events`, { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(receiptPayload), cache:'no-store', keepalive:true }).catch(() => {});
      document.dispatchEvent(new CustomEvent('yuchen:catalog-download-complete', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));
      setStatus(laboratoryCatalog && form.dataset.downloadSuccess || strings.done, 'success');
      form.reset();
      submissionId = crypto.randomUUID();
      resetStartedAt();
      if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId);
    } catch (error) {
      setStatus(strings[error.message] || strings.network, 'error');
      if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId);
    } finally {
      button.disabled = false;
    }
  });
})();
