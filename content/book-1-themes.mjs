// Two chapters that run across the whole book, and a short note on tools and belief for each civilization.
export const themes = [
  {
    id: 'tools', short: 'Tools and power', title: 'What our tools did to us',
    durant: '', dates: '3.3 million years ago to tomorrow', field: '#33475c', ink: '#fff', deep: '#1b2938', beyond: 'This chapter goes beyond Durant. It uses his question, what makes a civilization grow or fail, to look at technology.',
    lead: 'We make a tool to do one thing. Then the tool changes how we eat, work, fight, remember and rule. Twelve of them can teach us what to ask about the thirteenth.',
    body: `
      <h3>Gains arrive before fairness</h3>
      <p>In Britain between 1780 and 1840, output per worker rose by about 46 percent while average real wages rose by about 12. Economic historians call the gap Engels’ pause. Wages did catch up later, but a child who entered a mill in 1800 did not live in the later part.</p>
      <h3>The tool is the easy part</h3>
      <p>Factories bought electric motors in the 1880s. Productivity did not leap until the 1920s, once buildings, jobs and habits had been redesigned around them. A powerful tool dropped into an old arrangement often disappoints, and then surprises everyone.</p>
      <h3>What is different about AI</h3>
      <p>Earlier tools extended hands, muscles, senses, voice and memory. AI reaches into judgement: it can draft the letter, the diagnosis and the plan. It is also a tool for making tools. Those two facts are why some researchers expect a change larger than steam, and why others expect a long and uneven one, like electricity.</p>
      <h3>What the experts do not know</h3>
      <p>Superintelligence means a system far better than people at nearly all thinking. It does not exist today. In a survey of 2,778 AI researchers, the combined forecast gave even odds that machines could beat humans at every task by 2047, with very wide disagreement. About two thirds thought good outcomes more likely than bad, and between 38 and 51 percent gave at least a one in ten chance to an outcome as bad as human extinction. Read that as honest uncertainty, not as a schedule.</p>`,
    scenes: [
      {id: 'tools', title: 'Which human power did it extend?', intro: 'Choose a tool. The figure shows the power it stretched, and keeps every power already gained. Then weigh the gift against the price.'},
      {id: 'steer', title: 'Cross to a world with superintelligence', intro: 'Suppose machines pass us at most kinds of thinking. Nobody knows if or when. Set four choices that people control. Each has a precedent in this book.'}],
    moments: [['3.3 million years ago', 'Oldest known stone tools, Lomekwi, Kenya'], ['9000 BC', 'Farming'], ['3300 BC', 'Writing'], ['AD 868', 'Oldest dated printed book'], ['1776', 'Watt’s steam engines go to work'], ['2022', 'Chat assistants reach the public']],
    people: [['Cai Lun', 'The court official credited with improving paper in AD 105. Cheap writing material did more for learning than most kings.'], ['James Watt', 'His better steam engine replaced muscle with fire. It also set the pattern: owners gained first, workers waited.'], ['Fritz Haber', 'He drew fertilizer from air, and that chemistry now helps feed about half of humanity. He also led Germany’s poison gas work in the First World War.']],
    voice: ['These three have changed the whole face and state of things throughout the world.', 'Francis Bacon on printing, gunpowder and the compass, Novum Organum, 1620'],
    link: {then: 'Writing, iron and steam each rewarded the people who controlled them first, and forced everyone else to adapt.', now: 'AI is spreading much faster than any of them did. Schools, laws and jobs still move at human speed.', next: 'A civilization older than ours would have survived its own powerful tools. How it managed might be the most useful thing it could tell us.'},
    quiz: {q: 'What does Engels’ pause describe?', o: ['Decades when output grew much faster than ordinary wages', 'A strike that stopped the first factories', 'The time it takes to invent a new machine'], a: 0, why: 'A society can grow richer for two generations before most workers feel it. That is a choice about sharing as much as a fact about machines.'},
  },
  {
    id: 'spirit', short: 'Spirit and science', title: 'Two ways of knowing',
    durant: '', dates: 'Before writing to after us', field: '#cbbcf3', ink: '#23123f', deep: '#3b2874', beyond: 'This chapter follows a theme through Durant’s book and past its end. Claims about the future are speculation.',
    lead: 'The first astronomers were priests. The first chemists wanted to live forever. Science and spirituality grew up in one house, quarrelled, moved apart, and still visit.',
    body: `
      <h3>One house</h3>
      <p>Durant repeats an old idea that science began with priests, who watched the sky to fix the festivals. He adds a second parent, the farmer, who needed to measure soil and seasons. In Sumer, Egypt and Babylon the temple was also a school, an archive and an observatory.</p>
      <h3>Durant’s cycle</h3>
      <p>He thought he saw a pattern. Faith gives a young society its morals and its art. Learning grows up under its roof, then outgrows it. Belief weakens, conduct loosens, and in time a new faith appears. Historians today find the pattern too neat, but the tension he describes is real.</p>
      <h3>Was it a war?</h3>
      <p>Two popular books, by John Draper in 1874 and Andrew White in 1896, told the whole story as warfare. Historians of science now reject that as a general account. The trial of Galileo was real. So were the priests, monks, rabbis and imams who did the science. Most quarrels were about who had the authority to say what is true.</p>
      <h3>What each can do</h3>
      <p>Science is the best way we have found to learn whether a claim is false. It does not tell us what to love, or what we owe one another. Spiritual traditions have practised those questions for thousands of years, and they have also defended errors and cruelties. Each has needed the other’s criticism.</p>`,
    scenes: [
      {id: 'rivers', title: 'Two streams', intro: 'Gold is the search for meaning. Turquoise is the search for tested knowledge. The space between them is this edition’s own judgement, not a measurement. Move along the river, then choose a future.'},
      {id: 'breath', title: 'One quiet minute', intro: 'Every tradition in this book had a practice of stopping. Breathe with the circle for a minute, then take one question with you.'}],
    moments: [['c. 1600 BC', 'An Egyptian surgeon’s manual, mostly free of magic'], ['c. 830', 'Baghdad’s scholars translate the world'], ['1633', 'Galileo is tried'], ['1687', 'Newton explains gravity'], ['1859', 'Darwin’s Origin of Species'], ['1931', 'A priest proposes a beginning for the universe']],
    people: [['Ibn al-Shatir', 'Timekeeper of the great mosque in Damascus in the 1300s. His planetary models match, in their mathematics, the ones Copernicus used later.'], ['Isaac Newton', 'He wrote more about scripture and alchemy than most readers expect, and saw no wall between them and his physics.'], ['Georges Lemaître', 'A Catholic priest and physicist who proposed that the universe expanded from a tiny beginning. He asked that it not be used as proof of God.']],
    voice: ['Science without religion is lame, religion without science is blind.', 'Albert Einstein, 1941. By religion he meant awe and moral purpose, not a personal God'],
    link: {then: 'Priests asked the sky what the gods wanted, and learned when eclipses come.', now: 'We ask machines for answers, and still have to decide what is worth asking. In 2025 the Vatican published a long note on AI and human dignity, and other faiths are debating the same questions.', next: 'Would another civilization have prayer, or proof, or both? Finding out would test every belief we hold about ourselves.'},
    quiz: {q: 'How do most historians of science now describe the long relationship?', o: ['As constant warfare', 'As complex: sometimes partners, sometimes rivals, often the same person', 'As two worlds that never met'], a: 1, why: 'Mosque timekeepers, Newton and Lemaître make the war story too simple. Galileo’s trial makes the peace story too simple.'},
  },
];

// [heading, text] for the tool, then for spirit and science.
export const ages = {
  foundations: [['The cut stone', 'The oldest known stone tools were made about 3.3 million years ago, before our own genus is known to have existed. Durant could not have known how far back the workshop goes.'], ['The healer', 'Magic was an attempt to control nature. It failed as a method, but Durant follows historians who trace both the priest and the scientist to it.']],
  sumer: [['The reed pen', 'A cut reed and a lump of clay turned speech into something that could be stored, audited and inherited.'], ['The temple school', 'Scribes learned to count because a god’s grain had to be counted. Worship paid for the first mathematics.']],
  egypt: [['The calendar', 'A year of 365 days let a state plan the flood, the harvest and the tax. Ours descends from it.'], ['Two kinds of medicine', 'A surgical roll from about 1600 BC works through 48 cases by examination, diagnosis and treatment. Its back carries magic spells. The same healer may have used both.']],
  babylon: [['Counting in sixties', 'Place value let a scribe write any number with two wedge shapes, and made astronomy possible.'], ['Omens become astronomy', 'Priests logged the planets to learn the gods’ intentions. After centuries of careful logs, they could predict eclipses.']],
  alphabet: [['Iron and letters', 'Iron armed whole armies cheaply. The alphabet did the same for ideas: about two dozen signs that a trader could learn.'], ['A library of omens', 'Ashurbanipal’s scholars shelved prayers, omens, star lists and medicine together. The categories we use came later.']],
  judea: [['The scroll', 'A temple can be burned. A text can be carried. A portable book held a scattered people together.'], ['A sky without gods', 'Genesis makes the sun and moon into lamps instead of deities. Some historians think one lawgiving creator later encouraged the search for laws of nature. Others doubt it.']],
  persia: [['The road', 'Relay stations and a standard coin made distance smaller. Rule by message became possible.'], ['A universe that takes sides', 'Zarathustra taught that truth and the lie are real forces, and that each person’s choice counts. Ethics became a matter for the whole cosmos.']],
  india: [['Zero', 'A sign for nothing made written arithmetic easy enough for anyone, and every computer now depends on it.'], ['Altars made geometers', 'Manuals for building fire altars contain exact geometry, including the rule we name after Pythagoras. In the same centuries Indian sceptics denied that scripture proved anything.']],
  china: [['Paper, print and compass', 'China’s inventions travelled west and helped remake Europe, often without any note of where they came from.'], ['Seeking immortality, finding gunpowder', 'Taoist alchemists wanted an elixir of long life. One of their texts warns that a mixture with sulphur and saltpetre burned hands, faces and a house.']],
  japan: [['The factory, borrowed whole', 'Japan imported machines, engineers and schools together, and learned that tools bring their habits with them.'], ['Learning through a keyhole', 'During the closed centuries, physicians read European anatomy in Dutch books, compared it with real bodies, and trusted what they saw.']],
};

export const themeSources = [
  ['Robert C. Allen, Engels’ Pause, 2009', 'https://www.nuffield.ox.ac.uk/Users/Allen/engelspause.pdf'],
  ['Paul David on how long electrification took', 'https://www.historynewsnetwork.org/article/paul-david-it-took-decades-for-the-economic-impact'],
  ['Our World in Data, How many people does synthetic fertilizer feed?', 'https://ourworldindata.org/how-many-people-does-synthetic-fertilizer-feed'],
  ['Columbia Climate School, The world’s oldest stone tools', 'https://news.climate.columbia.edu/2015/05/20/scientists-discover-worlds-oldest-stone-tools/'],
  ['Study of stature and health in early European farmers, 2021', 'https://www.biorxiv.org/content/10.1101/2021.03.31.437881.full.pdf'],
  ['Grace and others, Thousands of AI Authors on the Future of AI', 'https://arxiv.org/abs/2401.02843'],
  ['International AI Safety Report 2026', 'https://arxiv.org/abs/2602.21012v1'],
  ['Conflict thesis, and why historians reject it', 'https://en.wikipedia.org/wiki/Conflict_thesis'],
  ['Edwin Smith Papyrus', 'https://en.wikipedia.org/wiki/Edwin_Smith_Papyrus'],
  ['The alchemists’ warning about gunpowder', 'https://en.wikipedia.org/wiki/Zhenyuan_Miaodao_Yaolue'],
  ['Mosque timekeepers and Ibn al-Shatir', 'https://en.wikipedia.org/wiki/Muwaqqit'],
  ['Georges Lemaître, faith and the expanding universe', 'https://churchlifejournal.nd.edu/articles/faith-and-the-expanding-universe-of-georges-lemaitre/'],
  ['Goyal and others, Meditation programs: review of 47 trials, 2014', 'https://pubmed.ncbi.nlm.nih.gov/24395196/'],
  ['Pew Research Center, The global religious landscape, 2010 to 2020', 'https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/'],
  ['Vatican note on AI, Antiqua et nova, 2025', 'https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20250128_antiqua-et-nova_en.html'],
  ['Narration voice: Kokoro-82M, an open model (Apache 2.0)', 'https://github.com/hexgrad/kokoro'],
  ['Instrument recordings: MuseScore General (MIT) and Versilian Studios Chamber Orchestra 2 Community Edition (CC0)', 'https://github.com/sgossner/VSCO-2-CE'],
  ['Music with lyrics and reading, 2023 study', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/'],
];
