'use strict';
// Countdown, and choosing a book in the arcade.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const [y, m, d] = document.body.dataset.release.split('-').map(Number);
  const end = new Date(y, m - 1, d).getTime(), start = end - 12 * 864e5; // the reader's own midnight
  const out = Object.fromEntries($$('[data-u]').map(b => [b.dataset.u, b]));
  const total = $$('.arch').length, closed = $$('.arch.closed').length;
  let timer;
  const tick = () => {
    const left = end - Date.now();
    // Colour climbs up the unfinished drawings as the date gets closer.
    document.body.style.setProperty('--built', `${Math.round(Math.min(.86, Math.max(.12, 1 - left / (end - start))) * 100)}%`);
    if (left <= 0) {
      clearInterval(timer);
      $('.digits').hidden = true;
      $('#count-label').textContent = closed ? `${total - closed} of ${total} books open. The rest open here as each one is finished.` : 'The full library is open.';
      return;
    }
    const s = Math.floor(left / 1000), v = {days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60};
    for (const k in v) { const t = k === 'days' ? String(v[k]) : String(v[k]).padStart(2, '0'); if (out[k].textContent !== t) out[k].textContent = t; }
  };
  tick(); timer = setInterval(tick, 1000);

  const arches = $$('.arch'), plates = $$('.plate'), hall = $('.arcade');
  const pick = (n, move) => {
    arches.forEach(a => { const on = +a.dataset.n === n; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    plates.forEach(p => p.classList.toggle('on', p.id === `book-${n}`));
    const a = arches[n - 1];
    if (move && hall.scrollWidth > hall.clientWidth) hall.scrollTo({left: a.offsetLeft - 40, behavior: 'smooth'});
  };
  document.body.classList.add('ready');
  const fromHash = () => { const n = +(location.hash.match(/^#book-(\d+)$/) || [])[1]; return n >= 1 && n <= total ? n : 0; };
  pick(fromHash() || 1);
  arches.forEach(a => a.addEventListener('click', e => {
    if (a.classList.contains('on') && a.classList.contains('open')) return; // second press opens the book
    e.preventDefault(); pick(+a.dataset.n, true);
  }));
  $$('.bars a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); pick(+a.dataset.n, true); $('.arcade').scrollIntoView({behavior: 'smooth', block: 'start'}); }));
  addEventListener('hashchange', () => fromHash() && pick(fromHash(), true));
}
