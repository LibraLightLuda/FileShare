// Install locally on each service. Configure the collector origin and repository key.
const endpoint = 'https://apphub-analytics.chrcra.workers.dev';
const service = 'libralightluda/fileshare';
const site = new URL('https://libralightluda.github.io/FileShare/');

if (location.origin === site.origin
    && (location.pathname === site.pathname.slice(0, -1) || location.pathname.startsWith(site.pathname))) {
  const record = () => {
    if (document.prerendering || document.visibilityState !== 'visible') return;
    document.removeEventListener('prerenderingchange', record);
    document.removeEventListener('visibilitychange', record);
    fetch(endpoint + '/visit/' + service, {
      method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true, referrerPolicy: 'no-referrer'
    }).catch(() => {});
  };
  document.addEventListener('prerenderingchange', record);
  document.addEventListener('visibilitychange', record);
  record();
}
