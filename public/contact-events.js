(() => {
  const id = 'G-MCHPWMP98G';
  let started = false;
  function enable() {
    if (started) return;
    window['ga-disable-' + id] = false;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  try {
    if (localStorage.getItem('cookiesAccepted') === 'true') enable();
  } catch {}
  window.addEventListener('steger:accept', enable);
  const settings = document.querySelector('#stats-settings');
  if (settings) {
    const panel = document.querySelector('#stats-panel');
    settings.onclick = () => { panel.hidden = false; };
    try { panel.hidden = !!localStorage.getItem('cookiesAccepted'); } catch {}
    for (const button of panel.querySelectorAll('button')) {
      button.onclick = () => {
        const allowed = button.value === 'true';
        try { localStorage.setItem('cookiesAccepted', String(allowed)); } catch {}
        panel.hidden = true;
        if (allowed) enable();
        else if (started) {
          window['ga-disable-' + id] = true;
          started = false;
        }
      };
    }
  }
  function track(name, source) {
    if (started) window.gtag('event', name, { send_to: id, contact_source: source });
  }
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const source = link.dataset.source || 'kontakt';
    if (link.hostname === 'wa.me') track('whatsapp_click', source);
    if (link.protocol === 'tel:') track('phone_click', source);
  }, true);
  window.addEventListener('steger:sent', () => track('generate_lead', 'formularz'));
})();
