'use strict';
// Six kinds of note hold up one age. Every slip raises a column, and the roof waits for all six.
(() => {
  const all = [...document.querySelectorAll('.notes button')], cols = [...document.querySelectorAll('.col')], roof = document.querySelector('.temple'), say = document.querySelector('.verdict'), whole = say.textContent;
  const draw = () => {
    const on = all.filter(b => b.getAttribute('aria-pressed') === 'true'), left = all.filter(b => !on.includes(b)).map(b => b.querySelector('strong').textContent.toLowerCase());
    cols.forEach((c, i) => c.classList.toggle('down', !on.includes(all[i]))); roof.classList.toggle('open', left.length > 0);
    say.textContent = !on.length ? 'Pick up a slip. What was the year like?' : !left.length ? whole : on.length === 1 ? `With one slip it is ${on[0].dataset.only}. Who is missing?` : `You can see ${on.length} sides of the city. Still missing: ${new Intl.ListFormat('en-GB').format(left)}.`;
  };
  all.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); draw(); }; });
  draw();
})();
