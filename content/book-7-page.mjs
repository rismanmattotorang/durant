// Words and settings that belong to Book 7's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-7.json', import.meta.url)));
export const page = {
  n: 7, audio: '7/', field: '#16697a', cover: 'cover-7.png', scripts: ['reason-hero', 'reason-1', 'reason-2', 'reason-3', 'reason-4', 'reason-5'],
  desc: 'An interactive, illustrated summary of Book 7 of Will and Ariel Durant’s The Story of Civilization: Europe from 1558 to 1648, with Elizabeth, Shakespeare, Bacon, Cervantes, Montaigne, Rembrandt, Kepler, Galileo and Descartes, with music and narration.',
  hero: 'A toy theatre of cut paper, lit from below by candles. The scenery slides past from the Thames and the Globe to the burning ships off Calais, the windmills of La Mancha, Montaigne’s tower, a Dutch canal, the Vasa, the square of Isfahan, a ruined German village, Tycho’s island and Galileo’s balcony, and ends with a radio dish under real stars.',
  blurb: 'Book 7 of Will and Ariel Durant’s <i>The Story of Civilization</i>, played in a paper theatre by candlelight. Europe kills for certainty for ninety years. In the wings a few people learn how to doubt, and how to find out.',
  map: ['Ninety years of Europe', 'Press play, or drag the year. Glows mark the places that matter most at that moment. Lines appear when a fleet, an army or an idea is on the road. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, east: {pts: map.east.pts}, rings: map.rings}),
  finish: {id: 'starmap', short: 'Your star map', title: 'Your star map', call: 'Open the observatory', next: '#0c1430', field: '#0c1430',
    intro: 'In 1603 Johann Bayer drew the figures of the sky on fifty-one copper plates, and gave the stars their letters. Here is an empty sky. Each chapter question you answer correctly lights one new constellation. Turn it, name it, and keep it. Progress is saved only in this browser.'},
  onward: 'The armies go home, and the reasoners stay at work. In the next book a king calls himself the Sun, and an Englishman explains what the real one does. You can return to the first six books, or see what comes next.',
  critique: [
    'This is the first volume that carries two names. Ariel Durant had worked on all of the others, and in 1961 Will put her on the title page where she belonged. They had meant to stop here. The book had grown so rich, they said, that the age of reason could only begin in it.',
    'Historians since then have changed the lighting. They see less of a march from faith to reason, and more of people like Kepler, Bacon and Napier in whom the two were never apart. They give more room to women, servants and craftsmen, and to those who paid for European wealth in Potosí, Banda and West Africa. They no longer think that Spain simply declined, or that most of Germany died. We mark later corrections in each chapter.',
    'This edition is an independent study guide. It summarizes in original words and is not affiliated with or endorsed by the Durant estate or the publisher. The pictures are our own drawings, and none of them is a copy or a photograph. We have tried to describe each faith in a way that its own people would recognize. Read the book itself for the full argument and the prose.'],
};
