// The lives behind the library. Facts were checked against the sources at the end of this file.
export const lives = [
  {who: 'Will', name: 'Will Durant', born: 'North Adams, Massachusetts, 5 November 1885', died: 'Los Angeles, 7 November 1981', field: '#1d3f8f', text: [
    'His parents were French-Canadian Catholics, and his mother hoped for a priest. He got as far as the seminary. There he read Darwin and Spencer, lost his faith, and left in 1911 rather than preach what he no longer believed.',
    'He became a teacher instead. For thirteen years he lectured at Labor Temple in New York, to people who came in the evening after a day’s work. Listeners like that shaped his prose. He learned to be clear without being simple.',
    'In 1926 those talks became <cite>The Story of Philosophy</cite>. It sold more than two million copies in three years and bought him the one thing he wanted, which was time.',
  ]},
  {who: 'Ariel', name: 'Ariel Durant', born: 'Proskurov, now Khmelnytskyi in Ukraine, 10 May 1898', died: 'Los Angeles, 25 October 1981', field: '#a3401f', text: [
    'She was born Chaya Kaufman, into a Jewish family that sold newspapers when it reached New York. She disliked school until she saw a class meeting in Central Park. It belonged to the Ferrer Modern School, and she joined it.',
    'Will took her name from the spirit in Shakespeare’s <cite>The Tempest</cite>, and she made it her legal one. She gathered and ordered the research, and pressed him to treat the Jews of the Middle Ages fairly. He added an essay to <cite>The Age of Faith</cite>.',
    'Her work was in the books long before her name was. From the seventh volume, in 1961, the title page finally said what had been true for years: by Will and Ariel Durant.',
  ]},
];

// [year, lane, title, text]. Lanes: w for Will, a for Ariel, b for both.
export const years = [
  ['1885', 'w', 'Will is born', 'In a mill town in Massachusetts.'],
  ['1898', 'a', 'Ariel is born', 'In the Russian Empire. The family reaches New York in 1901.'],
  ['1911', 'w', 'He leaves the seminary', 'He goes to teach at the Ferrer Modern School, an experiment in free education.'],
  ['1913', 'b', 'They marry at City Hall', 'He had been her teacher, and resigned. He was 27 and she was only 15, and her family objected. She is said to have come on roller skates.'],
  ['1917', 'w', 'A doctorate from Columbia', 'His first book says that philosophy has hidden from the real problems of society.'],
  ['1927', 'b', 'The great work begins', 'They start to collect material for a history of everything people have made.'],
  ['1935', 'b', 'The first volume', '<cite>Our Oriental Heritage</cite> begins in the East, because civilization did.'],
  ['1945', 'w', 'A Declaration of Interdependence', 'Asked to help raise moral standards, he proposed a campaign against racial intolerance. It opened in Hollywood with four hundred guests.'],
  ['1961', 'a', 'Her name on the title page', '<cite>The Age of Reason Begins</cite> is the first of five volumes signed by both.'],
  ['1968', 'b', 'The Pulitzer Prize', 'For <cite>Rousseau and Revolution</cite>, the tenth volume.'],
  ['1975', 'b', 'The eleventh and last', '<cite>The Age of Napoleon</cite> appears in the year Will turns ninety.'],
  ['1977', 'b', 'The Medal of Freedom', 'President Ford gives it to each of them.'],
  ['1981', 'b', 'Two weeks apart', 'Ariel dies on 25 October, and Will on 7 November. They are buried in the same cemetery in Los Angeles.'],
];

// Six kinds of note about one place and time. [kind, note, what a history of only this would be]
export const slips = [
  ['Rule', 'Citizens vote in the open air. Women, foreigners and slaves may not.', 'a history of politics'],
  ['Work', 'Slaves dig the silver that pays for the ships.', 'a history of money'],
  ['Belief', 'A new temple goes up for Athena. A man is accused of impiety for calling the sun a burning stone.', 'a history of religion'],
  ['Science', 'The same man, Anaxagoras, explains that an eclipse is a shadow.', 'a history of science'],
  ['Art', 'The marble is finished. Sophocles and Euripides compete in the theatre below it.', 'a history of art'],
  ['Daily life', 'Plague comes in with the ships. It kills the poor, and it kills Pericles.', 'a history of illness'],
];

export const beliefs = [
  ['Progress is what we hand on', 'They did not think people are born wiser than before. Each generation is born to a larger inheritance, and has to learn it again or lose it.'],
  ['Science can heal, and it can kill', 'They called science neutral. It gives us better means, and leaves the choice of ends to us.'],
  ['Faith deserves a fair hearing', 'Will had left the Church. Together they still wrote of every religion with care: the comfort it gave, the order it kept, and the people it burned.'],
  ['We belong to one another', 'In 1944 a Jewish and a Christian leader asked Will to help raise moral standards. He answered that the first thing to fight was racial intolerance, and drafted a Declaration of Interdependence.'],
];

export const refs = [
  ['Will Durant', 'https://en.wikipedia.org/wiki/Will_Durant', 'Wikipedia'],
  ['Ariel Durant', 'https://en.wikipedia.org/wiki/Ariel_Durant', 'Wikipedia'],
  ['Ariel Durant', 'https://cdn.jwa.org/encyclopedia/article/durant-ariel', 'Jewish Women’s Archive'],
  ['Durant, Ariel (1898–1981)', 'https://encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/durant-ariel-1898-1981', 'Encyclopedia.com'],
  ['Biography', 'https://willdurant.net/biography', 'WillDurant.net'],
  ['Declaration of Interdependence', 'https://en.wikipedia.org/wiki/Declaration_of_Interdependence', 'Wikipedia'],
  ['Religion and history, a summary', 'https://fs.blog/will-durant-religion-history/', 'Farnam Street'],
  ['Is progress real? A summary', 'https://fs.blog/human-technological-progress-real-illusion/', 'Farnam Street'],
];
