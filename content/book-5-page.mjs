// Words and settings that belong to Book 5's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-5.json', import.meta.url)));
export const page = {
  n: 5, audio: '5/', field: '#a8451c', cover: 'cover-5.png', scripts: ['rebirth-hero', 'rebirth-1', 'rebirth-2', 'rebirth-3', 'rebirth-4', 'rebirth-5'],
  desc: 'An interactive, illustrated summary of Book 5 of Will Durant’s The Story of Civilization: the Italian Renaissance from Petrarch to Michelangelo and Titian, 1304 to 1576, with music and narration.',
  hero: 'An illustrated Italian landscape in warm light. Landmarks pass from a mountain in Provence to Siena, the dome of Florence, the harbour of Naples, a hill town, Milan with a flying machine, Rome and the unfinished Saint Peter’s, Venice at sunset, and end with a rocket and the Moon.',
  blurb: 'Book 5 of Will Durant’s <i>The Story of Civilization</i>, retold as a journey through Italy. A handful of quarrelsome cities go looking for the past, and find perspective, the printed page, the self and trouble.',
  map: ['Two hundred and seventy years of Italy', 'Press play, or drag the year. Glows mark the places that matter most at that moment. Lines appear when a person, an army, a sickness or an idea is on the road. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, east: {pts: map.east.pts}}),
  finish: {id: 'studiolo', short: 'Your studiolo', title: 'Your studiolo', call: 'Open your study', next: '#4a2512', field: '#2e1a10',
    intro: 'The duke of Urbino had a small room lined with pictures made of wood, one cupboard for each thing he loved. Each chapter question you answer correctly opens one cupboard of yours. Progress is saved only in this browser.'},
  onward: 'Italy has shown what a free person might become. North of the Alps a monk, a scholar and a printing press are about to test it. You can return to the first four books, or see what comes next.',
  critique: [
    'Durant published this volume in 1953. He had meant to put the Renaissance and the Reformation in one book, and found that Italy alone would fill it. He wrote it with open love, and readers have loved it back. Historians noticed that he took much from older scholars, above all Jacob Burckhardt, who in 1860 had described the Renaissance as the birth of modern man.',
    'Most historians today are more careful. Medieval people were individuals too. The rebirth was partly an advertisement written by the people who lived through it. Women, peasants, the enslaved people of the Italian ports, and the debt to the Arabic and Byzantine worlds are thin in his pages. He also liked a good scandal, and repeated some about the Borgias and others that the archives do not support. We mark later corrections in each chapter.',
    'This edition is an independent study guide. It summarizes in original words and is not affiliated with or endorsed by the Durant estate or the publisher. The pictures are our own drawings after famous works, and none of them is a copy or a photograph. Read the book itself for the full argument and the prose.'],
};
