// Counts visits, shop clicks and whether a free tool was used at all. No cookies, no personal data, nothing that was typed.
(() => {
  const send = (event, page = location.pathname) => fetch('https://desk.deertreetppppp-f7f.workers.dev/hit', { method: 'POST', keepalive: true, body: JSON.stringify({
    event, page, ref: new URLSearchParams(location.search).get('from') || (document.referrer ? new URL(document.referrer).hostname : 'direct') }) }).catch(() => {});
  send('view');
  // Keep the first source (?from=) when a visitor goes on to the editor.
  const from = new URLSearchParams(location.search).get('from');
  if (from) for (const a of document.querySelectorAll('a[href*="from=valentine-page"]')) a.href = a.href.replace('from=valentine-page', 'from=' + encodeURIComponent(from));
  addEventListener('click', e => { if (e.target.closest?.('a[href*="gumroad.com"]')) send('buy'); });
  // A person moved, touched, scrolled or typed (link checkers only load the page). Once per visit, counted as a view of /real/<page>.
  let real = false;
  for (const t of ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown'])
    addEventListener(t, e => { if (real || !e.isTrusted) return; real = true; send('view', '/real' + location.pathname); }, { passive: true });
  // First real edit, print, copy or download on a free tool, once per visit. Stats only knows view and buy, so it is a view of /used/<page>.
  if (/^\/(puppy-pick-order|puppy-weight-chart|menu-maker|cake-order-form)\.html$/.test(location.pathname)) {
    let used = false;
    const use = e => { if (used || !e.isTrusted) return; used = true; send('view', '/used' + location.pathname); };
    addEventListener('input', use);
    addEventListener('click', e => { if (e.target.closest?.('#print, #copy, #png, #add, #addpaste, .pdf')) use(e); });
  }
})();
