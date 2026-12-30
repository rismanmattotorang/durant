'use strict';
// The reader chooses up to three lamps. The choice stays in this browser.
(() => {
  const $$ = s => [...document.querySelectorAll(s)], $ = s => document.querySelector(s), key = 'durant-lamps', all = $$('[data-light]');
  let on = []; try { on = (JSON.parse(localStorage.getItem(key)) || []).filter(k => all.some(b => b.dataset.light === k)).slice(0, 3); } catch {}
  const draw = () => {
    all.forEach(b => { const v = on.includes(b.dataset.light); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Lit. Put it out' : on.length === 3 ? 'Light this in place of the oldest' : 'Keep this one lit'; });
    $$('[data-lamp]').forEach(g => g.classList.toggle('lit', on.includes(g.dataset.lamp)));
    $('.row').classList.toggle('all', !on.length); // before any choice the whole row is lit
    $('#none').hidden = on.length > 0; $('#print').hidden = !on.length;
    $('#mine').replaceChildren(...on.map(k => { const a = document.getElementById(k), li = document.createElement('li'); for (const [t, s] of [['strong', 'h3'], ['span', 'header p'], ['p', '.week dd']]) { const e = document.createElement(t); e.textContent = a.querySelector(s).textContent; li.append(e); } return li; }));
  };
  all.forEach(b => { b.hidden = false; b.addEventListener('click', () => { const k = b.dataset.light; on = on.includes(k) ? on.filter(x => x !== k) : [...on, k].slice(-3); try { localStorage.setItem(key, JSON.stringify(on)); } catch {} draw(); }); });
  $('#print').addEventListener('click', () => print());
  draw();
})();
