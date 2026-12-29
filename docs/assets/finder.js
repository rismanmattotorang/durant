'use strict';
// Search across every open book. The index is written by tools/build.mjs and loads on first use.
{
  const base = document.currentScript.src.replace(/assets\/finder\.js.*$/, ''), openers = document.querySelectorAll('[data-find]');
  const box = document.createElement('dialog');
  box.id = 'finder'; box.setAttribute('aria-label', 'Search the library');
  box.innerHTML = `<form method="dialog"><label for="find-q">Search the library</label><div class="find-row"><input id="find-q" type="search" autocomplete="off" spellcheck="false" placeholder="Try Socrates, zero or gears" role="combobox" aria-expanded="true" aria-controls="find-list" aria-autocomplete="list"><button type="submit" aria-label="Close search">Close</button></div></form><p class="find-say" role="status"></p><div id="find-list" role="listbox" aria-label="Results"></div>`;
  document.body.append(box);
  const q = box.querySelector('input'), list = box.querySelector('#find-list'), say = box.querySelector('.find-say');
  let index, at = 0, hits = [];
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase();
  const esc = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const load = async () => index ||= (await (await fetch(base + 'assets/finder.json')).json()).map(([kind, title, where, url, field, words]) => ({kind, title, where, url, field, t: plain(title), w: plain(words)}));
  const score = (e, terms) => { let s = 0; for (const k of terms) { const i = e.t.indexOf(k), j = e.w.indexOf(k); if (i < 0 && j < 0) return 0; s += i === 0 ? 9 : i > 0 && /\W/.test(e.t[i - 1]) ? 7 : i > 0 ? 3 : j === 0 || /\W/.test(e.w[j - 1]) ? 2 : .5; } return s + (e.kind === 'Chapter' ? .6 : e.kind === 'Book' ? .8 : 0); };
  const mark = i => { at = Math.max(0, Math.min(hits.length - 1, i)); [...list.children].forEach((a, k) => { a.setAttribute('aria-selected', k === at); if (k === at) { q.setAttribute('aria-activedescendant', a.id); a.scrollIntoView({block: 'nearest'}); } }); };
  const draw = () => {
    const terms = plain(q.value).split(/\s+/).filter(Boolean);
    hits = terms.length ? index.map(e => [score(e, terms), e]).filter(h => h[0]).sort((a, b) => b[0] - a[0]).slice(0, 9).map(h => h[1]) : index.filter(e => e.kind === 'Book');
    say.textContent = !terms.length ? 'Books' : hits.length ? `${hits.length === 9 ? 'Best nine' : hits.length} ${hits.length === 1 ? 'result' : 'results'}` : 'Nothing by that name yet. Try a place, a person or an idea.';
    list.innerHTML = hits.map((e, i) => `<a role="option" id="find-${i}" tabindex="-1" href="${base + e.url}" style="--field:${e.field}"><i></i><strong>${esc(e.title)}</strong><span>${e.kind === 'Book' ? '' : e.kind + ', '}${esc(e.where)}</span></a>`).join('');
    mark(0);
  };
  const open = async () => { if (box.open) return; box.showModal(); q.value = ''; q.focus(); try { await load(); draw(); } catch { say.textContent = 'Search could not load. Check your connection and try again.'; } };
  openers.forEach(b => { b.hidden = false; b.addEventListener('click', open); });
  q.addEventListener('input', () => index && draw());
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(at + (e.key === 'ArrowDown' ? 1 : -1)); }
    if (e.key === 'Enter') { e.preventDefault(); list.children[at]?.click(); }
    if (e.key === 'Escape') { e.preventDefault(); box.close(); } // a search box would otherwise clear itself first and stay open
  });
  list.addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey ? e.key.toLowerCase() === 'k' : e.key === '/' && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); open(); }
  }, true);
}
