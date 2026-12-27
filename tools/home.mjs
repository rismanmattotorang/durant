// The home page: one alcove per book, and a countdown to the release date.
const span = {1: [-3500, 1935], 2: [-2700, -146], 3: [-800, 325], 4: [325, 1300], 5: [1304, 1576], 6: [1300, 1564], 7: [1558, 1648], 8: [1648, 1715], 9: [1715, 1756], 10: [1712, 1789], 11: [1789, 1815], 12: [1815, 1914], 13: [1914, 1969], 14: [1945, 2012], 15: [2012, 2027]};
import {plans, method} from '../content/after-durant.mjs';
// Recent centuries get more room, because most of the books cover them.
const x = y => +(100 - Math.sqrt((2040 - y) / 5540) * 100).toFixed(2);
const yr = y => y < 0 ? `${-y} BC` : y < 1000 ? `AD ${y}` : y;

export const afterPage = ({head, volumes, emblem, repo}) => head('After 1815: Books 12 to 15', 'Chapter plans for the four books that carry The Story of Civilization from steam to thinking machines, 1815 to December 2026.', '../', 'cover.png')
  .replace('</head>', '<link rel="stylesheet" href="../assets/home.css">\n</head>') + `
<body class="home plans">
<nav class="top" aria-label="Library"><a class="home-link" href="../">The Story of Civilization</a>${volumes.filter(v => v.sources).map(v => `<a href="#book-${v.n}">${v.n}<span>. ${v.title}</span></a>`).join('')}</nav>
<main>
<header class="hall"><div class="wrap head one"><div><h1>After 1815</h1>
<p>Will and Ariel Durant laid down their pen at Waterloo. These four books carry the story to December 2026: industry, science, information, artificial intelligence and the road into space. They are this library’s own work. The Durants did not write or plan them.</p></div></div></header>
<section class="band"><div class="wrap"><header class="intro"><h2>What we learned from Durant</h2><p>Before choosing a single story we asked what makes his books last. We borrow the method, not his voice.</p></header>
<dl class="method">${method.map(([h, t]) => `<div><dt>${h}</dt><dd>${t}</dd></div>`).join('')}</dl></div></section>
${volumes.filter(v => v.sources).map(v => `
<section class="book" id="book-${v.n}" style="--field:${v.field}">
  <header class="band"><div class="wrap">${emblem(v.n)}<p>Book ${v.n} · ${v.span}</p><h2>${v.title}</h2><p class="ask">${plans[v.n].question}</p></div></header>
  <div class="band"><div class="wrap"><ol class="chapters">${plans[v.n].chapters.map(([t, d, s]) => `<li><h3>${t}</h3><small>${d}</small><p>${s}</p></li>`).join('')}</ol>
  <h3 class="built-on">Built on</h3><ul class="refs">${v.sources.map(([t, by, why, url]) => `<li><cite>${url ? `<a href="${url}">${t}</a>` : t}</cite> ${by}. ${why}.</li>`).join('')}</ul></div></div>
</section>`).join('')}
<section class="band about"><div class="wrap cols"><div><h2>Recent events, checked in December 2026</h2><p>Facts from the last year can still change. These are the sources behind them.</p></div><ul>
${[['NASA, Voyager 1 reaches one light-day from Earth', 'https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/?linkId=1041005715'], ['Artemis II', 'https://en.wikipedia.org/wiki/Artemis_II'], ['Starship reaches orbit for the first time', 'https://www.livescience.com/space/space-exploration/spacexs-starship-reaches-orbit-for-the-first-time-then-returns-early-and-blows-up-in-a-fiery-explosion'], ['Space Telescope Science Institute, galaxy MoM-z14', 'https://www.stsci.edu/contents/news-releases/2026/news-2026-107'], ['The Erdős unit distance disproof', 'https://nerdleveltech.com/openai-erdos-unit-distance-conjecture'], ['The 2026 Riemann hypothesis proof and its review', 'https://www.nacionale.com/en/articles/is-riemann-hypothesis-proof-correct-what-mathematicians-say-sutherland-buzzard-lean'], ['International AI Safety Report 2026', 'https://arxiv.org/abs/2602.21012v1']].map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}
</ul></div></section>
</main>
<footer class="band end"><div class="wrap"><p><a href="../">All fifteen books</a></p><p><a href="../book-1/">Read Book 1</a></p><p><a href="${repo}">Source on GitHub</a></p></div></footer>
</body>
</html>
`;

export const homePage = ({head, volumes, release, emblem, repo, book, books}) => {
  const day = new Date(release + 'T00:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  const open = books.map(b => b.n), list = new Intl.ListFormat('en-GB').format(open.map(n => `Book ${n}`));
  const chapters = books.reduce((n, b) => n + b.chapters.length, 0), scenes = books.reduce((n, b) => n + b.chapters.reduce((m, c) => m + c.scenes.length, 2), 0);
  return head('The Story of Civilization, an interactive library', `The whole story of civilization in fifteen animated, interactive books: Will and Ariel Durant’s eleven volumes, and four more that carry it to December 2026. ${list} ${open.length > 1 ? 'are' : 'is'} open. The full library opens on ${day}.`, '', 'cover.png')
    .replace('</head>', '<link rel="stylesheet" href="assets/home.css">\n</head>') + `
<body class="home" data-release="${release}">
<a class="skip" href="#hall">Skip to the books</a>
<main>
<header class="hall">
  <div class="wrap head">
    <div>
      <h1>The Story of Civilization</h1>
      <p>Fifteen animated books you can touch, from the first cities to the age of AI. Eleven follow Will and Ariel Durant. Four new ones carry the story from 1815, where they stopped, to December 2026.</p>
      <p class="acts"><a class="btn" href="book-1/">Start with Book 1</a><a class="btn" href="book-${open.at(-1)}/">Read Book ${open.at(-1)}, new</a><a class="btn quiet" href="release.ics" download>Remind me on ${day.replace(/ \d+$/, '')}</a></p>
    </div>
    <div class="count" id="count">
      <p id="count-label">The full library opens on ${day}</p>
      <div class="digits" role="timer" aria-live="off">${['days', 'hours', 'minutes', 'seconds'].map(u => `<span><b data-u="${u}">–</b>${u}</span>`).join('')}</div>
    </div>
  </div>
  <div class="arcade" id="hall" role="group" aria-label="The fifteen books">${volumes.map(v => `
    <a class="arch ${v.path ? 'open' : 'closed'}${v.sources ? ' more' : ''}" href="${v.path || `#book-${v.n}`}" data-n="${v.n}" style="--field:${v.field};--k:${v.n}" aria-label="Book ${v.n}, ${v.title}, ${v.path ? 'open now' : 'in preparation'}">
      <span class="niche">${v.path ? '' : emblem(v.n, 'plan')}${emblem(v.n, 'built')}</span><span class="n">${v.n}</span><span class="name">${v.title}</span>
    </a>`).join('')}
  </div>
  <div class="ledge"><p><span>Books 1 to 11, after Will and Ariel Durant</span><span>Books 12 to 15, the continuation</span></p></div>
</header>
<section class="plates" aria-live="polite"><div class="wrap">${volumes.map(v => `
  <article class="plate" id="book-${v.n}" style="--field:${v.field}">
    <div><p class="when">Book ${v.n} · ${v.span}</p><h2>${v.title}</h2></div>
    <div><p class="tease">${v.teaser}</p><p class="topics">${v.topics.map(t => `<span>${t}</span>`).join('')}</p>
    <p class="state">${v.path ? `<a class="btn" href="${v.path}">Open Book ${v.n}</a>` : '<span class="soon">In preparation</span>'}${v.sources ? `<a href="after-durant/#book-${v.n}">See its twelve chapters</a>` : ''}<span>${v.sources ? 'Our continuation, not by Durant' : `Durant’s volume first published ${v.year}`}</span></p></div>
  </article>`).join('')}
</div></section>
<section class="band inside"><div class="wrap">
  <header class="intro"><h2>Books that move when you do</h2><p>${list} have ${chapters} chapters and ${scenes} interactive scenes between them. Every chapter ends by asking what its idea means for AI, and what it might mean if we ever hear from someone else.</p></header>
  <div class="looks">
    <a href="book-1/#scene-law"><img src="media/readme/card-law.webp" alt="Hammurabi’s scales tipping as the rank of the injured person changes" loading="lazy" width="880" height="620"><strong>Weigh a case under Hammurabi</strong></a>
    <a href="book-1/#scene-print"><img src="media/readme/card-print.webp" alt="A Japanese woodblock print building up colour by colour" loading="lazy" width="880" height="620"><strong>Pull a woodblock print</strong></a>
    <a href="book-1/#scene-signal"><img src="media/readme/card-signal.webp" alt="A drifting signal standing out of radio noise" loading="lazy" width="880" height="620"><strong>Search noise for a signal</strong></a>
    <a href="book-2/#scene-salamis"><img src="media/readme/card-g-salamis.webp" alt="Greek and Persian ships meeting in the narrow strait of Salamis" loading="lazy" width="880" height="620"><strong>Choose the water at Salamis</strong></a>
    <a href="book-2/#scene-trial"><img src="media/readme/card-g-trial.webp" alt="Bronze ballots of the jurors at the trial of Socrates" loading="lazy" width="880" height="620"><strong>Vote at the trial of Socrates</strong></a>
    <a href="book-2/#scene-earth"><img src="media/readme/card-g-earth.webp" alt="Sunlight, a well and a pillar used to measure the size of the Earth" loading="lazy" width="880" height="620"><strong>Measure the Earth with a shadow</strong></a>
  </div>
</div></section>
<section class="band after" id="after-durant"><div class="wrap">
  <header class="intro"><h2>Where Durant stopped, the story kept going</h2><p>The Durants ended in 1815. Books 12 to 15 are this library’s own continuation, designed the way Durant designed his: whole ages, told through people, with the gifts and the costs on one page.</p></header>
  <ol class="next4">${volumes.filter(v => v.sources).map(v => `
    <li style="--field:${v.field}"><a href="after-durant/#book-${v.n}">${emblem(v.n)}<small>Book ${v.n} · ${v.span}</small><strong>${v.title}</strong><span>${plans[v.n].question}</span></a></li>`).join('')}
  </ol>
  <p class="acts"><a class="btn" href="after-durant/">See all 48 chapter plans</a></p>
</div></section>
<section class="band line"><div class="wrap">
  <header class="intro"><h2>Fifteen books on one line of time</h2><p>The first book covers five thousand years. The last covers fourteen. The scale is stretched toward the present so the later books stay readable.</p></header>
  <ol class="bars">${volumes.map(v => { const [a, b] = span[v.n], left = x(b) > 62; return `
    <li${v.n === 12 ? ' class="from"' : ''}><a href="${v.path || `#book-${v.n}`}" data-n="${v.n}" style="--field:${v.field};--a:${x(a)}%;--w:${(x(b) - x(a)).toFixed(2)}%" class="${left ? 'left' : 'right'}" title="${yr(a)} to ${yr(b)}"><i></i><span>${v.n}. ${v.title}</span></a></li>`; }).join('')}
  </ol>
  <div class="axis" aria-hidden="true">${[-3000, -1500, -500, 500, 1300, 1700, 1900, 2026].map(y => `<span style="left:${x(y)}%">${yr(y)}</span>`).join('')}</div>
</div></section>
</main>
<footer class="band end"><div class="wrap"><p><a href="paper/">The design paper</a></p><p><a href="${repo}">Source on GitHub</a></p><p>An independent study guide in original words. Not affiliated with the Durant estate or the publisher.</p></div></footer>
<script src="assets/home.js"></script>
</body>
</html>
`;
};
