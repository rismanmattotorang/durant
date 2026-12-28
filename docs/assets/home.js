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
  // Pick up where the reader stopped, and tick the chapters whose question they have answered.
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const last = read('durant-last'), spot = last && $(`[data-c="${+last.n}/${String(last.id).replace(/[^a-z0-9-]/g, '')}"]`);
  if (spot) { const b = $('#start'); b.href = spot.getAttribute('href'); b.textContent = `Continue: Book ${+last.n}, ${spot.textContent.replace(/^\d+/, '')}`; spot.classList.add('here'); }
  $$('.done-so-far').forEach(e => { const got = read(`durant-book-${e.dataset.book}`) || []; if (!got.length) return; e.hidden = false; e.textContent = `${got.length} of ${e.dataset.of} questions answered`; got.forEach(id => { const a = $$('.toc a').find(a => a.dataset.c === `${e.dataset.book}/${id}`); if (a) { a.classList.add('done'); a.title = 'Question answered'; } }); });
  pick(fromHash() || (spot ? +last.n : 1), !!spot);
  arches.forEach(a => a.addEventListener('click', e => {
    if (a.classList.contains('on') && a.classList.contains('open')) return; // second press opens the book
    e.preventDefault(); pick(+a.dataset.n, true);
  }));
  $$('.bars a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); pick(+a.dataset.n, true); $('.arcade').scrollIntoView({behavior: 'smooth', block: 'start'}); }));
  hall.addEventListener('keydown', e => {
    const d = {ArrowRight: 1, ArrowLeft: -1}[e.key], i = arches.indexOf(document.activeElement);
    if (d && arches[i + d]) { e.preventDefault(); arches[i + d].focus(); pick(i + d + 1, true); }
  });

  // One idea at a time.
  const tabs = $$('[role=tab]'), panels = $$('.path');
  const tab = (i, focus) => { tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; }); panels.forEach((p, k) => p.hidden = k !== i); if (focus) { tabs[i].focus(); } tabs[i].scrollIntoView({block: 'nearest', inline: 'nearest'}); };
  $('.path-tabs').hidden = false;
  panels.forEach((p, k) => { p.hidden = k > 0; $$('li', p).forEach((l, i) => l.style.setProperty('--k', i)); });
  tabs.forEach((t, i) => { t.onclick = () => tab(i); t.onkeydown = e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); tab((i + d + tabs.length) % tabs.length, true); } }; });
  new IntersectionObserver((seen, o) => { const e = seen.at(-1); if (e.isIntersecting) { e.target.classList.add('go'); o.disconnect(); } }, {threshold: .3}).observe($('.paths'));

  // The bar shows which part of the page you are in.
  const links = $$('.site li a'), parts = links.map(a => $(a.getAttribute('href')));
  const spy = () => { const y = innerHeight * .4; let k = -1; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < y) k = i; }); links.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', spy, {passive: true}); spy();
  addEventListener('hashchange', () => { if (fromHash()) { pick(fromHash(), true); hall.scrollIntoView({block: 'start'}); } });
}
