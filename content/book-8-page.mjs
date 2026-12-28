// Words and settings that belong to Book 8's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-8.json', import.meta.url)));
export const page = {
  n: 8, audio: '8/', field: '#23357f', cover: 'cover-8.png', scripts: ['sun-hero', 'sun-1', 'sun-2', 'sun-3', 'sun-4', 'sun-5'],
  desc: 'An interactive, illustrated summary of Book 8 of Will and Ariel Durant’s The Story of Civilization: Europe from 1648 to 1715, with Louis XIV, Molière, Pascal, Cromwell, Milton, Peter the Great, Newton, Locke, Spinoza and Leibniz, with music and narration.',
  hero: 'A picture inlaid in gold wire, ivory and dark wood, like a cabinet made for a king. A gilded barge passes the fountains of Versailles, a canal over a hill, a stage in Paris, a quiet street in Delft, London on fire, a new city on the Neva, the tents before Vienna, a great square in Rome, Spinoza’s window and an apple tree at dusk, and ends with a radio dish under real stars.',
  blurb: 'Book 8 of Will and Ariel Durant’s <i>The Story of Civilization</i>, inlaid in gold and ivory. One man in a palace calls himself the Sun. Another, on a farm, works out what holds the real one in its place.',
  map: ['Seventy years of Europe', 'Press play, or drag the year. Glows mark the places that matter most at that moment. Lines appear when an army, a king or an idea is on the road. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, east: {pts: map.east.pts}, rings: map.rings}),
  finish: {id: 'medal', short: 'Your medal', title: 'Strike your own medal', call: 'Open the mint', next: '#171a3c', field: '#171a3c',
    intro: 'Louis XIV had a whole committee to think of medals for him, and more than three hundred were struck to praise his reign. Here is one for you. Each chapter question you answer correctly adds a sign to its edge. Choose the metal, the middle and the motto, and keep it. Progress is saved only in this browser.'},
  onward: 'The Sun King is dead, and a boy of five is on the throne. In the next book a young man called Voltaire goes to prison for a joke, and comes out a writer. You can return to the first seven books, or see what comes next.',
  critique: [
    'Louis fills the title and the first part. Yet the Durants gave one of the longest parts to what they called the intellectual adventure, and Hobbes, Locke, Spinoza and Leibniz get the pages that other writers would have spent on battles. They tell history through people, so it is lively, and it leans towards the famous.',
    'Historians since then have changed the picture. They see the absolute king as a man who bargained every day with nobles, tax farmers and towns, and was often obeyed only when it suited them. They write much more about the people whom the age bought and sold, about the climate, which was cold, about women who wrote and calculated, and about Newton the alchemist. They no longer speak of one Scientific Revolution as if it had been a single event. We mark later corrections in each chapter.',
    'This edition is an independent study guide. It summarizes in original words and is not affiliated with or endorsed by the Durant estate or the publisher. The pictures are our own drawings, and none of them is a copy or a photograph. We have tried to describe each faith in a way that its own people would recognize. Read the book itself for the full argument and the prose.'],
};
