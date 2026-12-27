// Words and settings that belong to Book 4's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-4.json', import.meta.url)));
export const page = {
  n: 4, audio: '4/', field: '#2b2a78', cover: 'cover-4.png', scripts: ['faith-hero', 'faith-1', 'faith-2', 'faith-3', 'faith-4'],
  desc: 'An interactive, illustrated summary of Book 4 of Will Durant’s The Story of Civilization: Byzantium, Islam, medieval Judaism and Christian Europe, AD 325 to 1300, with music and narration.',
  hero: 'An illustrated coast at dusk. Landmarks pass from the walls of Rome to Hagia Sophia, the Dome of the Rock, round Baghdad, an Irish monastery, a Viking fjord, the arches of Córdoba, Mont Saint-Michel and Chartres, and end at an observatory under the stars.',
  blurb: 'Book 4 of Will Durant’s <i>The Story of Civilization</i>, retold as a journey. Three faiths share one sea. They translate, quarrel, pray and build, and hand the modern world its numbers, its universities and its doubts.',
  map: ['A thousand years, three faiths, one map', 'Press play, or drag the year. Glows mark the places that matter most at that moment. Lines appear when armies, books or ideas are known to have travelled. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, east: {pts: map.east.pts}}),
  finish: {id: 'rose', short: 'Your rose window', title: 'Your rose window', call: 'Light your window', next: '#6e1f4e', field: '#1c1840',
    intro: 'A cathedral window was paid for one pane at a time. Each chapter question you answer correctly lights one pane of yours. Progress is saved only in this browser.'},
  onward: 'Dante closes the Age of Faith, and a painter in Florence is about to open the next one. You can return to the first three books, or see what comes next.',
  critique: [
    'Durant published this volume in 1950, and it is the longest of the first four. He gave Islam almost two hundred pages and medieval Judaism its own section, which was rare in a general history of his day. Reviewers praised that breadth. Scholars of Islam and Byzantium have since corrected many details, and find his picture of long decline too simple.',
    'He leaned on translations, and he loved a good story, even one that he labelled as legend. Women, peasants, the enslaved and Africa south of the Sahara appear less than they should. So do the pagan Slavs, who left no books. We mark later corrections in each chapter.',
    'This edition is an independent study guide. It summarizes in original words and is not affiliated with or endorsed by the Durant estate or the publisher. It describes what historians can discuss about Muhammad, the saints and the scriptures, and leaves faith to the reader. It shows no image of the Prophet. Read the book itself for the full argument and the prose.'],
};
