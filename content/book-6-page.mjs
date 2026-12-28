// Words and settings that belong to Book 6's page and not to any one chapter.
import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('map-6.json', import.meta.url)));
export const page = {
  n: 6, audio: '6/', field: '#1f6b52', cover: 'cover-6.png', scripts: ['reform-hero', 'reform-1', 'reform-2', 'reform-3', 'reform-4', 'reform-5'],
  desc: 'An interactive, illustrated summary of Book 6 of Will Durant’s The Story of Civilization: Europe from Wyclif to Calvin, 1300 to 1564, with Gutenberg, Columbus, Luther, Copernicus and Suleiman, with music and narration.',
  hero: 'An illustrated landscape in the style of a coloured woodcut. Landmarks pass from the gate of London to Joan of Arc’s Rouen, van Eyck’s Ghent, the walls of Constantinople, a printing shop in Mainz, three ships on the ocean, the church door at Wittenberg, Geneva and its lake, the tower of Copernicus, and end with a field of radio telescopes at night.',
  blurb: 'Book 6 of Will Durant’s <i>The Story of Civilization</i>, retold as a journey through a continent that is learning to read. A machine copies a complaint, an ocean is crossed, the earth is moved, and everyone has to decide whom to believe.',
  map: ['Two hundred and sixty years of Europe', 'Press play, or drag the year. Glows mark the places that matter most at that moment. Lines appear when a person, a book or an army is on the road. Select a place to read its chapter.'],
  mapData: () => ({w: map.w, h: map.h, pts: map.pts, east: {pts: map.east.pts}, old: {pts: map.old.pts}}),
  finish: {id: 'broadside', short: 'Your broadside', title: 'Your broadside', call: 'Open the print shop', next: '#4a3a22', field: '#241c14',
    intro: 'The news of the Reformation went round on single printed sheets with a picture for those who could not read. Each chapter question you answer correctly cuts one small woodcut for yours. Print it, colour it, and keep it. Progress is saved only in this browser.'},
  onward: 'Everyone in Europe can now quote Scripture at everyone else. In the next book Shakespeare listens to them, Galileo looks up, and an age that is tired of certainty begins to reason. You can return to the first five books, or see what comes next.',
  critique: [
    'Durant published this volume in 1957, and told his readers at the start that he had been brought up a Catholic, had lost the faith and kept the affection. He tried to let each side speak in turn. Reviewers on both sides said that he had been kinder to the other one, which is perhaps the best that a historian of religion can hope for.',
    'Historians have since moved a good many of his lamps. They no longer see the Church of 1500 as simply decayed, since people were attending and giving as never before. They look at many reformations, at villages as well as doctors, at women, and at the peoples of Africa and America, whom Durant met mostly on the beach. Some of his good stories, such as the hammer at the door, are now doubtful. We mark later corrections in each chapter.',
    'This edition is an independent study guide. It summarizes in original words and is not affiliated with or endorsed by the Durant estate or the publisher. The pictures are our own drawings, and none of them is a copy or a photograph. We have tried to describe each faith in a way that its own people would recognize. Read the book itself for the full argument and the prose.'],
};
