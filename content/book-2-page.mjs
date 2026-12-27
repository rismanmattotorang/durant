// Words and settings that belong to Book 2's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-2.json', import.meta.url)));
export const page = {
  n: 2, audio: '2/', field: '#1f6f9f', cover: 'cover-2.png', scripts: ['greece-hero', 'greece-1', 'greece-2', 'greece-3'],
  desc: 'An interactive, illustrated summary of Book 2 of Will Durant’s The Story of Civilization: Greece from Crete to the Roman conquest, with music and narration.',
  hero: 'An illustrated Greek coast. Landmarks pass from the palace of Knossos to the lighthouse of Alexandria and a night sky.',
  blurb: 'Book 2 of Will Durant’s <i>The Story of Civilization</i>, retold as a voyage. A few quarrelsome cities try out democracy, tragedy, geometry and doubt, and leave us questions we still need for the age of AI.',
  map: ['Three thousand years around one sea', 'Press play, or drag the year. Glows mark Greek cities and their neighbours while they mattered most. Lines appear when people or ideas are known to have travelled. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, east: {pts: map.east.pts, ll: map.east.ll}}),
  finish: {id: 'amphora', short: 'Your vase', title: 'Your painted vase', call: 'Paint your vase', next: '#b5532a', field: '#a3451f',
    intro: 'Winners at Athens took home a painted jar of olive oil. Each chapter question you answer correctly paints one figure on yours. Progress is saved only in this browser.'},
  onward: 'Greece handed its books to Rome. You can return to Book 1, or see what comes next.',
  critique: [
    'Durant wrote for general readers and published this volume in 1939, as Europe went to war. Early reviewers praised its warmth and range, and found some of the chapters on literature thin. He judges freely, compares ancient parties with modern ones, and gives great men more room than most historians would now.',
    'Our sources share a tilt. Nearly every Greek writer who survives was a free man, and most lived in or wrote about Athens. Women, slaves and the other thousand cities are heard mainly through archaeology.',
    'This edition is an independent study guide. It summarizes in original words, marks later corrections in every chapter, and is not affiliated with or endorsed by the Durant estate or the publisher. Read the book itself for the full argument and the prose.'],
};
