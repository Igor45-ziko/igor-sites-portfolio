(() => {
  const id = 116735746;
  const base = '/igor-sites-portfolio/';
  if (location.hostname !== 'igor45-ziko.github.io' || !location.pathname.startsWith(base)) return;
  if (!/^(?:services\/(?:sites|ads|cards|presentations)\/)?(?:index\.html)?$/.test(location.pathname.slice(base.length))) return;
  const key = 'igor-portfolio:metrika:v1';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  const panel = document.createElement('aside');
  panel.setAttribute('aria-label','Настройки аналитики');
  panel.style.cssText = 'background:#f2f1ec;color:#222;font:14px/1.5 Arial,sans-serif;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:10px 14px';
  const notice = document.createElement('span');
  notice.style.maxWidth='680px';
  notice.textContent='Разрешить Яндекс Метрике использовать cookie для статистики посещений, источников переходов и нажатий? Выбор можно изменить внизу страницы. ';
  const info=document.createElement('a');
  info.textContent='Подробнее';
  info.href='https://yandex.ru/legal/confidential/';
  info.target='_blank';
  info.rel='noopener noreferrer';
  info.style.cssText='color:#222;text-decoration:underline';
  notice.append(info);
  function button(label, fn) {
    const b=document.createElement('button');
    b.type='button';
    b.textContent=label;
    b.style.cssText='border:1px solid #666;background:white;color:#222;padding:9px 14px;border-radius:20px;cursor:pointer;font:inherit';
    b.onclick=fn;
    return b;
  }
  function show() {
    panel.replaceChildren(notice,button('Разрешить',()=>choose('yes')),button('Отказаться',()=>choose('no')));
  }
  function minimize() {
    panel.replaceChildren(button('Настройки аналитики',show));
    document.body.append(panel);
  }
  function choose(value) {
    const active = window.portfolioCounter === id;
    choice=value;
    try { localStorage.setItem(key,value); } catch {}
    minimize();
    if(value==='yes') start();
    else if(active) {
      window.portfolioCounter=undefined;
      window.ym(id,'destruct');
      location.reload();
    }
  }
  function start() {
    if (choice!=='yes'||window.portfolioCounter===id) return;
    const ym=window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};
    ym.l=Date.now();
    const script=document.createElement('script');
    script.async=true;
    script.src='https://mc.yandex.ru/metrika/tag.js?id='+id;
    document.head.append(script);
    const url=new URL(location.origin+location.pathname);
    for(const [k,v] of new URLSearchParams(location.search))
      if(/^utm_(source|medium|campaign|content|term)$/.test(k)) url.searchParams.set(k,v);
    let referrer='';
    try { referrer=new URL(document.referrer).origin+'/'; } catch {}
    ym(id,'init',{ssr:true,clickmap:false,trackLinks:false,webvisor:false,accurateTrackBounce:true,referrer,url:url.href});
    window.portfolioCounter=id;
  }
  if(choice==='yes'||choice==='no'){ minimize(); start(); }
  else { show(); document.body.prepend(panel); }
  window.addEventListener('storage',e=>{
    if(e.key===key && e.newValue!=='yes' && window.portfolioCounter===id) location.reload();
  });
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
