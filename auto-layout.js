/* Use the existing phone shell at the root URL; no device redirect or second data store. */
(() => {
  const phone = window.matchMedia('(max-width: 767px), (max-width: 950px) and (pointer: coarse)').matches;
  if (!phone) return;
  document.body.classList.replace('hn-web','hn-app');
  document.getElementById('header').className='';
  document.getElementById('desktopChrome').disabled=true;
  document.getElementById('site-footer').hidden=true;
})();
