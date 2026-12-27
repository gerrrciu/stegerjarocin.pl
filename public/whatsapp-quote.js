(() => {
  const panel = document.querySelector('#quote-fields');
  const links = [...document.querySelectorAll('a[data-quote-link]')];
  if (!panel || !links.length) return;
  const fields = [...panel.querySelectorAll('[data-quote-label]')];
  const base = new URL(links[0].href);
  const intro = base.searchParams.get('text');
  if (base.origin !== 'https://wa.me' || !intro) return;

  // Build the message locally, without storing or submitting field values.
  const update = () => {
    const lines = fields.flatMap(field => {
      const value = field.value.trim();
      return value ? [field.dataset.quoteLabel + ': ' + value] : [];
    });
    const url = new URL(base);
    url.searchParams.set('text', [intro, ...lines].join('\n'));
    for (const link of links) link.href = url.href;
  };

  panel.addEventListener('input', update);
  panel.addEventListener('change', update);
  for (const link of links) {
    // Capture late autofill changes before following the actual link.
    link.addEventListener('click', update, { capture: true });
    link.addEventListener('auxclick', update, { capture: true });
  }
  window.addEventListener('pageshow', update);
  update();
  panel.hidden = false;
})();
