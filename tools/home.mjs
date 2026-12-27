// The home page: eleven alcoves, one per volume, and a countdown to the release date.
const span = {1: [-3500, 1935], 2: [-2700, -146], 3: [-800, 325], 4: [325, 1300], 5: [1304, 1576], 6: [1300, 1564], 7: [1558, 1648], 8: [1648, 1715], 9: [1715, 1756], 10: [1712, 1789], 11: [1789, 1815]};
// Recent centuries get more room, because seven of the eleven volumes cover them.
const x = y => +(100 - Math.sqrt((1950 - y) / 5450) * 100).toFixed(2);
const yr = y => y < 0 ? `${-y} BC` : y < 1000 ? `AD ${y}` : y;

export const homePage = ({head, volumes, release, emblem, repo, book}) => {
  const day = new Date(release + 'T00:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  const scenes = book.chapters.reduce((n, c) => n + c.scenes.length, 0) + 2;
  return head('The Story of Civilization, an interactive library', `Will and Ariel Durant’s eleven volumes, retold as animated, interactive books. Book 1 is open. The full library opens on ${day}.`, '', 'cover.png')
    .replace('</head>', '<link rel="stylesheet" href="assets/home.css">\n</head>') + `
<body class="home" data-release="${release}">
<a class="skip" href="#hall">Skip to the books</a>
<main>
<header class="hall">
  <div class="wrap head">
    <div>
      <h1>The Story of Civilization</h1>
      <p>Will and Ariel Durant spent forty years writing eleven volumes on how people learned to live together. This library retells them as animated books you can touch, and follows each idea on to the age of AI.</p>
      <p class="acts"><a class="btn" href="book-1/">Read Book 1 now</a><a class="btn quiet" href="release.ics" download>Remind me on ${day.replace(/ \d+$/, '')}</a></p>
    </div>
    <div class="count" id="count">
      <p id="count-label">The full library opens on ${day}</p>
      <div class="digits" role="timer" aria-live="off">${['days', 'hours', 'minutes', 'seconds'].map(u => `<span><b data-u="${u}">–</b>${u}</span>`).join('')}</div>
    </div>
  </div>
  <div class="arcade" id="hall" role="group" aria-label="The eleven books">${volumes.map(v => `
    <a class="arch ${v.path ? 'open' : 'closed'}" href="${v.path || `#book-${v.n}`}" data-n="${v.n}" style="--field:${v.field};--k:${v.n}" aria-label="Book ${v.n}, ${v.title}, ${v.path ? 'open now' : 'in preparation'}">
      <span class="niche">${v.path ? '' : emblem(v.n, 'plan')}${emblem(v.n, 'built')}</span><span class="n">${v.n}</span><span class="name">${v.title}</span>
    </a>`).join('')}
  </div>
</header>
<section class="plates" aria-live="polite"><div class="wrap">${volumes.map(v => `
  <article class="plate" id="book-${v.n}" style="--field:${v.field}">
    <div><p class="when">Book ${v.n} · ${v.span}</p><h2>${v.title}</h2></div>
    <div><p class="tease">${v.teaser}</p><p class="topics">${v.topics.map(t => `<span>${t}</span>`).join('')}</p>
    <p class="state">${v.path ? `<a class="btn" href="${v.path}">Open Book ${v.n}</a>` : '<span class="soon">In preparation</span>'}<span>First published ${v.year}</span></p></div>
  </article>`).join('')}
</div></section>
<section class="band inside"><div class="wrap">
  <header class="intro"><h2>Books that move when you do</h2><p>Book 1 has ${book.chapters.length} chapters and ${scenes} interactive scenes. Every chapter ends by asking what its idea means for AI, and what it might mean if we ever hear from someone else.</p></header>
  <div class="looks">
    <a href="book-1/#scene-law"><img src="media/readme/card-law.webp" alt="Hammurabi’s scales tipping as the rank of the injured person changes" loading="lazy" width="880" height="620"><strong>Weigh a case under Hammurabi</strong></a>
    <a href="book-1/#scene-print"><img src="media/readme/card-print.webp" alt="A Japanese woodblock print building up colour by colour" loading="lazy" width="880" height="620"><strong>Pull a woodblock print</strong></a>
    <a href="book-1/#scene-signal"><img src="media/readme/card-signal.webp" alt="A drifting signal standing out of radio noise" loading="lazy" width="880" height="620"><strong>Search noise for a signal</strong></a>
  </div>
</div></section>
<section class="band line"><div class="wrap">
  <header class="intro"><h2>Eleven books on one line of time</h2><p>The books grow shorter in years and richer in detail as they near our own day. The scale here is stretched toward the present so the later books stay readable.</p></header>
  <ol class="bars">${volumes.map(v => { const [a, b] = span[v.n], left = x(b) > 62; return `
    <li><a href="${v.path || `#book-${v.n}`}" data-n="${v.n}" style="--field:${v.field};--a:${x(a)}%;--w:${(x(b) - x(a)).toFixed(2)}%" class="${left ? 'left' : 'right'}" title="${yr(a)} to ${yr(b)}"><i></i><span>${v.n}. ${v.title}</span></a></li>`; }).join('')}
  </ol>
  <div class="axis" aria-hidden="true">${[-3000, -1500, -500, 500, 1300, 1700, 1935].map(y => `<span style="left:${x(y)}%">${yr(y)}</span>`).join('')}</div>
</div></section>
</main>
<footer class="band end"><div class="wrap"><p><a href="paper/">The design paper</a></p><p><a href="${repo}">Source on GitHub</a></p><p>An independent study guide in original words. Not affiliated with the Durant estate or the publisher.</p></div></footer>
<script src="assets/home.js"></script>
</body>
</html>
`;
};
