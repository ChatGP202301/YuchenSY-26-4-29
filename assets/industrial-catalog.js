(() => {
  const root = document.getElementById('industrial-catalog');
  if (!root || root.querySelector('form')) return;
  const locale = document.body.dataset.industrialLang;
  const translations = window.industrialLabels || {};
  if (!translations[locale]) return;
  const t = translations[locale].split('|');
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = new URL('industrial-catalog.css', document.currentScript.src);
  document.head.append(sheet);
  const field = (label, name, max, required = false, attrs = '') =>
    `<label>${label}${required ? ' *' : ''}<input name="${name}" maxlength="${max}" ${required ? 'required' : ''} ${attrs}></label>`;
  const select = (idx, name, values) => `<label>${t[idx]} *<select name="${name}" required><option value=""></option>${values.map((v,i)=>`<option value="${v}">${t[idx+i+1]}</option>`).join('')}</select></label>`;
  root.innerHTML = `<h2>${t[0]}</h2><form method="post">
    ${field(t[1],'name',120,true,'autocomplete="name"')}
    ${field(t[2],'company',160,true,'autocomplete="organization"')}
    ${field(t[3],'email',254,true,'type="email" autocomplete="email" dir="ltr"')}
    ${field('WhatsApp','whatsapp',26,true,'type="tel" dir="ltr" autocomplete="tel" placeholder="+1 202 555 0100"')}
    ${field(t[4],'country',100,true,'autocomplete="country-name"')}
    ${select(5,'buyerType',['distributor','brand','wholesaler','contractor','other'])}
    ${select(11,'interest',['cartridges','bags','components','all'])}
    ${field(t[16],'model',96)}${field(t[17],'length',38)}${field(t[18]+' (μm)','micron',38)}
    ${field(t[19],'estimatedQuantity',120)}${field(t[20],'application',500)}
    <label class="wide">${t[21]}<textarea name="message" maxlength="1900"></textarea></label>
    <label class="wide"><input type="checkbox" name="oem"> OEM</label>
    <label class="wide"><input type="checkbox" name="consent" required> ${t[22]} *</label>
    <input hidden name="website" autocomplete="off" tabindex="-1">
    <div class="wide" data-verify></div><button class="wide" type="submit">${t[23]}</button>
    <div class="wide" role="status"></div><a hidden class="wide">${t[26]}</a></form>`;
  const form = root.querySelector('form');
  // Keep telephone and email constraints aligned with the catalog Worker.
  const phone = form.elements.namedItem('whatsapp');
  phone.pattern = String.raw`\+(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)[0-9][0-9\s\(\).\-]{6,24}`;
  phone.title = '+86 199 0831 1885';
  form.elements.namedItem('email').pattern = String.raw`[^@\s]+@[^@\s]+\.[^@\s]+`;
  for (const key of ['name', 'company', 'country']) {
    form.elements.namedItem(key).pattern = String.raw`.*\S.*`;
  }
  const config = window.YUCHEN_CATALOG_CONFIG || {};
  const status = form.querySelector('[role=status]');
  const link = form.querySelector('a');
  const btn = form.querySelector('button');
  const catalogId = 'industrial-filtration-' + locale;
  let widget, started = Date.now(), submissionId;
  const render = () => {
    if (!window.turnstile || !config.turnstileSiteKey) return;
    widget = window.turnstile.render(root.querySelector('[data-verify]'), {
      sitekey:config.turnstileSiteKey, action:'oem_catalog_download', size:'flexible', language:'auto'
    });
  };
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-industrial-model]');
    if (!trigger) return;
    const d = trigger.dataset;
    for (const key of ['model','length','micron']) form.elements.namedItem(key).value = (key === 'model' ? d.industrialModel : d[key]) || '';
    form.elements.interest.value = /^YW-B[PN]/.test(d.industrialModel) ? 'bags' : /^YW-(SC|HIC|HOC|HEC)/.test(d.industrialModel) ? 'components' : 'cartridges';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (btn.disabled) return;
    const token = widget && window.turnstile.getResponse(widget);
    if (!config.apiBase || !widget) { status.textContent = t[25]; return; }
    if (!token) { status.textContent = t[24]; return; }
    const data = Object.fromEntries(new FormData(form));
    submissionId ||= crypto.randomUUID();
    const payload = {
      ...data, submissionId, catalogId, locale, formStartedAt:started, turnstileToken:token,
      consent: !!data.consent, interests:[data.interest], sourcePage:location.origin+location.pathname,
      specificProduct:[data.model,data.length && 'L: '+data.length,data.micron && 'µm: '+data.micron].filter(Boolean).join(' / '),
      message:[data.oem && 'OEM',data.message].filter(Boolean).join('\n')
    };
    btn.disabled = true;
    status.textContent = '…';
    link.hidden = true;
    try {
      const post = (endpoint, body) => fetch((location.origin === 'https://www.yuchensy.com' ? location.origin : config.apiBase) + endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),cache:'no-store'});
      const response = await post('/v1/catalog/oem-products/download',payload);
      const receipt = response.headers.get('x-catalog-receipt');
      if (!response.ok || !receipt || !response.headers.get('content-type')?.includes('application/pdf')) throw Error();
      const file = await response.blob();
      if (!file.size) throw Error();
      if (link.href) URL.revokeObjectURL(link.href);
      link.href = URL.createObjectURL(file);
      link.download = catalogId+'.pdf';
      link.hidden = false;
      link.click();
      post('/v1/catalog/download-events',{submissionId,catalogId,receipt}).catch(()=>{});
      submissionId = null;
      started = Date.now();
      status.textContent = '';
    } catch { status.textContent = t[25]; }
    finally { btn.disabled = false; window.turnstile.reset(widget); }
  });
  if (window.turnstile) render();
  else {
    let script = document.querySelector('script[src*="challenges.cloudflare.com/turnstile/"]');
    const fresh = !script;
    script ||= document.createElement('script');
    script.addEventListener('load',render);
    script.addEventListener('error',()=>{status.textContent=t[25]});
    if (fresh) {
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      document.head.append(script);
    }
  }
})();
