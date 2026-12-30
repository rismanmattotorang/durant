// Stay human: twelve lamps for the age of AI. A guide that leads back into all fifteen books.
import {lamps} from '../content/human.mjs';

const lamp = (l, i) => `<g class="hang" data-lamp="${l.id}" style="--i:${i}" transform="translate(${70 + i * 96} 0)"><path class="cord" d="M0-40V${64 + [0, 34, 10, 52, 22, 44][i % 6]}"/><g transform="translate(0 ${64 + [0, 34, 10, 52, 22, 44][i % 6]})"><circle class="halo" cy="38" r="78"/><path class="cap" d="M-15 0h30l5 11h-40z"/><path class="glass" d="M-19 11h38q17 28 0 56h-38q-17-28 0-56z"/><path class="flame" d="M0 24q13 16 0 32-13-16 0-32z"/><path class="lead" d="M-29 39h58M0 11v56"/><path class="cap" d="M-20 67h40l-6 9h-28z"/></g></g>`;

export const humanPage = ({head, volumes, books, repo}) => {
  const by = Object.fromEntries(books.map(b => [b.n, b]));
  const who = ([n, id, name, t]) => { const c = by[n].chapters.find(c => c.id === id); if (!c) throw Error(`human.mjs: no chapter ${id} in Book ${n}`); return `<li style="--field:${volumes[n - 1].field}"><a href="../book-${n}/#${id}"><strong>${name}</strong><span>${t}</span><small>Book ${n}, ${c.short}</small></a></li>`; };
  return head('Stay human: twelve lamps for the age of AI', 'A guide for people who enter the age of AI: twelve things to keep in human hands, each with witnesses from fifteen books of world history.', '../', 'cover.png')
    .replace('</head>', '<link rel="stylesheet" href="../assets/home.css">\n<link rel="stylesheet" href="../assets/human.css">\n</head>') + `
<body class="home plans human">
<a class="skip" href="#lamps">Go to the twelve lamps</a>
<nav class="top" aria-label="Page"><a class="home-link" href="../">The Story of Civilization</a><a href="#lamps"><span>Twelve lamps</span></a><a href="#yours"><span>Your lamps</span></a><a href="../book-15/#unwritten"><span>The last chapter</span></a></nav>
<main>
<header class="night"><svg class="row all" viewBox="0 0 1196 250" role="img" aria-label="Twelve lamps hanging in a row. All of them are lit until you choose, and then only yours.">${lamps.map(lamp).join('')}</svg>
  <div class="wrap"><h1>Stay human</h1><p>Machines can now write, count, draw and advise. In every age before this one a new tool took over some work, and people had to find out what was still theirs. Here are twelve things that were never the tool’s to begin with. Fifteen books of witnesses stand behind them, from Baghdad and Athens, Delhi and Montgomery.</p>
  <p class="acts"><a class="btn" href="#lamps">Choose your three</a></p></div></header>
<section class="band lamps" id="lamps"><div class="wrap">
  <header class="intro"><h2>Twelve lamps to keep lit</h2><p>Nobody keeps all twelve. Choose three that you mean, and leave the rest for another year.</p></header>
  ${lamps.map(l => `<article id="${l.id}"><header><h3>${l.name}</h3><p>${l.say}</p><button type="button" class="btn" data-light="${l.id}" aria-pressed="false" hidden>Keep this one lit</button></header>
    <div><ul class="who">${l.who.map(who).join('')}</ul>
    <dl><div><dt>What a machine can do</dt><dd>${l.hand}</dd></div><div><dt>What stays with you</dt><dd>${l.keep}</dd></div><div class="week"><dt>Try it this week</dt><dd>${l.week}</dd></div></dl></div></article>`).join('\n  ')}
</div></section>
<section class="band yours" id="yours"><div class="wrap">
  <div class="card" id="card"><h2>My lamps</h2><p class="none" id="none">Choose up to three lamps above, and they will be written here, with something to try for each.</p><ul id="mine"></ul><p class="stamp">From The Story of Civilization, fifteen books on what people have handed on.</p></div>
  <div><h2>Put it where you work</h2><p>Print the card and stand it beside the screen. Your choice stays in this browser and is sent nowhere.</p><p class="acts"><button type="button" class="btn" id="print" hidden>Print my card</button><a class="btn quiet" href="../book-15/#unwritten">Read the unwritten chapter</a></p>
  <p class="fine">The choice of these twelve is ours, and so is the wording. An AI model helped to write this page too, so weigh the first column with care. Other traditions would count differently, and you may. The deeds are told, with their sources and their doubts, in the chapters that the names lead to.</p></div>
</div></section>
</main>
<footer class="band end"><div class="wrap"><p><a href="../">All fifteen books</a></p><p><a href="../durants/">Will and Ariel Durant</a></p><p><a href="${repo}">Source on GitHub</a></p><p class="made">Made with the help of an AI model, Claude, by the company Anthropic. It can be wrong, so check what matters to you against the sources.</p></div></footer>
<script src="../assets/human.js"></script>
</body>
</html>
`;
};
