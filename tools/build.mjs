// Builds the static site in docs/ from content/. No dependencies: node tools/build.mjs
import fs from 'node:fs';
import {volumes} from '../content/series.mjs';
import {book} from '../content/book-1.mjs';

const root = new URL('../', import.meta.url);
const write = (p, s) => fs.writeFileSync(new URL('docs/' + p, root), s);
const map = JSON.parse(fs.readFileSync(new URL('content/map.json', root)));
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
</head>`;

const scene = s => `
    <section class="scene" id="scene-${s.id}" aria-labelledby="h-${s.id}">
      <header><h3 id="h-${s.id}">${s.title}</h3><p>${s.intro}</p></header>
      <div class="stage" data-scene="${s.id}"><p class="nojs">This part is interactive and needs JavaScript.</p></div>
    </section>`;

const chapter = (c, i) => `
<article class="chapter${c.beyond ? ' beyond' : ''}" id="${c.id}" style="--field:${c.field};--on:${c.ink}">
  <header class="band opener">
    <svg class="motif" data-motif="${c.id}" aria-hidden="true"></svg>
    <div class="wrap">
      <p class="where">Chapter ${i + 1} · ${c.dates}</p>
      <h2>${c.title}</h2>
      <p class="lead">${c.lead}</p>
      <p class="src">${c.beyond || `Follows Durant: ${c.durant}`}</p>
      <button class="listen" type="button" data-listen="${c.id}" hidden>Listen to this chapter</button>
    </div>
  </header>
  <div class="band"><div class="wrap">
    ${c.scenes.length ? scene(c.scenes[0]) : ''}
    ${c.body ? `<div class="prose">${c.body}
    </div>` : ''}
    ${c.scenes.slice(1).map(scene).join('')}
    ${c.link ? `<section class="link" aria-label="Then, now, next">
      <div><h3>Then</h3><p>${c.link.then}</p></div>
      <div><h3>In the AI era</h3><p>${c.link.now}</p></div>
      <div class="maybe"><h3>If we make contact <small>speculation</small></h3><p>${c.link.next}</p></div>
    </section>` : ''}
    <div class="foot">
      ${c.since ? `<aside class="since"><h3>What we know since 1935</h3><p>${c.since}</p></aside>` : ''}
      <form class="quiz" data-quiz="${c.id}" data-a="${c.quiz.a}" data-why="${c.quiz.why.replace(/"/g, '&quot;')}">
        <fieldset><legend>${c.quiz.q}</legend>
        ${c.quiz.o.map((o, k) => `<label><input type="radio" name="q-${c.id}" id="q-${c.id}-${k}" value="${k}"><span>${o}</span></label>`).join('\n        ')}
        </fieldset><p class="verdict" role="status"></p>
      </form>
    </div>
  </div></div>
</article>`;

const bookPage = head(`${book.title}, an interactive edition`, 'An interactive, illustrated summary of Book 1 of Will Durant’s The Story of Civilization, from the first cities to the AI era.', '../', 'cover.png') + `
<body class="book">
<a class="skip" href="#foundations">Skip to chapter 1</a>
<nav class="top" aria-label="Book">
  <a class="home" href="../">The Story of Civilization</a>
  <div class="ticks" id="ticks">${book.chapters.map((c, i) => `<a href="#${c.id}" style="--field:${c.field}" title="${i + 1}. ${c.short}" aria-label="Chapter ${i + 1}, ${c.short}"></a>`).join('')}</div>
  <button id="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Chapters</button>
</nav>
<div id="menu" hidden><ol>${book.chapters.map(c => `<li><a href="#${c.id}">${c.short}</a></li>`).join('')}</ol></div>
<header class="hero" id="top">
  <svg id="river" role="img" aria-label="An illustrated river landscape. Monuments pass from the pillars of Göbekli Tepe to a radio telescope under the stars."></svg>
  <div class="hero-text">
    <h1>Our Oriental Heritage</h1>
    <p>Book 1 of Will Durant’s <i>The Story of Civilization</i>, retold as an interactive journey from the first cities to the AI era, and to the question of who else might be out there.</p>
    <p class="go"><a class="btn" href="#atlas">Start reading</a></p>
  </div>
  <div class="river-ui">
    <button id="river-play" type="button" aria-label="Pause the journey">Pause</button>
    <input id="river-t" type="range" min="0" max="1000" value="0" aria-label="Travel through time">
    <output id="river-out" for="river-t"></output>
  </div>
</header>
<main>
<section class="band atlas" id="atlas"><div class="wrap">
  <header class="intro"><h2>Six thousand years on one map</h2>
  <p>Press play, or drag the year. Glows mark where each civilization was centred, not its borders. Lines appear when an idea is known to have travelled. Select a place to read its chapter.</p></header>
  <div class="stage" data-scene="atlas"><p class="nojs">This part is interactive and needs JavaScript.</p></div>
</div></section>
${book.chapters.map(chapter).join('\n')}
<section class="band finish" id="seal"><div class="wrap">
  <header class="intro"><h2>Your cylinder seal</h2>
  <p>In Mesopotamia a person signed by rolling a carved stone across wet clay. Each chapter question you answer correctly carves one figure into yours. Progress is saved only in this browser.</p></header>
  <div class="stage" data-scene="seal"><p class="nojs">This part is interactive and needs JavaScript.</p></div>
</div></section>
<section class="band about" id="sources"><div class="wrap cols">
  <div><h2>Read it critically</h2>
  <p>Durant wrote for general readers and in 1935. The Egyptologist James Breasted reviewed the volume harshly, while newspaper critics called it a masterpiece. Both reactions make sense. He is generous and vivid, and he also generalizes about whole peoples in ways historians no longer do. “Oriental” itself groups together cultures that never thought of themselves as one.</p>
  <p>This edition is an independent study guide. It summarizes in original words, marks later corrections in every chapter, and is not affiliated with or endorsed by the Durant estate or the publisher. Read the book itself for the full argument and the prose.</p></div>
  <div><h2>Sources</h2><ul>${book.sources.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>
  <p>Dates are approximate and follow common modern chronologies unless a chapter says otherwise. Map outline: Natural Earth.</p></div>
</div></section>
</main>
<footer class="band end"><div class="wrap"><p><a href="../">All eleven volumes</a></p><p><a href="../paper/">The design paper</a></p><p><a href="${repo}">Source on GitHub</a></p></div></footer>
<script>window.BOOK=${JSON.stringify({chapters: book.chapters.map(c => ({id: c.id, short: c.short, field: c.field, ink: c.ink}))}).replace(/</g, '\\u003c')};window.MAP=${JSON.stringify({w: map.w, h: map.h, pts: map.pts})};</script>
<script src="../assets/core.js"></script>
<script src="../assets/river.js"></script>
<script src="../assets/scenes-1.js"></script>
<script src="../assets/scenes-2.js"></script>
</body>
</html>
`;

const seriesPage = head('The Story of Civilization, interactive', 'An interactive, illustrated companion to Will and Ariel Durant’s eleven volumes. Book 1 is open.', '', 'cover.png') + `
<body class="series">
<main>
<header class="band shelf-head"><div class="wrap"><h1>The Story of Civilization</h1>
<p>An interactive companion to the eleven volumes Will and Ariel Durant wrote between 1935 and 1975. Book 1 is open. The others will follow, one at a time.</p></div></header>
<section class="band shelf-band"><div class="wrap">
<ol class="shelf">${volumes.map(v => `
<li class="${v.path ? 'open' : 'closed'}" style="--h:${[100, 84, 90, 97, 86, 91, 88, 85, 92, 96, 89][v.n - 1]}%">${v.path ? `<a href="${v.path}">` : '<div>'}<span class="num">${v.n}</span><strong>${v.title}</strong><small>${v.year}</small>${v.path ? '</a>' : '</div>'}</li>`).join('')}
</ol>
<div class="feature"><a class="btn" href="book-1/">Open Book 1</a><p>${strip(book.chapters.length + '')} chapters and ${book.chapters.reduce((n, c) => n + c.scenes.length, 0) + 2} interactive scenes, from Göbekli Tepe to the search for other civilizations.</p></div>
<table class="stack"><thead><tr><th>Volume</th><th>Covers</th><th>Status</th></tr></thead><tbody>${volumes.map(v => `
<tr><td>${v.n}. ${v.title}, ${v.year}</td><td>${v.scope}</td><td>${v.path ? `<a href="${v.path}">Open</a>` : 'Planned'}</td></tr>`).join('')}
</tbody></table>
<p class="fine">Volumes 7 to 11 are credited to Will and Ariel Durant together. This is an independent study guide, not affiliated with the Durant estate or the publisher.</p>
</div></section>
</main>
<footer class="band end"><div class="wrap"><p><a href="paper/">The design paper</a></p><p><a href="${repo}">Source on GitHub</a></p></div></footer>
</body>
</html>
`;

write('assets/land.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map.w} ${map.h}"><path fill="#fff" d="${map.land}"/></svg>`);
write('book-1/index.html', bookPage);
write('index.html', seriesPage);
write('.nojekyll', '');
console.log('Built docs/ with', book.chapters.length, 'chapters.');
