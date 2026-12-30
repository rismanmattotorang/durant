// The home page: one alcove per book, and a countdown to the release date.
const span = {1: [-3500, 1935], 2: [-2700, -146], 3: [-800, 325], 4: [325, 1300], 5: [1304, 1576], 6: [1300, 1564], 7: [1558, 1648], 8: [1648, 1715], 9: [1715, 1756], 10: [1712, 1789], 11: [1789, 1815], 12: [1815, 1914], 13: [1914, 1969], 14: [1945, 2012], 15: [2012, 2027]};
import {plans, method} from '../content/after-durant.mjs';
import {nights, letter} from '../content/opening.mjs';
import {art} from '../content/emblems.mjs';
import {study} from './durants.mjs';
// Recent centuries get more room, because most of the books cover them.
const x = y => +(100 - Math.sqrt((2040 - y) / 5540) * 100).toFixed(2);
const yr = y => y < 0 ? `${-y} BC` : y < 1000 ? `AD ${y}` : y;

export const afterPage = ({head, volumes, emblem, repo, books}) => head('After 1815: Books 12 to 15', 'The four books that carry The Story of Civilization from steam to thinking machines, 1815 to December 2026. All four are open.', '../', 'cover.png')
  .replace('</head>', '<link rel="stylesheet" href="../assets/home.css">\n</head>') + `
<body class="home plans">
<nav class="top" aria-label="Library"><a class="home-link" href="../">The Story of Civilization</a>${volumes.filter(v => v.sources).map(v => `<a href="#book-${v.n}">${v.n}<span>. ${v.title}</span></a>`).join('')}</nav>
<main>
<header class="hall"><div class="wrap head one"><div><h1>After 1815</h1>
<p>Will and Ariel Durant laid down their pen at Waterloo. These four books carry the story to December 2026: industry, science, information, artificial intelligence and the road into space. They are this library’s own work. The <a href="../durants/">Durants</a> left some notes for the years after 1815, and these books do not use them.</p></div></div></header>
<section class="band"><div class="wrap"><header class="intro"><h2>What we learned from Durant</h2><p>Before choosing a single story we asked what makes his books last. We borrow the method, not his voice.</p></header>
<dl class="method">${method.map(([h, t]) => `<div><dt>${h}</dt><dd>${t}</dd></div>`).join('')}</dl></div></section>
${volumes.filter(v => v.sources).map(v => `
<section class="book" id="book-${v.n}" style="--field:${v.field}">
  <header class="band"><div class="wrap">${emblem(v.n)}<p>Book ${v.n} · ${v.span}</p><h2>${v.title}</h2><p class="ask">${plans[v.n].question}</p></div></header>
  <div class="band"><div class="wrap">${v.path ? `<p class="acts"><a class="btn" href="../${v.path}">Open Book ${v.n}</a></p>` : ''}<ol class="chapters">${(v.path ? books.find(b => b.n === v.n).chapters.map(c => [`<a href="../${v.path}#${c.id}">${c.title}</a>`, c.dates, c.lead]) : plans[v.n].chapters).map(([t, d, s]) => `<li><h3>${t}</h3><small>${d}</small><p>${s}</p></li>`).join('')}</ol>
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

const looks = [
  [15, 'noise', 'Find a cat in the sand', 'Two thousand scattered grains that slowly gather into a cat'],
  [1, 'law', 'Weigh a case under Hammurabi', 'Hammurabi’s scales tipping as the rank of the injured person changes'],
  [2, 'salamis', 'Choose the water at Salamis', 'Greek and Persian ships meeting in the narrow strait of Salamis'],
  [6, 'skull', 'Walk past the Ambassadors', 'A smear across a painted floor pulling together into a skull'],
  [14, 'expose', 'Stare at nothing', 'A black square that fills with thousands of galaxies while the shutter stays open'],
  [13, 'slits', 'Send them one at a time', 'Electrons that land one by one behind two slits, and make stripes'],
  [12, 'boom', 'Send Krakatoa round the world', 'A ring of pressure spreading over a map of the world from the Sunda Strait'],
  [11, 'minard', 'March to Moscow and back', 'An army drawn as a band that grows thinner on the way to Moscow and back'],
  [10, 'balloon', 'Fly over Paris', 'A blue and gold balloon with a fire under it, over the roofs of Paris'],
  [9, 'kite', 'Protect the church tower', 'A thunderstorm over a small town, and a rod that leads the lightning into the ground'],
  [8, 'cannon', 'Throw a stone round the world', 'A cannon on a high mountain, and a ball that goes all the way round the Earth'],
  [7, 'giants', 'See giants on the plain', 'Three windmills turning into giants as the knight’s eyes replace the squire’s'],
  [5, 'stone', 'Find the figure in the block', 'A marble figure coming out of a block as the surface sinks'],
  [1, 'print', 'Pull a woodblock print', 'A Japanese woodblock print building up colour by colour'],
  [3, 'arch', 'Build an arch that holds itself up', 'Stones set on a wooden frame, a gold keystone, and the arch standing alone'],
  [15, 'unfold', 'Unfold the golden mirror', 'A folded telescope that opens its sunshade and eighteen gold mirrors'],
  [14, 'sling', 'Throw a ship past Jupiter', 'A small ship that meets Jupiter and leaves twice as fast'],
  [13, 'bend', 'Bend the light of the stars', 'The covered Sun passing in front of stars that seem to move aside'],
  [12, 'wheel', 'Make the horse run', 'A drum with slits, and twelve pictures of a horse that begin to gallop'],
  [11, 'signal', 'Send Nelson’s signal', 'Coloured flags going up the mast of the Victory'],
  [10, 'turk', 'Look for the hidden player', 'A wooden chess player at a cabinet, with a man on a sliding seat inside'],
  [9, 'duck', 'Open the mechanical duck', 'A copper duck on a box of gears, with its case open'],
  [8, 'ceiling', 'Stand on the yellow stone', 'A painted dome that comes right from one spot on the floor'],
  [7, 'strokes', 'Step back from a Velázquez', 'Loose strokes of paint becoming a princess as the viewer walks away'],
  [2, 'trial', 'Vote at the trial of Socrates', 'The jurors’ votes at the trial of Socrates, one pebble each'],
  [1, 'signal', 'Search noise for a signal', 'A drifting signal standing out of radio noise'],
  [3, 'cannae', 'Close the trap at Cannae', 'Hannibal’s smaller army folding round the Romans at Cannae'],
  [6, 'mirror', 'Paint the room in the mirror', 'A whole room caught in a small curved mirror as the couple move'],
  [2, 'earth', 'Measure the Earth with a shadow', 'Sunlight, a well and a pillar used to measure the size of the Earth'],
  [5, 'cupola', 'Build a dome without a frame', 'Rings of brick closing over the cathedral of Florence'],
  [4, 'dome', 'Put a round dome on a square room', 'Four piers, four arches and four curved triangles carrying a great dome'],
  [4, 'glass', 'Light a rose window', 'A rose window in a dark church and its colours on the floor'],
  [6, 'epicycle', 'Make Mars turn back', 'Mars looping in the sky, explained by Ptolemy and by Copernicus'],
  [11, 'heliotrope', 'Signal to the Moon', 'A hundred mirrors in a field, and a spark on the dark edge of the Earth'],
  [10, 'boulder', 'Move the Thunder Stone', 'A huge rock rolling on bronze balls over frozen ground'],
  [9, 'quake', 'Rebuild Lisbon to stand', 'An old street falling in an earthquake, and a new one that sways and stands'],
  [8, 'lens', 'Look into a drop of rain', 'Small creatures swimming under a brass microscope'],
  [7, 'ellipse', 'Catch Mars with Kepler', 'A circle that misses the sightings of Mars, and an ellipse that does not'],
  [4, 'cosmos', 'Travel through Dante’s universe', 'Dante’s Earth with its hell and mountain, and then the spheres of the planets'],
  [5, 'glazes', 'Paint with thirty skins of light', 'A portrait growing deeper as thin layers of colour are added'],
  [15, 'loop', 'Throw a ship round the Moon', 'A glowing path that leaves the Earth, bends round the Moon and comes home'],
  [14, 'noise', 'Send a cat through a storm', 'A cat of green dots, damaged on the line and mended by clever bits'],
  [13, 'rise', 'See the Earth rise', 'A blue Earth coming up over the edge of the Moon, seen from a window'],
  [12, 'dots', 'Step back from the dots', 'Dots of pure colour that turn into a Sunday by a river'],
  [3, 'above', 'Rise from a tent to the galaxies', 'A view that rises from Marcus Aurelius at his desk to the galaxies'],
];
const card = (n, id) => `media/readme/card-${['', '', 'g-', 'r-', 'f-', 'n-', 'm-', 'a-', 'l-', 'v-', 'w-', 'p-', 't-', 'o-', 'c-', 'h-'][n]}${id}.webp`;
const icon = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

export const homePage = ({head, volumes, release, emblem, repo, books, paths}) => {
  const day = new Date(release + 'T00:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  const open = books.map(b => b.n), list = new Intl.ListFormat('en-GB').format(open.map(n => n === open[0] ? `Books ${n}` : `${n}`)), by = Object.fromEntries(books.map(b => [b.n, b]));
  const chapters = books.reduce((n, b) => n + b.chapters.length, 0), scenes = books.reduce((n, b) => n + b.chapters.reduce((m, c) => m + c.scenes.length, 2), 0);
  const word = n => ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen'][n];
  const rest = volumes.length - open.length, still = rest && `${rest === 1 ? 'One is' : `${word(rest)} are`} still being written`;
  const date = (iso, o = {}) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', timeZone: 'UTC', ...o});
  // One stop of an idea. The arch is the book it is in.
  const stop = ([n, id, t]) => { const v = volumes[n - 1], c = by[n]?.chapters.find(c => c.id === id); if (by[n] && !c) throw Error(`paths.mjs: no chapter ${id} in Book ${n}`); return `
        <li style="--field:${v.field}"${c ? '' : ' class="later"'}><a href="${c ? `book-${n}/#${id}` : `after-durant/#book-${n}`}"><span class="door"><svg viewBox="0 0 200 300" aria-hidden="true"><use href="#em-${n}"/></svg></span><small>Book ${n}${c ? '' : ', in preparation'}</small><strong>${c ? c.short : id}</strong><span class="what">${t}</span></a></li>`; };
  // A quiet sky: the same stars at every build.
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const stars = Array.from({length: 70}, () => `<circle cx="${(rnd() * 1440).toFixed(0)}" cy="${(rnd() ** 1.4 * 420).toFixed(0)}" r="${(.6 + rnd() * 1.1).toFixed(1)}" style="--t:${(rnd() * 6).toFixed(1)}s"/>`).join('');
  return head('The Story of Civilization, an interactive library', `The whole story of civilization in fifteen animated, interactive books: Will and Ariel Durant’s eleven volumes, and four more that carry it to December 2026. ${rest ? `${word(open.length)} are open early` : 'All fifteen are open early'}. The library opens on ${day}.`, '', 'cover.png')
    .replace('</head>', '<link rel="stylesheet" href="assets/home.css">\n</head>') + `
<body class="home" data-release="${release}">
<a class="skip" href="#hall">Skip to the books</a>
<nav class="site" aria-label="Main">
  <a class="brand" href="#top"><img src="assets/icon.svg" alt="" width="32" height="32"><span>The Story of Civilization</span></a>
  <ul>
    <li><a href="#hall">${icon('M5 21V10a7 7 0 0 1 14 0v11zM9 21v-7a3 3 0 0 1 6 0v7')}Books</a></li>
    <li><a href="#mission">${icon('M12 21V11M12 11a4 4 0 1 0 0-.01M5 21h14M12 3V2M4.500 7 3.500 6M19.500 7l1-1')}Mission</a></li>
    <li><a href="#ideas">${icon('M5 19a2 2 0 1 0 0-.01M19 5a2 2 0 1 0 0-.01M7 18c8-1 2-11 10-12')}Ideas</a></li>
    <li><a href="#try">${icon('M9 11V5a2 2 0 0 1 4 0v5l5 1.500a2 2 0 0 1 1.400 2.400L18 20H10l-4.500-5a1.700 1.700 0 0 1 2.500-2.200z')}Scenes</a></li>
    <li><a href="#time">${icon('M3 7h9M8 12h9M14 17h7')}Timeline</a></li>
    <li class="wide"><a href="human/">${icon('M12 3v3M8 6h8l2 4-2 9H8l-2-9zM12 10v5')}Stay human</a></li>
    <li><a href="durants/">${icon('M4 20V9h5v11M15 20V9h5v11M4 15h5M15 15h5M9 12h6')}Durants</a></li>
  </ul>
  <button class="find" type="button" data-find hidden>${icon('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.500 16.500 21 21')}<span>Search</span><kbd>/</kbd></button>
</nav>
<main id="top">
<svg hidden><defs>${volumes.map(v => `<g id="em-${v.n}">${art[v.n]()}</g>`).join('')}</defs></svg>
<header class="hall">
  <svg class="stars" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${stars}</svg><i class="dawn" aria-hidden="true"></i>
  <div class="head">
    <div class="lead">
      <h1>The Story of Civilization</h1>
      <p><a href="durants/">Will and Ariel Durant</a> told it as far as 1815. We bring their eleven books to life, and carry the story on to the last night of 2026.</p>
      <p class="acts"><a class="btn" id="start" href="book-1/">Start with Book 1</a><a class="btn quiet" id="fresh" href="book-${open.at(-1)}/">New: ${volumes[open.at(-1) - 1].title}</a></p>
    </div>
    <div class="count" id="count">
      <div class="before">
        <p class="big">A new era opens at midnight on ${date(release, {year: undefined})}</p>
        <div class="digits" role="timer" aria-live="off">${['days', 'hours', 'minutes', 'seconds'].map(u => `<span><b data-u="${u}">–</b>${u}</span>`).join('')}</div>
        <p class="fine">${word(open.length)} books are open early. Come back for the fireworks. <a href="release.ics" download>Add it to my calendar</a></p>
      </div>
      <div class="after-midnight" hidden>
        <p class="year" aria-hidden="true">${release.slice(0, 4)}</p>
        <p class="big">Happy New Year. The next era has begun.</p>
        <p class="fine">${word(open.length)} books of the story so far are ready to read.${still ? ` ${still}, and will open here.` : ''}</p>
        <p class="acts"><a class="btn quiet" href="#letter">Open the letter</a><button type="button" class="btn quiet" data-bells>Ring the bells</button><button type="button" class="btn quiet" data-again>Fireworks</button></p>
      </div>
    </div>
  </div>
  <div class="arcade" id="hall" role="group" aria-label="The fifteen books">${volumes.map(v => `
    <a class="arch ${v.path ? 'open' : 'closed'}${v.sources ? ' more' : ''}" href="${v.path || `#book-${v.n}`}" data-n="${v.n}" style="--field:${v.field};--k:${v.n}" aria-label="Book ${v.n}, ${v.title}, ${v.path ? 'open now' : 'in preparation'}">
      <span class="niche">${v.path ? '' : emblem(v.n, 'plan')}${emblem(v.n, 'built')}</span><span class="n">${v.n}</span><span class="name">${v.title}</span>
    </a>`).join('')}
  </div>
</header>
<section class="plates" aria-live="polite"><div class="wrap">${volumes.map(v => { const b = by[v.n]; return `
  <article class="plate${b ? ' ready-now' : ''}" id="book-${v.n}" style="--field:${v.field}">
    <div class="about-book"><p class="when">Book ${v.n} · ${v.span}</p><h2>${v.title}</h2>
      <p class="tease">${v.teaser}</p>
      <p class="state">${v.path ? `<a class="btn" href="${v.path}">Open Book ${v.n}</a><span class="done-so-far" data-book="${v.n}" data-of="${b.chapters.length}" hidden></span>` : '<span class="soon">In preparation</span>'}${v.sources ? `<a href="after-durant/#book-${v.n}">${v.path ? 'What it is built on' : 'See its twelve chapters'}</a>` : ''}</p>
      <p class="credit">${v.sources ? 'Our continuation, not by Durant.' : `After <a href="durants/">${v.n < 7 ? 'Will Durant’s' : 'the Durants’'}</a> volume of ${v.year}.`}</p></div>
    ${b ? `<ol class="toc" aria-label="Chapters of Book ${v.n}">${b.chapters.map((c, i) => `<li><a href="${v.path}#${c.id}" data-c="${v.n}/${c.id}" style="--c:${c.field};--on:${c.ink}"><i>${i + 1}</i><span>${c.short}</span></a></li>`).join('')}</ol>`
      : `<ul class="topics">${v.topics.map(t => `<li>${t}</li>`).join('')}</ul>`}
  </article>`; }).join('')}
</div></section>
<section class="band mission" id="mission"><div class="wrap">
  <header class="intro"><h2>Finish the story. Begin the next one.</h2><p>The Durants wanted the whole story of civilization to be open to everyone, and not only to specialists. We go on from where they stopped, in their way.</p></header>
  <ol class="ages">
    <li><a href="durants/"><span class="gate g1" aria-hidden="true">${volumes.slice(0, 11).map(v => `<i style="--field:${v.field}"></i>`).join('')}</span><small>First cities to 1815</small><strong>The Durants told it</strong><span>Two people, eleven books, almost fifty years. We retell each one as scenes you can touch.</span></a></li>
    <li><a href="after-durant/"><span class="gate g2" aria-hidden="true">${volumes.slice(11).map(v => `<i style="--field:${v.field}"></i>`).join('')}</span><small>1815 to December 2026</small><strong>We carry it to today</strong><span>Four new books after their method, from the first railway to machines that reason.</span></a></li>
    <li><a href="#letter"><span class="gate g3" aria-hidden="true"><i></i></span><small>From 2027</small><strong>You live the next era</strong><span>We take 2027 as the first year of a new age. Everything behind it is the story.</span></a></li>
  </ol>
  <div class="hope"><h3>What we hope for</h3><div><p>We think the age of AI can become a golden age of science, if the life of the spirit grows with it: wonder, mercy, attention and a sense of what all this power is for.</p>
    <p>The two have met before. In Baghdad, <a href="book-4/#wisdom">scholars of several faiths</a> translated the Greeks side by side. <a href="book-7/#kepler">Kepler</a> was looking for the mind of God when he found the paths of the planets. Those ages had their wars and burnings too. So this is a hope to work for, and the books are here to show how it was won and lost.</p>
    <p>Until then somebody has to keep the lamps lit. We have made a short guide of twelve things that people should not hand over, however good the machines become.</p>
    <p class="acts"><a class="btn" href="human/">Stay human: twelve lamps</a><a class="btn quiet" href="book-1/#spirit">Spirit and science</a></p></div></div>
</div></section>
<section class="honour"><div class="wrap">${study(volumes)}<div><h2>In honour of Will and Ariel Durant</h2><p>He left a seminary and taught working people at night. She came from the Russian Empire as a child, and helped to make every volume. Come and see how they lived and worked.</p><p class="acts"><a class="btn" href="durants/">Meet Will and Ariel</a></p></div></div></section>
<section class="band vigil" id="letter"><div class="wrap">
  <header class="intro"><h2>A question a night, and a letter at midnight</h2><p>Come back each evening. The letter opens by itself when the year turns, wherever you are.</p></header>
  <div class="vigil-in">
    <ol class="nights">${nights.map(([d, q, t, url, link]) => `
      <li data-night="${d}"><p class="when">${date(d)}</p><div class="shown"><h3>${q}</h3><p>${t} <a href="${url}">${link}</a></p></div><p class="dark" hidden>This question lights up on ${date(d)}.</p></li>`).join('')}
    </ol>
    <div class="post">
      <div class="envelope" id="envelope" hidden><svg viewBox="0 0 520 320" role="img" aria-label="A sealed letter">
        <rect x="4" y="4" width="512" height="312" rx="10" fill="#f6e7c8"/><path d="M4 306 200 150M516 306 320 150" stroke="#d9c08f" stroke-width="3" fill="none"/>
        <path class="flap" d="M8 8h504L276 178q-16 11-32 0z" fill="#efd9ae" stroke="#d9c08f" stroke-width="3"/>
        <g class="seal"><path d="M260 118c14-7 24 6 36 11s15 14 14 27 5 24-7 33-22 12-36 11-25 5-35-6-20-19-18-33 0-24 12-32 20-5 34-11z" fill="#a3271a"/><circle cx="260" cy="159" r="27" fill="none" stroke="#c8523f" stroke-width="3"/><path d="M243 174h34v-8h-6v-8h-6v-8h-10v8h-6v8h-6z" fill="#f4b52e"/></g>
        <text x="260" y="270" text-anchor="middle" fill="#5a4120">To the reader of ${release.slice(0, 4)}</text></svg></div>
      <article class="sheet" id="sheet"><h3 class="vh">The letter</h3>${letter(word(open.length), rest && word(rest)).map(t => `<p>${t}</p>`).join('')}<p class="mine" id="mine" hidden></p></article>
      <form class="seal-line" id="line" hidden><label for="line-in">Add a line to yourself, and find it here in ${release.slice(0, 4)}</label><div><input id="line-in" maxlength="140" autocomplete="off" placeholder="Next year I want to understand…"><button class="btn">Seal it</button></div><p class="fine" id="line-say" role="status">It stays in this browser and is sent nowhere.</p></form>
    </div>
  </div>
</div></section>
<section class="band ideas" id="ideas"><div class="wrap">
  <header class="intro"><h2>${word(paths.length)} ideas, fifteen books</h2><p>Follow one idea from the first cities to the thinking machines. It stops once in every book.</p></header>
  <div class="paths"><div class="path-tabs" role="tablist" aria-label="Ideas" hidden>${paths.map((p, i) => `<button type="button" role="tab" id="tab-${p.id}" aria-controls="path-${p.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${p.title}</button>`).join('')}</div>
  ${paths.map(p => `<div class="path" id="path-${p.id}" role="tabpanel" aria-labelledby="tab-${p.id}"><h3>${p.title}</h3><p class="gist">${p.intro}</p><ol>${p.stops.map(stop).join('')}
      </ol><p class="ask"><span>And today?</span> ${p.ask[0]} <a href="book-1/#${p.ask[1]}">${{ai: 'Think about AI', contact: 'Think about contact', spirit: 'Think about both'}[p.ask[1]]}</a></p></div>`).join('\n  ')}</div>
</div></section>
<section class="band inside" id="try"><div class="wrap">
  <header class="intro"><h2>Books that move when you do</h2><p>The ${word(open.length).toLowerCase()} open books have ${chapters} chapters and ${scenes} interactive scenes. Go straight to one.</p></header>
  <div class="looks" tabindex="0" role="group" aria-label="Scenes to try">${looks.map(([n, id, t, alt]) => `
    <a href="book-${n}/#scene-${id}"><img src="${card(n, id)}" alt="${alt}" loading="lazy" width="880" height="815"><small>Book ${n}</small><strong>${t}</strong></a>`).join('')}
  </div>
  <p class="acts"><button type="button" class="btn" id="more" hidden>Show me others</button></p>
</div></section>
<section class="band line" id="time"><div class="wrap">
  <header class="intro"><h2>Fifteen books on one line of time</h2><p>The first covers five thousand years and the last fourteen. The scale stretches toward the present so the later books stay readable.</p></header>
  <ol class="bars">${volumes.map(v => { const [a, b] = span[v.n], left = x(b) > 62; return `
    <li${v.n === 12 ? ' class="from"' : ''}><a href="${v.path || `#book-${v.n}`}" data-n="${v.n}" style="--field:${v.field};--a:${x(a)}%;--w:${(x(b) - x(a)).toFixed(2)}%" class="${left ? 'left' : 'right'}${v.path ? ' is-open' : ''}" title="${yr(a)} to ${yr(b)}"><i></i><span>${v.n}. ${v.title}</span></a></li>`; }).join('')}
  </ol>
  <div class="axis" aria-hidden="true">${[-3000, -1500, -500, 500, 1300, 1700, 1900, 2026].map(y => `<span style="left:${x(y)}%">${yr(y)}</span>`).join('')}</div>
</div></section>
<section class="band after" id="after-durant"><div class="wrap">
  <header class="intro"><h2>Where the Durants stopped, the story kept going</h2><p>Their eleventh book ends at Waterloo. Books 12 to 15 are our own work, not theirs, and follow their method: whole ages, told through people.</p></header>
  <ol class="next4">${volumes.filter(v => v.sources).map(v => `
    <li style="--field:${v.field}"><a href="after-durant/#book-${v.n}">${emblem(v.n)}<small>Book ${v.n} · ${v.span}</small><strong>${v.title}</strong><span class="flag">${v.path ? 'Open now' : 'In preparation'}</span></a></li>`).join('')}
  </ol>
  <p class="acts"><a class="btn" href="after-durant/">See how the four books are built</a></p>
</div></section>
</main>
<footer class="band end"><div class="wrap foot-cols">
  <div><h2>Books open now</h2><ul>${volumes.filter(v => v.path).map(v => `<li><a href="${v.path}">${v.n}. ${v.title}</a></li>`).join('')}</ul></div>
  <div><h2>About this library</h2><ul><li><a href="human/">Stay human: twelve lamps</a></li><li><a href="durants/">Will and Ariel Durant</a></li><li><a href="after-durant/">After Durant: Books 12 to 15</a></li><li><a href="paper/">The design paper</a></li><li><a href="${repo}/blob/main/guide/teaching.md">Guide for teachers</a></li><li><a href="${repo}">Source on GitHub</a></li></ul></div>
  <p>Dedicated to Will and Ariel Durant. An independent study guide in original words. Not affiliated with the Durant estate or the publisher. Made with the help of an AI model, Claude, by the company Anthropic. It can be wrong, so check what matters to you against the sources.</p>
</div></footer>
<div class="show" id="show" hidden><canvas aria-hidden="true"></canvas><p class="ten" aria-hidden="true"></p><p class="wish" role="status"></p><button type="button" class="btn quiet">Close</button></div>
<script src="assets/newyear.js"></script>
<script src="assets/home.js"></script>
<script src="assets/finder.js"></script>
</body>
</html>
`;
};
