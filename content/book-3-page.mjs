// Words and settings that belong to Book 3's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-3.json', import.meta.url)));
export const page = {
  n: 3, audio: '3/', field: '#8f2030', cover: 'cover-3.png', scripts: ['rome-hero', 'rome-1', 'rome-2', 'rome-3', 'rome-4'],
  desc: 'An interactive, illustrated summary of Book 3 of Will Durant’s The Story of Civilization: Rome and the first Christians, to AD 325, with music and narration.',
  hero: 'An illustrated Italian coast. Landmarks pass from an Etruscan tomb to the Forum, an aqueduct, the Colosseum, Vesuvius, the Pantheon, a house church and Constantinople, and end at a rocket under the stars.',
  blurb: 'Book 3 of Will Durant’s <i>The Story of Civilization</i>, retold as a journey. A town of farmers gains the world, loses its freedom, and is changed by a teacher from one of its smallest provinces.',
  map: ['A thousand years of one empire', 'Press play, or drag the year. Glows mark the places that matter most at that moment. Lines appear when armies, goods or ideas are known to have travelled. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, east: {pts: map.east.pts}}),
  finish: {id: 'mosaic', short: 'Your mosaic', title: 'Your mosaic floor', call: 'Lay your mosaic', next: '#1f5f6b', field: '#1f5f6b',
    intro: 'Rich Romans walked on pictures made of thousands of small stones. Each chapter question you answer correctly lays one panel of yours. Progress is saved only in this browser.'},
  onward: 'Rome’s Church outlived Rome’s empire. You can return to the first two books, or see what comes next.',
  critique: [
    'Durant wrote this volume during the Second World War and published it in 1944. He admitted that he saw his own century in Rome’s last one. Reviewers liked its sweep and its fairness, and specialists found it too trusting of colourful sources. He tells the story of Christianity as a former seminarian who had left the Church with respect.',
    'Our sources share a tilt. Most were written by senators, or by men who admired them, and Carthage, Gaul and the enslaved had no historian whose work survives. For the first Christians, nearly everything comes from believers. We say so in the chapters where it matters most.',
    'This edition is an independent study guide. It summarizes in original words, marks later corrections, and is not affiliated with or endorsed by the Durant estate or the publisher. It describes what historians can discuss about religious figures, and leaves faith to the reader. Read the book itself for the full argument and the prose.'],
};
