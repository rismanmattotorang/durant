// Builds the static site in docs/ from content/. No dependencies: node tools/build.mjs
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {volumes, release} from '../content/series.mjs';
import {book} from '../content/book-1.mjs';
import {more, moreSources} from '../content/book-1-more.mjs';
import {themes, ages, themeSources} from '../content/book-1-themes.mjs';
import {book as book2} from '../content/book-2.mjs';
import {book as book3} from '../content/book-3.mjs';
import {book as book4} from '../content/book-4.mjs';
import {book as book5} from '../content/book-5.mjs';
import {book as book6} from '../content/book-6.mjs';
import {book as book7} from '../content/book-7.mjs';
import {page as page1} from '../content/book-1-page.mjs';
import {page as page2} from '../content/book-2-page.mjs';
import {page as page3} from '../content/book-3-page.mjs';
import {page as page4} from '../content/book-4-page.mjs';
import {page as page5} from '../content/book-5-page.mjs';
import {page as page6} from '../content/book-6-page.mjs';
import {page as page7} from '../content/book-7-page.mjs';
import {book as book8} from '../content/book-8.mjs';
import {page as page8} from '../content/book-8-page.mjs';
import {book as book9} from '../content/book-9.mjs';
import {page as page9} from '../content/book-9-page.mjs';
import {book as book10} from '../content/book-10.mjs';
import {page as page10} from '../content/book-10-page.mjs';
import {book as book11} from '../content/book-11.mjs';
import {page as page11} from '../content/book-11-page.mjs';
import {book as book12} from '../content/book-12.mjs';
import {page as page12} from '../content/book-12-page.mjs';
import {book as book13} from '../content/book-13.mjs';
import {page as page13} from '../content/book-13-page.mjs';
import {book as book14} from '../content/book-14.mjs';
import {page as page14} from '../content/book-14-page.mjs';
import {book as book15} from '../content/book-15.mjs';
import {page as page15} from '../content/book-15-page.mjs';
import {paths} from '../content/paths.mjs';
import {emblem} from '../content/emblems.mjs';
import {humanPage} from './human.mjs';
import {homePage, afterPage} from './home.mjs';
import {durantsPage} from './durants.mjs';

// Book 1 keeps its people, dates and themes in separate files. Later books are one file each.
for (const c of book.chapters) Object.assign(c, more[c.id], {age: ages[c.id]});
book.chapters.splice(book.chapters.findIndex(c => c.id === 'ai'), 0, ...themes);
book.sources.push(...moreSources, ...themeSources);
const inWords = n => ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four'][n - 10] || String(n);
const Cap = s => s[0].toUpperCase() + s.slice(1);

const root = new URL('../', import.meta.url);
// Each stylesheet and script link carries a hash of its file, so a browser never pairs a new page with an old copy.
const stamp = html => html.replace(/(["/])assets\/([\w-]+\.(?:css|js))"/g, (m, q, f) =>
  `${q}assets/${f}?v=${createHash('sha256').update(fs.readFileSync(new URL('docs/assets/' + f, root))).digest('hex').slice(0, 8)}"`);
const write = (p, s) => fs.writeFileSync(new URL('docs/' + p, root), p.endsWith('.html') ? stamp(s) : s);
const map = JSON.parse(fs.readFileSync(new URL('content/map.json', root)));
const map2 = JSON.parse(fs.readFileSync(new URL('content/map-2.json', root)));
const map3 = JSON.parse(fs.readFileSync(new URL('content/map-3.json', root)));
const map4 = JSON.parse(fs.readFileSync(new URL('content/map-4.json', root)));
const map5 = JSON.parse(fs.readFileSync(new URL('content/map-5.json', root)));
const map6 = JSON.parse(fs.readFileSync(new URL('content/map-6.json', root)));
const map7 = JSON.parse(fs.readFileSync(new URL('content/map-7.json', root)));
const map8 = JSON.parse(fs.readFileSync(new URL('content/map-8.json', root)));
const map9 = JSON.parse(fs.readFileSync(new URL('content/map-9.json', root)));
const map10 = JSON.parse(fs.readFileSync(new URL('content/map-10.json', root)));
const map11 = JSON.parse(fs.readFileSync(new URL('content/map-11.json', root)));
const map12 = JSON.parse(fs.readFileSync(new URL('content/map-12.json', root)));
const map13 = JSON.parse(fs.readFileSync(new URL('content/map-13.json', root)));
const map14 = JSON.parse(fs.readFileSync(new URL('content/map-14.json', root)));
const map15 = JSON.parse(fs.readFileSync(new URL('content/map-15.json', root)));
const repo = 'https://github.com/rismanmattotorang/durant';
const strip = s => s.replace(/<[^>]+>/g, '');

const head = (title, desc, up, og) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="https://rismanmattotorang.github.io/durant/media/${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${up}assets/fonts/piazzolla-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/style.css">
<script>document.documentElement.className = 'js'</script>
</head>`;

const scene = s => `
    <section class="scene" id="scene-${s.id}" aria-labelledby="h-${s.id}">
      <header><h3 id="h-${s.id}">${s.title}</h3><p>${s.intro}</p></header>
      <div class="stage" data-scene="${s.id}"><p class="nojs">This part is interactive and needs JavaScript.</p></div>
    </section>`;

const moments = c => c.moments ? `
  <div class="moments"><ol class="wrap" style="--n:${c.moments.length}">${c.moments.map(([d, t], k) => `<li style="--i:${k}"><b>${d}</b><span>${t}</span></li>`).join('')}</ol></div>` : '';

// Dark fields need a lighter accent in dark mode.
const dark = h => [1, 3, 5].reduce((a, i, k) => a + [.2126, .7152, .0722][k] * (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2, 0) < .16;

// One whole book, from its content file and its page file.
const bookPage = (book, page) => {
// Where each narrated passage starts, written by tools/audio/make.sh.
const cues = new URL(`docs/assets/audio/${page.audio}voice.json`, root);
const voice = fs.existsSync(cues) ? JSON.parse(fs.readFileSync(cues)) : {};
const turn = i => {
  const p = book.chapters[i - 1], n = book.chapters[i + 1];
  return `<nav class="turn" aria-label="Chapters">
    <a class="prev" href="#${p ? p.id : 'top'}" rel="prev"><small>Previous</small>${p ? p.title : 'Opening and map'}</a>
    <a class="next" href="#${n ? n.id : page.finish.id}" rel="next" style="--field:${n ? n.field : page.finish.next};--on:${n ? n.ink : '#fff'}">${n ? `<svg class="motif" data-motif="${n.id}" aria-hidden="true"></svg>` : ''}<small>${n ? `Next, chapter ${i + 2}` : 'Finish'}</small><strong>${n ? n.title : page.finish.call}</strong></a>
  </nav>`;
};

const chapter = (c, i) => `
<article class="leaf chapter${c.beyond ? ' beyond' : ''}" id="${c.id}" data-title="${strip(c.title)}" style="--field:${c.field};--on:${c.ink}${c.deep ? `;--deep:${c.deep};--key:light-dark(${c.deep},${dark(c.field) ? `color-mix(in oklab,${c.field} 48%,#fff)` : c.field})` : ''}">
  <header class="band opener">
    <svg class="motif" data-motif="${c.id}" aria-hidden="true"></svg>
    <div class="wrap">
      <p class="where">Chapter ${i + 1} · ${c.dates}</p>
      <h2 tabindex="-1">${c.title}</h2>
      <p class="lead">${c.lead}</p>
      <p class="src">${c.beyond || (c.from ? `Our own chapter, not Durant’s. ${c.from}` : `Follows Durant: ${c.durant}`)}</p>
      <button class="listen" type="button" data-listen="${c.id}" hidden>Listen to this chapter</button>
    </div>
  </header>${moments(c)}
  <div class="band"><div class="wrap">
    ${c.scenes.length ? scene(c.scenes[0]) : ''}
    ${c.body ? `<div class="prose">${c.body}
    </div>` : ''}
    ${c.scenes.slice(1).map(scene).join('')}
  </div></div>
  ${c.voice ? `<figure class="band voice"><blockquote>${c.voice[0]}</blockquote><figcaption>${c.voice[1]}</figcaption></figure>` : ''}
  <div class="band after"><div class="wrap">
    ${c.people ? `<section class="people" aria-label="People"><h3>People to know</h3><dl>${c.people.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl></section>` : ''}
    ${c.age ? `<section class="age" aria-label="Tools and belief">${[['Tool of the age', c.age[0]], ['Spirit and science', c.age[1]]].map(([k, [h, t]]) => `<div><small>${k}</small><h3>${h}</h3><p>${t}</p></div>`).join('')}</section>` : ''}
    ${c.link ? `<section class="link" aria-label="Then, now, next">
      <div><h3>Then</h3><p>${c.link.then}</p></div>
      <div><h3>In the AI era</h3><p>${c.link.now}</p></div>
      <div class="maybe"><h3>If we make contact <small>speculation</small></h3><p>${c.link.next}</p></div>
    </section>` : ''}
    <div class="foot">
      ${c.since ? `<aside class="since"><h3>${book.year ? `What we know since ${book.year}` : 'What we have learned lately'}</h3><p>${c.since}</p></aside>` : ''}
      <form class="quiz" data-quiz="${c.id}" data-a="${c.quiz.a}" data-why="${c.quiz.why.replace(/"/g, '&quot;')}">
        <fieldset><legend>${c.quiz.q}</legend>
        ${c.quiz.o.map((o, k) => `<label><input type="radio" name="q-${c.id}" id="q-${c.id}-${k}" value="${k}"><span>${o}</span></label>`).join('\n        ')}
        </fieldset><p class="verdict" role="status"></p>
      </form>
    </div>
    ${turn(i)}
  </div></div>
</article>`;

return head(`${book.title}, an interactive edition`, page.desc, '../', page.cover) + `
<body class="book">
<a class="skip" href="#${book.chapters[0].id}">Go to chapter 1</a>
<nav class="top" aria-label="Book">
  <a class="home" href="../">The Story of Civilization</a>
  <p id="now" aria-hidden="true"><b></b><span></span></p>
  <div class="ticks" id="ticks">${book.chapters.map((c, i) => `<a href="#${c.id}" style="--field:${c.field}" title="${i + 1}. ${c.short}" aria-label="Chapter ${i + 1}, ${c.short}"></a>`).join('')}</div>
  <a class="flip" id="flip-prev" href="#top" aria-label="Previous chapter">‹</a><a class="flip" id="flip-next" href="#${book.chapters[0].id}" aria-label="Next chapter">›</a>
  <button class="music" id="sound-btn" type="button" aria-label="Sound" aria-expanded="false" aria-controls="sound" hidden><svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true"><rect x="0" width="3" height="16" rx="1.5"/><rect x="5.6" width="3" height="16" rx="1.5"/><rect x="11.2" width="3" height="16" rx="1.5"/><rect x="16.8" width="3" height="16" rx="1.5"/></svg><span>Sound</span></button>
  <button id="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Chapters</button>
</nav>
<div id="menu" hidden><p class="sofar" id="sofar"></p><ol>${book.chapters.map((c, i) => `<li><a href="#${c.id}" style="--field:${c.field};--on:${c.ink}"><i aria-hidden="true">${i + 1}</i><span>${c.short}</span>${voice[c.id] ? `<small>${Math.max(1, Math.round(voice[c.id].seconds / 60))} min</small>` : ''}</a></li>`).join('')}</ol><p><a href="#top">Opening and map</a><a href="#${page.finish.id}">${page.finish.short}</a><a href="#sources">Sources</a><button type="button" data-find hidden>Search every book</button><a href="../human/">Stay human</a><a href="../">All fifteen books</a></p>
  <p class="ease"><button type="button" id="ease-text" aria-pressed="false">Larger text</button><button type="button" id="ease-calm" aria-pressed="false">Still pictures</button></p></div>
<section id="sound" aria-label="Sound" hidden>
  <div class="talk"><button class="skip15" id="talk-back" type="button" aria-label="Back fifteen seconds">−15</button><button id="talk" type="button" aria-label="Play narration"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path class="go-on" d="M7 4v16l13-8z"/><path class="hold" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button><button class="skip15" id="talk-on" type="button" aria-label="Forward fifteen seconds">+15</button>
    <div><p><strong id="talk-name"></strong><span id="talk-time"></span></p><input id="talk-t" type="range" min="0" max="1" step="0.1" value="0" aria-label="Place in the narration"></div>
    <button id="talk-next" type="button" hidden></button></div>
  <p class="dial"><label for="vol-voice">Voice</label><input id="vol-voice" type="range" min="0" max="100" value="90"><output id="vol-voice-out" for="vol-voice">90%</output></p>
  <p class="dial"><label for="vol-music">Music</label><input id="vol-music" type="range" min="0" max="100" value="75"><output id="vol-music-out" for="vol-music">75%</output></p>
  <p class="acts"><button type="button" data-music="" aria-pressed="false"><span>Music off</span></button><button type="button" id="talk-flow" aria-pressed="false">Read on</button><label for="talk-rate">Speed</label><select id="talk-rate"><option value="0.85">0.85</option><option value="1" selected>1</option><option value="1.15">1.15</option><option value="1.3">1.3</option></select></p>
  <button id="sound-close" type="button" aria-label="Close sound controls">×</button>
  <p id="sound-note" role="status"></p>
</section>
<main>
<div class="leaf" id="top" data-title="Opening and map" style="--field:${page.field};--on:#fff">
<header class="hero">
  <svg id="river" role="img" aria-label="${page.hero}"></svg>
  <div class="hero-text">
    <h1>${book.title}</h1>
    <p>${page.blurb}</p>
    <p class="go"><a class="btn" href="#${book.chapters[0].id}">Start chapter 1</a> <button class="music big" type="button" data-music="Play music while you read" hidden><svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true"><rect x="0" width="3" height="16" rx="1.5"/><rect x="5.6" width="3" height="16" rx="1.5"/><rect x="11.2" width="3" height="16" rx="1.5"/><rect x="16.8" width="3" height="16" rx="1.5"/></svg><span>Play music while you read</span></button></p>
  </div>
  <div class="river-ui">
    <button id="river-play" type="button" aria-label="Pause the journey">Pause</button>
    <input id="river-t" type="range" min="0" max="1000" value="0" aria-label="Travel through time">
    <output id="river-out" for="river-t"></output>
  </div>
</header>
<section class="band atlas" id="atlas"><div class="wrap">
  <header class="intro"><h2>${page.map[0]}</h2>
  <p>${page.map[1]}</p></header>
  <div class="stage" data-scene="atlas"><p class="nojs">This part is interactive and needs JavaScript.</p></div>
</div></section>
<section class="band contents" id="contents"><div class="wrap">
  <header class="intro"><h2>${Cap(inWords(book.chapters.length))} chapters</h2><p>Read in order, or start with whatever pulls you in. Use the arrow keys to turn the page.</p></header>
  <ol class="tiles n${book.chapters.length}">${book.chapters.map((c, i) => `<li><a href="#${c.id}" style="--field:${c.field};--on:${c.ink}"><svg class="motif" data-motif="${c.id}" aria-hidden="true"></svg><small>${i + 1}</small><strong>${c.title}</strong></a></li>`).join('')}</ol>
</div></section>
</div>
${book.chapters.map(chapter).join('\n')}
<div class="leaf" id="finish" data-title="${page.finish.short} and the sources" style="--field:${page.finish.field};--on:#fff">
<section class="band finish" id="${page.finish.id}"><div class="wrap">
  <header class="intro"><h2>${page.finish.title}</h2>
  <p>${page.finish.intro}</p></header>
  <div class="stage" data-scene="${page.finish.id}"><p class="nojs">This part is interactive and needs JavaScript.</p></div>
</div></section>
<section class="band onward" id="onward"><div class="wrap">
  <header class="intro"><h2>The story goes on</h2><p>${page.onward}</p></header>
  <ol>${volumes.filter(v => v.n !== page.n).map(v => `<li><a href="../${v.path || `#book-${v.n}`}" style="--field:${v.field}">${emblem(v.n)}<small>Book ${v.n}</small><strong>${v.title}</strong><span>${v.span}</span></a></li>`).join('')}</ol>
</div></section>
<section class="band about" id="sources"><div class="wrap cols">
  <div><h2>Read it critically</h2>
  ${page.critique.map(t => `<p>${t}</p>`).join('\n  ')}</div>
  <div><h2>Sources</h2><ul>${book.sources.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>
  <p>Dates are approximate and follow common modern chronologies unless a chapter says otherwise. Map outline: Natural Earth.</p></div>
</div></section>
</div>
</main>
<footer class="band end"><div class="wrap"><p><a href="../">All fifteen books</a></p><p><a href="../human/">Stay human: twelve lamps for the age of AI</a></p><p><a href="../paper/">The design paper</a></p><p><a href="${repo}">Source on GitHub</a></p><p class="made">Made with the help of an AI model, Claude, by the company Anthropic. It can be wrong, so check what matters to you against the sources.</p></div></footer>
<script>window.BOOK=${JSON.stringify({n: page.n, title: book.title, audio: page.audio, finish: page.finish.id, chapters: book.chapters.map(c => ({id: c.id, short: c.short, field: c.field, ink: c.ink})), voice}).replace(/</g, '\\u003c')};window.MAP=${JSON.stringify(page.mapData(map))};</script>
${['core', 'sound', 'hero', ...page.scripts, 'finder'].map(f => `<script src="../assets/${f}.js"></script>`).join('\n')}
</body>
</html>
`;
};

write('assets/land.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map.w} ${map.h}"><path fill="#fff" d="${map.land}"/></svg>`);
for (const [n, m] of [[2, map2], [3, map3], [4, map4], [5, map5], [6, map6], [7, map7], [8, map8], [9, map9], [10, map10], [11, map11], [12, map12], [13, map13], [14, map14], [15, map15]]) for (const [f, d] of [['', m.land], ...(m.east ? [['-east', m.east.land]] : []), ...(m.old ? [['-old', m.old.land]] : [])])
  write(`assets/land-${n}${f}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.w} ${m.h}"><path fill="#fff" d="${d}"/></svg>`);
for (const n of [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]) fs.mkdirSync(new URL(`docs/book-${n}/`, root), {recursive: true});
write('book-1/index.html', bookPage(book, page1));
write('book-2/index.html', bookPage(book2, page2));
write('book-3/index.html', bookPage(book3, page3));
write('book-4/index.html', bookPage(book4, page4));
write('book-5/index.html', bookPage(book5, page5));
write('book-6/index.html', bookPage(book6, page6));
write('book-7/index.html', bookPage(book7, page7));
write('book-8/index.html', bookPage(book8, page8));
write('book-9/index.html', bookPage(book9, page9));
write('book-10/index.html', bookPage(book10, page10));
write('book-11/index.html', bookPage(book11, page11));
write('book-12/index.html', bookPage(book12, page12));
write('book-13/index.html', bookPage(book13, page13));
write('book-14/index.html', bookPage(book14, page14));
write('book-15/index.html', bookPage(book15, page15));
const books = [{...book, n: 1}, {...book2, n: 2}, {...book3, n: 3}, {...book4, n: 4}, {...book5, n: 5}, {...book6, n: 6}, {...book7, n: 7}, {...book8, n: 8}, {...book9, n: 9}, {...book10, n: 10}, {...book11, n: 11}, {...book12, n: 12}, {...book13, n: 13}, {...book14, n: 14}, {...book15, n: 15}];
for (const d of ['after-durant', 'durants', 'human']) fs.mkdirSync(new URL(`docs/${d}/`, root), {recursive: true});
// A lost reader gets a map. The address is absolute, because GitHub serves this page from any depth.
write('404.html', head('This page is missing', 'The page you asked for is not in the library.', '/durant/', 'cover.png').replace('</head>', '<link rel="stylesheet" href="/durant/assets/home.css">\n<link rel="stylesheet" href="/durant/assets/human.css">\n</head>') + `
<body class="home plans human">
<nav class="top" aria-label="Page"><a class="home-link" href="/durant/">The Story of Civilization</a></nav>
<main><header class="night lost"><div class="wrap"><h1>A lost page</h1><p>Most of what was ever written has been lost, and this page is in good company. The fifteen books are still on their shelf.</p><p class="acts"><a class="btn" href="/durant/">Go to the library</a><a class="btn quiet" href="/durant/book-1/">Start with Book 1</a></p></div></header></main>
</body>
</html>
`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'human/', 'durants/', 'after-durant/', 'paper/', ...volumes.map(v => v.path)].map(p => `<url><loc>https://rismanmattotorang.github.io/durant/${p}</loc></url>`).join('')}</urlset>\n`);
write('durants/index.html', durantsPage({head, volumes, repo}));
write('human/index.html', humanPage({head, volumes, books, repo}));
write('after-durant/index.html', afterPage({head, volumes, emblem, repo, books}));
write('index.html', homePage({head, volumes, release, emblem, repo, books, paths}));
// Search index: [kind, title, where, address, colour, extra words].
const words = c => strip([c.lead, c.body, ...(c.moments || []).flat(), ...(c.people || []).flat()].join(' ')).replace(/\s+/g, ' ');
write('assets/finder.json', JSON.stringify([
  ['Guide', 'Stay human: twelve lamps for the age of AI', 'What to keep in your own hands', 'human/', '#1d2f63', 'values attention doubt conscience mercy justice memory craft beauty dignity courage sharing wonder'],
  ...volumes.map(v => ['Book', `${v.n}. ${v.title}`, v.path ? v.span : `${v.span}, in preparation`, v.path || `#book-${v.n}`, v.field, v.topics.join(' ')]),
  ...books.flatMap(b => b.chapters.flatMap((c, i) => { const at = `book-${b.n}/`; return [
    ['Chapter', strip(c.title), `Book ${b.n}, ${c.short}`, `${at}#${c.id}`, c.field, `${c.short} ${words(c)}`],
    ...c.scenes.map(s => ['Scene', strip(s.title), `Book ${b.n}, ${c.short}`, `${at}#scene-${s.id}`, c.field, strip(s.intro)]),
    ...(c.people || []).map(([p, t]) => ['Person', strip(p), `Book ${b.n}, ${c.short}`, `${at}#${c.id}`, c.field, strip(t)])]; }))]));
write('release.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Story of Civilization//EN', 'BEGIN:VEVENT', `UID:release-${release}@durant`, `DTSTAMP:${release.replace(/-/g, '')}T000000Z`, `DTSTART:${release.replace(/-/g, '')}T000000`, 'DURATION:PT30M', 'SUMMARY:The Story of Civilization opens, with fireworks', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:The library opens at midnight', 'TRIGGER:-PT10M', 'END:VALARM', 'URL:https://rismanmattotorang.github.io/durant/', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'));
write('.nojekyll', '');
console.log('Built docs/ with', books.map(b => b.chapters.length).join(', '), 'chapters.');
