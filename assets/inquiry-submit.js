(() => {
    const config = document.currentScript.dataset;
    const forms = [...document.querySelectorAll('form[data-inquiry-cutover]')];
    if (!forms.length) return;
    const states = new WeakMap();
    function renderWidgets() {
        if (!window.turnstile) return false;
        for (const form of forms) {
            const state = states.get(form);
            if (state.widgetId !== null) continue;
            const widget = document.createElement('div');
            form.querySelector('[type="submit"]').before(widget);
            state.widgetId = window.turnstile.render(widget, {
                sitekey: config.sitekey,
                action: 'product_inquiry',
                callback: token => { state.token = token; },
                'expired-callback': () => { state.token = ''; },
                'error-callback': code => {
                    state.token = '';
                    widget.textContent = 'Verification unavailable (' + code + '). Please contact expresswater025@gmail.com.';
                },
            });
        }
        return true;
    }

    const params = new URLSearchParams(location.search);
    for (const form of forms) {
        const product = form.elements.namedItem('product');
        if (product && !product.value) {
            product.value = (params.get('product') || params.get('product_id') || '').slice(0, 180);
        }
        const state = { id: null, widgetId: null, sending: false };
        states.set(form, state);
        form.addEventListener('submit', async event => {
            event.preventDefault();
            event.stopPropagation();
            if (state.sending || !form.reportValidity()) return;
            const error = form.querySelector('.form-error');
            const success = form.querySelector('.form-success');
            const button = form.querySelector('[type="submit"]');
            const pendingText = 'Please complete the anti-spam check and submit again.';
            if (error) {
                error.hidden = true;
                error.setAttribute('role', 'alert');
            }
            const payload = new FormData(form);
            const responseToken = state.widgetId !== null && window.turnstile?.getResponse(state.widgetId);
            if (responseToken || state.token) payload.set('cf-turnstile-response', responseToken || state.token);
            if (!payload.get('cf-turnstile-response')) {
                if (error) {
                    error.textContent = state.widgetId === null ? 'Verification unavailable. Please contact expresswater025@gmail.com.' : pendingText;
                    error.hidden = false;
                }
                return;
            }
            state.id ||= crypto.randomUUID();
            payload.set('Submission ID', state.id);
            const source = params.get('source_page');
            try {
                if (source && !payload.get('Source Product Page')) {
                    const sourceUrl = new URL(source, location.href);
                    if (sourceUrl.origin === location.origin) payload.set('Source Product Page', sourceUrl.href);
                }
            } catch {
                // An invalid source hint does not prevent submission.
            }
            state.sending = true;
            button.disabled = true;
            try {
                const response = await fetch(config.endpoint, {
                    method: 'POST', body: payload, signal: AbortSignal.timeout(15000),
                });
                const result = await response.json();
                if (!response.ok || result.success !== true) throw new Error();
                if (success) success.hidden = false;
                form.reset();
                state.id = null;
            } catch {
                if (error) {
                    error.textContent = 'We could not confirm receipt. Retry the same inquiry or contact sales by email or WhatsApp.';
                    error.hidden = false;
                }
            } finally {
                state.token = '';
                state.sending = false;
                button.disabled = false;
                if (state.widgetId !== null) window.turnstile.reset(state.widgetId);
            }
        }, true);
    }
    if (!renderWidgets()) {
        const poll = setInterval(() => { if (renderWidgets()) clearInterval(poll); }, 250);
        setTimeout(() => clearInterval(poll), 30000);
    }
})();
