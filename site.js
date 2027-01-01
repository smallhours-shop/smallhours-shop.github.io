// Counts visits and shop clicks only. No cookies, no personal data.
(() => {
  const send = event => fetch('https://desk.deertreetppppp-f7f.workers.dev/hit', { method: 'POST', keepalive: true, body: JSON.stringify({
    event, page: location.pathname, ref: new URLSearchParams(location.search).get('from') || (document.referrer ? new URL(document.referrer).hostname : 'direct') }) }).catch(() => {});
  send('view');
  // Keep the first source (?from=) when a visitor goes on to the editor.
  const from = new URLSearchParams(location.search).get('from');
  if (from) for (const a of document.querySelectorAll('a[href*="from=valentine-page"]')) a.href = a.href.replace('from=valentine-page', 'from=' + encodeURIComponent(from));
  addEventListener('click', e => { if (e.target.closest?.('a[href*="gumroad.com"]')) send('buy'); });
})();
