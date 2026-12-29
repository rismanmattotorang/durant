'use strict';
// Countdown, and choosing a book in the arcade.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const [y, m, d] = document.body.dataset.release.split('-').map(Number), asked = new URLSearchParams(location.search).get('preview');
  // The reader's own midnight. ?preview shows the last twelve seconds now, and ?preview=open the day after.
  const end = asked === 'open' ? Date.now() - 1 : asked !== null ? Date.now() + 12999 : new Date(y, m - 1, d).getTime(), start = new Date(y, m - 1, d - 12).getTime();
  const out = Object.fromEntries($$('[data-u]').map(b => [b.dataset.u, b]));
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
  const envelope = $('#envelope'), sheet = $('#sheet'), form = $('#line'), nights = $$('[data-night]');
  const day = iso => { const [a, b, c] = iso.split('-').map(Number); return new Date(a, b - 1, c); };
  const lights = all => nights.forEach(n => { const on = all || Date.now() >= day(n.dataset.night); n.classList.toggle('lit', on); $('.shown', n).hidden = !on; $('.dark', n).hidden = on; });
  const mine = () => { const l = read('durant-line'); if (l?.text) { $('#mine').hidden = false; $('#mine').textContent = `On ${new Date(l.at).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})} you wrote to yourself: “${l.text}”`; } };
  const party = () => { if (document.hidden) return document.addEventListener('visibilitychange', party, {once: true}); if (asked === null) keep('durant-party', y); NewYear.play(String(y)); };
  let timer, opened = false;
  // Open the library: the counter stops, the arches light up one by one, and the letter unfolds.
  const open = live => {
    if (opened) return; opened = true; clearTimeout(timer);
    document.body.classList.add('released'); if (live) document.body.classList.add('just-now'); document.body.style.setProperty('--dawn', 1); document.body.style.setProperty('--built', '86%');
    $('.before').hidden = true; $('.after-midnight').hidden = false;
    $('#letter h2').textContent = 'The letter is open'; $('#letter .intro p').textContent = 'And the three questions are still good ones.';
    lights(true); form.hidden = true; envelope.hidden = true; sheet.hidden = false; mine();
    if (live || Date.now() < new Date(y, m - 1, d + 7) && read('durant-party') !== y && asked !== 'open') setTimeout(party, live ? 0 : 700);
  };
  const tick = () => {
    const left = end - Date.now();
    if (left <= 0) return open(timer !== undefined && left > -5000);
    // Colour climbs up the unfinished drawings, and the horizon gets lighter, as the date comes closer.
    const near = Math.max(.12, Math.min(1, 1 - (asked !== null ? 0 : left) / (new Date(y, m - 1, d) - start)));
    document.body.style.setProperty('--built', `${Math.round(Math.min(.86, near) * 100)}%`); document.body.style.setProperty('--dawn', near.toFixed(3));
    const s = Math.floor(left / 1000), v = {days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60};
    for (const k in v) { const t = k === 'days' ? String(v[k]) : String(v[k]).padStart(2, '0'); if (out[k].textContent !== t) { const first = out[k].textContent === '–'; out[k].textContent = t; if (!NewYear.calm && !first) out[k].animate([{transform: 'translateY(-.28em)', opacity: .2}, {transform: 'none', opacity: 1}], {duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)'}); } }
    if (s < 10 && !NewYear.calm) NewYear.count(s + 1);
    if (!v.hours && !v.minutes && !v.seconds) lights();
    timer = setTimeout(tick, left % 1000 + 8);
  };
  $('.count').addEventListener('click', e => { if (e.target.closest('[data-bells]')) NewYear.bells(); if (e.target.closest('[data-again]')) { NewYear.play(String(y)); if (NewYear.calm) NewYear.bells(); } });
  if (end > Date.now()) {
    envelope.hidden = false; sheet.hidden = true; form.hidden = false; lights();
    const say = l => { $('#line-say').textContent = `Sealed: “${l.text}” You can change it until midnight. It stays in this browser.`; $('#line-in').value = l.text; };
    const had = read('durant-line'); if (had?.text) say(had);
    form.addEventListener('submit', e => { e.preventDefault(); const text = $('#line-in').value.trim(); if (!text) return $('#line-in').focus(); const l = {text, at: Date.now()}; keep('durant-line', l); say(l); envelope.classList.remove('press'); void envelope.offsetWidth; envelope.classList.add('press'); });
  }
  tick();

  const arches = $$('.arch'), plates = $$('.plate'), hall = $('.arcade');
  const pick = (n, move) => {
    arches.forEach(a => { const on = +a.dataset.n === n; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    plates.forEach(p => p.classList.toggle('on', p.id === `book-${n}`));
    const a = arches[n - 1];
    if (move && hall.scrollWidth > hall.clientWidth) hall.scrollTo({left: a.offsetLeft - 40, behavior: 'smooth'});
  };
  document.body.classList.add('ready');
  const fromHash = () => { const n = +(location.hash.match(/^#book-(\d+)$/) || [])[1]; return n >= 1 && n <= arches.length ? n : 0; };
  // Pick up where the reader stopped, and tick the chapters whose question they have answered.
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
  // A link such as #path-healing opens that idea.
  const idea = () => { const i = panels.findIndex(p => '#' + p.id === location.hash); if (i >= 0) { tab(i); $('#ideas').scrollIntoView({block: 'start'}); } };
  idea(); addEventListener('hashchange', idea);
  new IntersectionObserver((seen, o) => { const e = seen.at(-1); if (e.isIntersecting) { e.target.classList.add('go'); o.disconnect(); } }, {threshold: .3}).observe($('.paths'));

  // Eight scenes at a time.
  const looks = $$('.looks a'), more = $('#more'), SET = 8; let from = 0;
  const deal = () => { looks.forEach((l, i) => l.hidden = (i - from + looks.length) % looks.length >= SET); $('.looks').scrollLeft = 0; };
  more.hidden = false; more.onclick = () => { from = (from + SET) % looks.length; deal(); }; deal();

  // The bar shows which part of the page you are in.
  const links = $$('.site li a[href^="#"]'), parts = links.map(a => $(a.getAttribute('href')));
  const spy = () => { const y = innerHeight * .4; let k = -1; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < y) k = i; }); links.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', spy, {passive: true}); spy();
  addEventListener('hashchange', () => { if (fromHash()) { pick(fromHash(), true); hall.scrollIntoView({block: 'start'}); } });
}
