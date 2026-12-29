// The page that honours Will and Ariel Durant.
import {lives, years, slips, beliefs, refs} from '../content/durants.mjs';

// Their study at night. The chair, the board across its arms and the green slips are on record. The rest is imagined.
export const study = volumes => {
  const spines = volumes.slice(0, 11).map((v, i) => `<g><rect x="${66 + i * 21}" y="${92 - (i * 37 % 13)}" width="18" height="${78 + (i * 37 % 13)}" rx="2" fill="${v.field}"/><path d="M${69 + i * 21} ${106 - (i * 37 % 13)}h12" stroke="#ffe3a1" stroke-width="3"/></g>`).join('');
  const old = (x, y, n, s) => Array.from({length: n}, (_, i) => { const h = 50 + (i * 29 + s * 17) % 20; return `<rect x="${x + i * 15}" y="${y - h}" width="13" height="${h}" rx="1.500" fill="${['#8c5a33', '#5d6f52', '#7b3b32', '#a98a55', '#3f5a63'][(i * 3 + s) % 5]}"/>`; }).join('');
  return `<svg class="study" viewBox="0 0 900 560" role="img" aria-label="A study at night. An empty rocking chair has a writing board across its arms. Beside it a second chair stands at a table of green paper slips. Eleven coloured books fill a shelf.">
  <defs><radialGradient id="lamp"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset=".45" stop-color="#ffc766" stop-opacity=".25"/><stop offset="1" stop-color="#ffc766" stop-opacity="0"/></radialGradient><clipPath id="pane"><path d="M610 330V150a95 95 0 0 1 190 0v180z"/></clipPath></defs>
  <rect x="-2000" y="470" width="5000" height="90" fill="#5b2f1b"/><path d="M-2000 471h5000M-2000 500h5000M-2000 532h5000" stroke="#45220f" stroke-width="2"/>
  <ellipse cx="440" cy="516" rx="360" ry="32" fill="#8f2f2a"/><ellipse cx="440" cy="516" rx="330" ry="25" fill="none" stroke="#e0a94c" stroke-width="3"/>
  <g clip-path="url(#pane)"><path d="M600 40h210v300H600z" fill="#0b1a4b"/><g fill="#fff"><circle cx="640" cy="120" r="1.800"/><circle cx="676" cy="88" r="1.400"/><circle cx="744" cy="104" r="2"/><circle cx="772" cy="152" r="1.300"/><circle cx="660" cy="170" r="1.300"/><circle cx="718" cy="176" r="1.600"/></g><circle cx="742" cy="136" r="19" fill="#ffefc2"/><path d="M600 268q60-42 120-14t90-20v110H600z" fill="#13265f"/><g fill="#ffd98a"><circle cx="640" cy="284" r="2.500"/><circle cx="664" cy="296" r="2.500"/><circle cx="702" cy="284" r="2.500"/><circle cx="734" cy="300" r="2.500"/><circle cx="764" cy="286" r="2.500"/><circle cx="782" cy="306" r="2.500"/></g></g>
  <path d="M610 330V150a95 95 0 0 1 190 0v180zM705 55v275M610 200h190" fill="none" stroke="#e7c48c" stroke-width="9"/><path d="M592 334h226" stroke="#e7c48c" stroke-width="13" stroke-linecap="round"/>
  <g><path d="M48 60h262v232H48z" fill="#3b2012"/><path d="M48 60h262v232H48zM48 176h262" fill="none" stroke="#8a5530" stroke-width="11"/>${spines}${old(62, 286, 16, 1)}</g>
  <circle class="glow" cx="452" cy="232" r="290" fill="url(#lamp)"/>
  <g><path d="M452 236v266" stroke="#c79a52" stroke-width="7"/><path d="M418 506q34-20 68 0z" fill="#c79a52"/><path d="M414 238l16-64h44l16 64z" fill="#ffe3a1"/></g>
  <g class="rocker"><path d="M214 498q96 34 204-4" fill="none" stroke="#a4683a" stroke-width="11" stroke-linecap="round"/><path d="M252 500l10-108M376 503l-8-110M262 392l-34-196" stroke="#a4683a" stroke-width="11" stroke-linecap="round"/><path d="M230 208q-6-28 20-30l34 200-26 8z" fill="#1d3f8f"/><path d="M252 380h122q10 0 10 12t-10 12H262z" fill="#24509f"/><path d="M262 330h118M372 332v58" stroke="#a4683a" stroke-width="10" stroke-linecap="round"/><path d="M286 322l112-8 4 11-112 8z" fill="#e7c48c"/><path d="M312 317l58-4 3-5-58 4z" fill="#fff"/><path d="M356 306l22-24" stroke="#f4b52e" stroke-width="4" stroke-linecap="round"/></g>
  <g><path d="M520 404h190" stroke="#a4683a" stroke-width="13" stroke-linecap="round"/><path d="M536 408l-8 92M694 408l8 92" stroke="#a4683a" stroke-width="9" stroke-linecap="round"/>
    <path d="M536 366h70v32h-70z" fill="#7a4524"/><g fill="#7cc49b"><path d="M542 344h12v24h-12zM557 338h12v30h-12zM572 346h12v22h-12zM587 340h12v28h-12z"/></g><path d="M624 392h52v7h-52zM628 384h46v7h-46z" fill="#7cc49b"/><path d="M630 376h42v7h-42z" fill="#fff"/></g>
  <g><path d="M752 500l6-96M838 500l-6-96" stroke="#a4683a" stroke-width="10" stroke-linecap="round"/><path d="M742 392h106q8 0 8 10t-8 10H742q-8 0-8-10t8-10z" fill="#c8562c"/><path d="M826 394l10-150q16-12 28 4l-12 150z" fill="#a3401f"/><path d="M772 390q0-18 20-18h32v20z" fill="#e0a94c"/></g>
  <g class="slips" fill="#9fdcb9">${[0, 1, 2].map(i => `<g style="--d:${i * 2.4}s"><rect x="-13" y="-8" width="26" height="16" rx="1.500"/><path d="M-8-2H8M-8 3H4" stroke="#2c6b4a" stroke-width="1.800"/></g>`).join('')}</g>
</svg>`; };

const temple = `<svg class="temple" viewBox="0 0 560 330" aria-hidden="true"><path d="M20 306h520v18H20zM40 288h480v18H40z" fill="#c9b48a"/>${slips.map((s, i) => { const x = 62 + i * 78; return `<g class="col"><path d="M${x} 288V118h46v170z" fill="#f0e2c0"/><path d="M${x + 12} 126v154M${x + 23} 126v154M${x + 34} 126v154" stroke="#c9b48a" stroke-width="3"/><path d="M${x - 7} 106h60v12h-60zM${x - 5} 280h56v8h-56z" fill="#e2cfa3"/></g>`; }).join('')}
  <g class="roof"><path d="M42 84h476v22H42z" fill="#e2cfa3"/><path d="M34 84 280 8l246 76z" fill="#1d3f8f"/><path d="M34 84 280 8l246 76z" fill="none" stroke="#f4b52e" stroke-width="7" stroke-linejoin="round"/><path d="M262 66h36v-10h-8V44h-20v12h-8z" fill="#f4b52e"/></g></svg>`;

export const durantsPage = ({head, volumes, repo}) => head('Will and Ariel Durant', 'Who wrote The Story of Civilization: the lives of Will and Ariel Durant, how they worked, what they believed, and why this library is dedicated to them.', '../', 'cover.png')
  .replace('</head>', '<link rel="stylesheet" href="../assets/home.css">\n<link rel="stylesheet" href="../assets/durants.css">\n</head>') + `
<body class="home plans duo">
<nav class="top" aria-label="Page"><a class="home-link" href="../">The Story of Civilization</a><a href="#lives"><span>Their lives</span></a><a href="#work"><span>How they worked</span></a><a href="#shelf"><span>Eleven books</span></a><a href="#thanks"><span>Our promise</span></a></nav>
<main>
<header class="room"><div class="wrap"><div><h1>Will and Ariel Durant</h1><p>Two people sat down in the evening light to tell the whole story of civilization. They worked at it for almost fifty years. This library is dedicated to them.</p></div>${study(volumes)}</div></header>
<section class="band" id="lives"><div class="wrap twins">${lives.map(l => `
  <article style="--field:${l.field}"><header><h2>${l.name}</h2><dl><dt>Born</dt><dd>${l.born}</dd><dt>Died</dt><dd>${l.died}</dd></dl></header>${l.text.map(t => `<p>${t}</p>`).join('')}</article>`).join('')}
</div></section>
<section class="band thread"><div class="wrap"><header class="intro"><h2>Two lives become one work</h2><p>Will’s dates are blue and Ariel’s are red. What they did together stands on a card of its own.</p></header>
  <ol class="lanes">${years.map(([y, l, t, d]) => `<li class="${l}"><b>${y}</b><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div></section>
<section class="band work" id="work"><div class="wrap">
  <header class="intro"><h2>How they worked</h2><p>From about 1935 they worked seven days a week, from eight in the morning until ten at night. For each volume they read some five hundred books. Sources went on green slips and thoughts on white paper. Will wrote in a rocking chair, with a board across its arms.</p></header>
  <div class="raise"><div class="notes"><h3>Raise Athens, about 430 BC</h3><p>Most histories keep one kind of note. Pick up a slip, and then the others.</p>
    <ul>${slips.map(([k, t, only]) => `<li><button type="button" aria-pressed="true" data-only="${only}"><strong>${k}</strong><span>${t}</span></button></li>`).join('')}</ul></div>
    <div class="stand">${temple}<p class="verdict" role="status">With all six it is an age. The people who voted also prayed, dug, wept at the theatre and caught the plague.</p></div></div>
  <blockquote><p>“We believe that the historian should present the whole life of a people at a given period.”</p><footer>Will Durant to Roy Newquist, 1967. The Durants called it integral history. <a href="../book-2/#pericles">Walk through Athens in Book 2</a></footer></blockquote>
</div></section>
<section class="band shelf" id="shelf"><div class="wrap"><header class="intro"><h2>Eleven books in forty years</h2><p>Six carry his name and five carry both. Take one down to read our version of it.</p></header>
  <div class="cases">${[[0, 6, 'by Will Durant', '1935 to 1957'], [6, 11, 'by Will and Ariel Durant', '1961 to 1975']].map(([a, b, by, when]) => `<div class="case" style="--n:${b - a}"><div class="row">${volumes.slice(a, b).map(v => `<a href="../${v.path}" style="--field:${v.field};--ink:${v.n === 1 ? '#241800' : '#fff'}"><small>${v.year}</small><span>${v.title}</span><b>${v.n}</b></a>`).join('')}</div><p><strong>${by}</strong> ${when}</p></div>`).join('')}</div></div></section>
<section class="band believe"><div class="wrap"><header class="intro"><h2>What they believed</h2><p>We put these in our own words. Their short book <cite>The Lessons of History</cite>, from 1968, gives them in theirs.</p></header>
  <dl class="four">${beliefs.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></section>
<section class="band thanks" id="thanks"><div class="wrap"><h2>What we owe them, and what we add</h2><div class="cols3">
  <div><h3>We keep</h3><p>The whole life of an age, told through people. Asia at the beginning. Praise and blame on the same page. Sentences that a tired reader can enjoy.</p></div>
  <div><h3>We check</h3><p>Two people cannot master everything. The Durants relied mostly on other scholars and never claimed to be specialists, who have disputed parts of the work. Some of their views have aged. Where research has moved on, we follow it.</p></div>
  <div><h3>We add</h3><p>They left notes for a book on the age of Darwin, and an outline for one on Einstein. Our four books are not those. They are new work after the same method, up to the last night of 2026.</p></div></div>
  <p class="vow">Nobody can say what they would have made of thinking machines. The hope that science and the life of the spirit will meet again in a new golden age is ours. They gave us the way to judge it: look at the whole life of the people, and ask what they handed on.</p>
  <p class="acts"><a class="btn" href="../book-1/">Start the story with Book 1</a><a class="btn quiet" href="../after-durant/">See Books 12 to 15</a></p></div></section>
<section class="band about"><div class="wrap cols"><div><h2>Where this comes from</h2><p>The study is our own drawing, imagined from accounts of how they worked. This is an independent tribute, not connected with the Durant estate or their publisher.</p></div><ul>${refs.map(([t, u, w]) => `<li><a href="${u}">${t}</a>, ${w}</li>`).join('')}</ul></div></section>
</main>
<footer class="band end"><div class="wrap"><p><a href="../">All fifteen books</a></p><p><a href="../after-durant/">Books 12 to 15</a></p><p><a href="${repo}">Source on GitHub</a></p></div></footer>
<script src="../assets/durants.js"></script>
</body>
</html>
`;
