// Words and settings that belong to Book 1's page and not to any one chapter.
export const page = {
  n: 1, audio: '', field: '#1746a2', cover: 'cover.png', scripts: ['river', 'scenes-1', 'scenes-2', 'scenes-3'],
  desc: 'An interactive, illustrated summary of Book 1 of Will Durant’s The Story of Civilization, from the first cities to the AI era.',
  hero: 'An illustrated river landscape. Monuments pass from the pillars of Göbekli Tepe to a radio telescope under the stars.',
  blurb: 'Book 1 of Will Durant’s <i>The Story of Civilization</i>, retold as an interactive journey from the first cities to the AI era, and to the question of who else might be out there.',
  map: ['Six thousand years on one map', 'Press play, or drag the year. Glows mark where each civilization was centred, not its borders. Lines appear when an idea is known to have travelled. Select a place to read its chapter.'],
  mapData: m => ({w: m.w, h: m.h, pts: m.pts}),
  finish: {id: 'seal', short: 'Your seal', title: 'Your cylinder seal', call: 'Roll your cylinder seal', next: '#9e683b', field: '#8a5426',
    intro: 'In Mesopotamia a person signed by rolling a carved stone across wet clay. Each chapter question you answer correctly carves one figure into yours. Progress is saved only in this browser.'},
  onward: 'This was the first of fifteen books. Ten more follow Durant to 1815, and four new ones carry the story to December 2026.',
  critique: [
    'Durant wrote for general readers and in 1935. The Egyptologist James Breasted reviewed the volume harshly, while newspaper critics called it a masterpiece. Both reactions make sense. He is generous and vivid, and he also generalizes about whole peoples in ways historians no longer do. “Oriental” itself groups together cultures that never thought of themselves as one.',
    'This edition is an independent study guide. It summarizes in original words, marks later corrections in every chapter, and is not affiliated with or endorsed by the Durant estate or the publisher. Read the book itself for the full argument and the prose.'],
};
