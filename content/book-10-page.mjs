// Words and settings that belong to Book 10's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-10.json', import.meta.url)));
export const page = {
  n: 10, audio: '10/', field: '#2f78b8', cover: 'cover-10.png', scripts: ['cameo-hero', 'cameo-1', 'cameo-2', 'cameo-3', 'cameo-4', 'cameo-5'],
  desc: 'An interactive, illustrated summary of Book 10 of Will and Ariel Durant’s The Story of Civilization: Europe from 1756 to 1789, with Rousseau, Goya, Joseph II, Haydn, Mozart, Catherine the Great, Lessing, Kant, Goethe, Watt, Johnson, Wedgwood, Adam Smith and the road to the Bastille, with music and narration.',
  hero: 'A long frieze of white figures on coloured stoneware, like the jasper of Josiah Wedgwood. A small balloon drifts past a man writing by a lake, a chess-playing machine in Vienna, a boy at a keyboard, a great stone being dragged to the sea, a philosopher on his walk, a poet’s garden, a steam engine, a potter’s kiln, a balloon crowd in Paris and the towers of the Bastille, and ends beside a radio dish under real stars.',
  blurb: 'Book 10 of Will and Ariel Durant’s <i>The Story of Civilization</i>, which won the Pulitzer Prize, told in white reliefs on blue stoneware. A watchmaker’s son says that cleverness has made us unhappy. A child plays for an empress. Kings read philosophy, and Paris runs out of bread.',
  map: ['Thirty years, and a storm at the end', 'Press play, or drag the year. Glows mark the places that matter most at that moment. Lines appear when a thinker, an army or a balloon is on the road. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, rings: map.rings}),
  finish: {id: 'medal', short: 'Your cameo', title: 'Fire your own cameo', call: 'Open the pottery', next: '#1d2c4c', field: '#1d2c4c',
    intro: 'Wedgwood put emperors, poets and friends on small blue medallions. Here is an empty one for you. Each chapter question you answer correctly adds a leaf to its wreath. Choose the profile, the colour of the clay and the words underneath, fire it, and keep it. Progress is saved only in this browser.'},
  onward: 'The gate of the Bastille is open. In the next book the revolution will eat its own children, and an artillery officer from Corsica will pick up the crown. You can return to the first nine books, or see what comes next.',
  critique: [
    'The Durants meant this to be their last volume. They built it round one man whom they pitied more than they admired, and let half of Europe pass by behind him. It won the Pulitzer Prize for general nonfiction in 1968. It is long, generous and full of music, and it loves a good story, sometimes more than it doubts it.',
    'Historians since then have widened the view. They have followed the sugar and the cotton back to the people who were made to grow them, listened to servants and serfs, and asked what the great declarations left out. Many of the famous anecdotes have been weighed, and some, such as the painted villages of Potemkin and the cake of the queen, have not survived. We mark later corrections in each chapter.',
    'This edition is an independent study guide. It summarizes in original words and is not affiliated with or endorsed by the Durant estate or the publisher. The pictures are our own drawings, and none of them is a copy or a photograph. We have tried to describe believers and unbelievers in a way that their own people would recognize. Read the book itself for the full argument and the prose.'],
};
