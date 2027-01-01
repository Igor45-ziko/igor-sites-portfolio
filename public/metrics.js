// The approved counter and consent handler will set window.portfolioCounter after ym init.
(() => {
  function goal(name) {
    const id = window.portfolioCounter;
    if (location.hostname === 'igor45-ziko.github.io' && Number.isSafeInteger(id) && id > 0 && typeof window.ym === 'function')
      window.ym(id, 'reachGoal', name);
  }
  window.addEventListener('email_copied', () => goal('email_copied'));
  document.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    const a = event.target.closest('a[href]');
    if (!a) return;
    if (a.protocol === 'mailto:') goal('email_click');
    else if (a.hostname === 'kwork.ru') goal('kwork_click');
    else if (a.pathname.endsWith('/portfolio-igor.pdf')) goal('pdf_click');
    else if (a.pathname.includes('/works/')) goal('demo_click');
    else if (a.pathname.includes('/services/')) goal('service_click');
  });
})();
