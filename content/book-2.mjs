// Book 2, The Life of Greece (1939). Chapter shape is the same as Book 1: see guide/adding-a-volume.md.
export const book = {
  title: 'The Life of Greece', year: 1939,
  chapters: [
  {
    id: 'crete', short: 'Crete', title: 'An island nobody remembered',
    durant: 'Book I, chapter I', dates: 'About 3100 to 1400 BC', field: '#0b7385', ink: '#fff',
    lead: 'Long before Athens, people on Crete had flush drains, painted walls and a love of dangerous sports. Then they vanished into legend so completely that scholars took them for a myth.',
    body: `
      <h3>A labyrinth with plumbing</h3>
      <p>In 1900 Arthur Evans began to dig at Knossos and found a palace of hundreds of rooms, built round a great courtyard, with light wells, storerooms and running water. Durant starts his book here because he wants us to see that Greece had a childhood. The Minotaur’s maze may be a memory of this building, told by visitors who got lost in it.</p>
      <h3>Joy on the walls</h3>
      <p>Cretan painters covered plaster with dolphins, lilies and young people vaulting over bulls. Women appear in the front rows. Durant was charmed. He saw a people who loved small, exquisite and living things, where Egypt had loved large and lasting ones.</p>
      <h3>Rich by sea</h3>
      <p>Crete sold oil, wine, pottery and bronze from Egypt to the mainland. The palaces have little in the way of walls. Durant follows the Greeks in crediting a navy. He also suspects that comfort, exhausted forests and rivals across the water prepared the end.</p>
      <h3>Two scripts, one surprise</h3>
      <p>The palace clerks wrote on clay, first in a script called Linear A and later in one called Linear B. Durant had to tell his readers that nobody could read a word of either. Thirteen years after his book, an architect named Michael Ventris read the second one. You can follow his reasoning here.</p>`,
    scenes: [{id: 'linear', title: 'Break the code', intro: 'Four words keep turning up on tablets from Knossos. Suppose they are the names of towns nearby. Match each word to a town. Every sign must keep the same sound wherever it appears.'}],
    moments: [['3100 BC', 'Bronze Age towns on Crete'], ['1950 BC', 'The first palaces rise'], ['1600 BC', 'Thera, now Santorini, erupts around this time'], ['1450 BC', 'Palaces burn. Mainland Greeks run Knossos'], ['1900', 'Arthur Evans starts to dig'], ['1952', 'Michael Ventris reads Linear B']],
    people: [['The clerks of Knossos', 'They counted sheep, jars and chariot wheels on damp clay, never meaning it to last. The fire that ruined the palace baked their notes and saved them.'], ['Alice Kober', 'An American classicist who sorted Linear B words on cards cut from scrap paper. She showed that the endings changed by rule, and died two years before the answer came.'], ['Michael Ventris', 'He heard Evans lecture as a schoolboy, trained as an architect, and solved the script in his spare time at twenty-nine. He expected it not to be Greek. It was.']],
    voice: ['There is a land called Crete in the midst of the wine-dark sea, a fair land and a rich, begirt with water.', 'Homer, Odyssey, book 19, translated by S. H. Butcher and Andrew Lang'],
    age: [['Drains and light wells', 'Clay pipes, drained floors and shafts that brought daylight deep indoors. Comfort was designed here before it was ever written about.'], ['The bull and the goddess', 'Cretans left offerings in caves and on hilltops, and they drew bulls everywhere. Without readable texts, most of what we say about their faith is careful guessing.']],
    link: {then: 'A whole civilization survived only as a fairy tale about a monster.', now: 'Machine learning now helps to restore damaged Greek inscriptions and to compare unread scripts. Linear A still resists, because there is too little of it.', next: 'A message from another world would be harder than Linear B. Ventris had two gifts we might not have: a known map, and a language that was still spoken.'},
    since: 'Linear B is an early form of Greek, so Greeks were running Knossos by about 1400 BC. A 2017 study of ancient DNA found that Minoans and Mycenaeans were close relatives, both descended mostly from the first farmers of western Anatolia and the Aegean. Linear A is still unread.',
    quiz: {q: 'What did Linear B turn out to record?', o: ['Poems about the Minotaur', 'An early form of Greek, mostly in palace accounts', 'The unknown language of the first Cretans'], a: 1, why: 'Lists of sheep, oil and bronze pushed the history of the Greek language back by about seven centuries.'},
  },
  {
    id: 'homer', short: 'Troy and Homer', title: 'A war remembered in song',
    durant: 'Book I, chapters II and III', dates: 'About 1600 to 700 BC', field: '#8f2f1f', ink: '#fff',
    lead: 'Lords in stone fortresses took over the Cretan sea. Their world collapsed, writing was forgotten, and for four hundred years the only library was the memory of singers.',
    body: `
      <h3>The man who believed Homer</h3>
      <p>Heinrich Schliemann made a fortune in trade and spent it on a conviction that the Iliad was true. He dug at Hisarlik in Turkey, found Troy, and drove a trench straight through much of what he was looking for. Durant enjoys him as a romantic who was wrong about details and right about the main thing.</p>
      <h3>Gold and giants’ walls</h3>
      <p>At Mycenae Schliemann found warriors buried under masks of gold. Later Greeks thought the walls had been built by giants. Durant treats the Trojan War as a struggle over trade and passage near the Dardanelles, with the beautiful Helen as its excuse.</p>
      <h3>The age of heroes</h3>
      <p>From Homer, Durant rebuilds a society of farmer kings, open houses and quick violence. A stranger must be fed before he is asked his name. Honour is worth more than life. Achilles has to learn, from the father of the man he killed, that his enemy grieves as he does.</p>
      <h3>One poet or many?</h3>
      <p>Durant sets out the old argument about whether Homer existed, and leans towards one great poet shaping older songs. The poems reached writing only after the Greeks had taken over an alphabet from the Phoenicians, perhaps in the eighth century BC.</p>`,
    scenes: [
      {id: 'troy', title: 'Dig through Troy', intro: 'The hill holds nine main cities, one on top of another. Dig down with the slider. Schliemann went straight to a burned layer near the bottom and announced Priam’s treasure.'},
      {id: 'verse', title: 'Remember it by rhythm', intro: 'Homer’s line has six beats, each a long step and two short ones. The pattern held the words in place without writing. Listen, then tap along on the strong beats.'}],
    moments: [['1600 BC', 'Gold masks buried at Mycenae'], ['1180 BC', 'Traditional date for the fall of Troy, near the real collapse of the palaces'], ['1100 BC', 'Writing disappears from Greece'], ['8th c. BC', 'The Greek alphabet spreads'], ['c. 700 BC', 'The Iliad and Odyssey take shape'], ['1871', 'Schliemann digs at Troy']],
    people: [['Achilles', 'The greatest fighter at Troy and the angriest. The Iliad begins with his rage and ends when he gives a body back.'], ['Penelope', 'For twenty years she ran an island, held off more than a hundred suitors with a piece of weaving, and tested her husband before she believed him.'], ['The singer', 'Phemius and Demodocus sing for their supper in the Odyssey. Later Greeks imagined Homer as one of them, and blind.']],
    voice: ['Even as are the generations of leaves, such are those likewise of men.', 'Homer, Iliad, book 6, translated by Lang, Leaf and Myers'],
    age: [['The six-beat line', 'A metre is a memory machine. In the 1930s Milman Parry recorded singers in Yugoslavia who composed long epics live, using stock phrases that fitted the beat.'], ['Gods with tempers', 'Homer’s gods take sides, sulk and laugh. They explain why things happen without explaining anything twice the same way. Philosophy would begin as a complaint about them.']],
    link: {then: 'Singers rebuilt the poem at every performance from thousands of remembered phrases.', now: 'Language models also produce fluent lines from patterns they have absorbed. The singer, though, stood in the room and could be asked what he meant.', next: 'Songs carried a people across a dark age without writing. Perhaps pattern and repetition are what any listener, anywhere, would notice first.'},
    since: 'Parry’s work on singers has changed the old quarrel. Most scholars now see the poems as the peak of a long tradition of oral performance. Troy’s excavators now date the burned treasure layer to about 2350 to 2250 BC, a thousand years before any Trojan War. Whether one war lies behind the poem is still open.',
    quiz: {q: 'What was wrong with “Priam’s treasure”?', o: ['It was a modern forgery', 'It came from Egypt', 'It was about a thousand years older than any Trojan War'], a: 2, why: 'Schliemann dug past the right centuries. The treasure belongs to a much earlier Troy.'},
  },
  {
    id: 'sparta', short: 'Sparta', title: 'The city that trained for war',
    durant: 'Book II, chapter IV', dates: 'About 800 to 371 BC', field: '#a3161f', ink: '#fff',
    lead: 'Sparta solved the problem of order. It had no city wall, no coins of its own and few revolutions in four centuries. Durant asks what it paid.',
    body: `
      <h3>A garrison at home</h3>
      <p>Spartans had conquered their neighbours in Messenia and turned them into helots, state serfs who farmed the land. The helots far outnumbered their masters. Durant reads the entire Spartan system, from the barracks to the black broth, as the price of living on top of a possible revolt.</p>
      <h3>Raised by the state</h3>
      <p>At seven a boy left home to live in a troop. He was kept hungry, went barefoot, learned to endure and to obey. A man ate in the common mess until sixty. Girls trained in the open, and Spartan women owned land and spoke their minds, which scandalized other Greeks.</p>
      <h3>A mixed government</h3>
      <p>Two kings shared command. Thirty elders prepared the business, the assembly shouted its vote, and five yearly ephors could fine or arrest a king. Greek thinkers who would never have moved there admired its stability from a distance.</p>
      <h3>The bill</h3>
      <p>Tradition gives credit to a lawgiver named Lycurgus, who may be a legend. Durant’s verdict is hard. The code made fine soldiers and little else. After an early flowering of music and craft, Sparta produced no science, almost no art, and in the end too few Spartans.</p>`,
    scenes: [{id: 'phalanx', title: 'Hold the line', intro: 'A hoplite’s shield covered his own left side and the right side of the man beside him. Select men who break and run, then let the lines meet.'}],
    moments: [['8th c. BC', 'Sparta takes Messenia'], ['c. 650 BC', 'Tyrtaeus sings to the army'], ['480 BC', 'Leonidas dies at Thermopylae'], ['464 BC', 'Earthquake, then a helot revolt'], ['371 BC', 'Thebes breaks the Spartan army at Leuctra'], ['369 BC', 'Messenia is freed']],
    people: [['Lycurgus', 'The founder in every Spartan story. No one can prove that he lived, which did not weaken his laws at all.'], ['Gorgo', 'Daughter, wife and mother of kings. Herodotus says she solved a secret message when no man could, by telling them to scrape off the wax.'], ['Brasidas', 'A Spartan general who won cities by talking to them and offering freedom. Thucydides, an Athenian he defeated, respected him.']],
    voice: ['Stranger, report this word, we pray, to the Spartans, that lying <br>Here in this spot we remain, faithfully keeping their laws.', 'Epitaph at Thermopylae, translated by G. C. Macaulay'],
    age: [['The big round shield', 'Its double grip made it steady and clumsy, and nearly useless alone. A weapon can decide how men must stand, and how they stand can shape a state.'], ['Never march without an omen', 'Spartan armies stopped for sacrifices and festivals. They came too late for Marathon because of the moon. Obedience ran all the way up.']],
    link: {then: 'Sparta was built to do one task supremely well, and could not change when the task did.', now: 'Engineers call it overfitting: a system tuned so closely to its training that it fails on anything new.', next: 'A society that survived for ten thousand years might look stable to us. We should ask what it gave up to stay that way.'},
    since: 'The story that Spartans threw weak babies from Mount Taygetus rests on Plutarch, who wrote centuries later. A 2021 study found little evidence that killing disabled infants was required or typical anywhere in Greece. Much else about Sparta comes from outsiders who wanted a model or a warning.',
    quiz: {q: 'Why does Durant think Sparta became a military camp?', o: ['To control the helots, who far outnumbered the citizens', 'Because the soil was too poor to farm', 'To protect its trading fleet'], a: 0, why: 'A small ruling group lived among people it had enslaved. Fear organized everything else.'},
  },
  {
    id: 'athens', short: 'Athens', title: 'A poor city invents the citizen',
    durant: 'Book II, chapter V', dates: 'About 630 to 508 BC', field: '#53651a', ink: '#fff',
    lead: 'Farmers in Attica were losing their land, then their freedom, to debt. Athens stood close to revolution. Three men, a century and a crowd found another way out.',
    body: `
      <h3>Blood and ink</h3>
      <p>Around 621 BC Draco wrote the laws down. They were famous for cruelty, but a written law could be read by the man it was used against. It moved justice from the memory of nobles to a public post.</p>
      <h3>The man in the middle</h3>
      <p>In 594 BC both sides trusted Solon, a merchant and a poet. He cancelled the debts that made slaves of citizens and brought home many who had been sold abroad. He refused to divide the great estates. The rich said he took too much and the poor said he gave too little. Then he left for ten years so that nobody could ask him to change it. Durant holds him up as a model of reform without massacre.</p>
      <h3>A useful tyrant</h3>
      <p>Peisistratus took power by trickery and used it well. He lent money to farmers, built temples and waterworks, and gave the city its festival of drama. Tyrant meant a man who seized power, and not always a cruel one. His sons were worse at it.</p>
      <h3>Mix the people up</h3>
      <p>In 508 BC Cleisthenes broke the old clans by a brilliant piece of arithmetic. He made ten new tribes, each joining people from the coast, the city and the hills. A council of five hundred was drawn by lot from all ten. Rich and poor strangers now had to work, march and vote together.</p>`,
    scenes: [{id: 'lot', title: 'Let chance choose the jury', intro: 'Athenians feared elections more than lotteries, because the rich and famous win elections. This is their allotment machine. Slot in the tokens, then drop the dice.'}],
    moments: [['621 BC', 'Draco writes the laws'], ['594 BC', 'Solon cancels debt slavery'], ['546 BC', 'Peisistratus holds power'], ['508 BC', 'Cleisthenes redraws the tribes'], ['487 BC', 'First ostracism that we know of']],
    people: [['Solon', 'He wrote his defence of the reforms in verse. When a friend mocked him for not making himself tyrant, he answered that tyranny is a fair place with no way down.'], ['Peisistratus', 'He once rode into Athens beside a tall woman dressed as Athena. Herodotus could not believe that clever Athenians fell for it.'], ['Cleisthenes', 'An aristocrat who lost a power struggle and turned to the common people for help. The system he built outlived his motives.']],
    voice: ['I gave to the mass of the people such rank as befitted their need, I took not away their honour, and I granted naught to their greed.', 'Solon, translated by Frederic G. Kenyon'],
    age: [['The allotment machine', 'A slab of stone, some bronze name tickets and black and white dice. No one could guess or buy the result. It is security engineering from before our era.'], ['Laws made by people', 'Earlier codes came from gods. Solon signed his own name. Laws that people have made can be argued with and mended.']],
    link: {then: 'Athens protected judgement from money by making it impossible to know who would judge.', now: 'Citizens’ assemblies chosen by lot have advised governments in Ireland, France and elsewhere. Random audits could do the same for powerful AI systems.', next: 'If one voice had to answer a signal for all of Earth, who should choose it? Lottery is an older idea than election, and a serious one.'},
    since: 'A copy of the Athenian Constitution from Aristotle’s school turned up on Egyptian papyrus only in 1890, and still shapes most of this story. Historians now debate how sudden Solon’s crisis was, and give more weight to the crowd of ordinary Athenians who rose up in 508 BC.',
    quiz: {q: 'What was the point of choosing officials by lot?', o: ['It pleased the god Apollo', 'It was quicker than counting votes', 'It kept money and fame from buying power'], a: 2, why: 'A result that nobody can predict is a result that nobody can bribe.'},
  },
  {
    id: 'ionia', short: 'Ionia', title: 'The first people to ask how',
    durant: 'Book II, chapter VI', dates: 'About 1000 to 494 BC', field: '#2d3f9e', ink: '#fff',
    lead: 'Greeks crossed to the coast of Asia and settled beside older civilizations. In the harbour town of Miletus somebody explained the world without mentioning a god.',
    body: `
      <h3>Frogs around a pond</h3>
      <p>Refugees and adventurers founded cities from the Black Sea to Spain. The richest lay in Ionia, on the coast of modern Turkey, where caravans met ships. Durant reminds us that Greek culture first flowered there and not in Greece.</p>
      <h3>Water, air, the boundless</h3>
      <p>Thales of Miletus said that everything comes from water. He was wrong, and it hardly matters. He had offered an answer that could be argued with. His pupil Anaximander proposed something without limits, drew a map, let the Earth float free in space and supposed that humans had come from fishlike ancestors. Anaximenes chose air.</p>
      <h3>Everything flows</h3>
      <p>At Ephesus Heraclitus looked at a fire that keeps its shape while its substance rushes through, and thought that the world was like that. Opposites pull against each other like the string and the frame of a bow, and that tension holds things together.</p>
      <h3>Sappho</h3>
      <p>On Lesbos a woman wrote about desire with such exactness that later Greeks called her the tenth Muse. Durant gives her a warm portrait. Almost everything she wrote is lost. What remains is one whole poem and a drift of torn lines.</p>`,
    scenes: [
      {id: 'shadow', title: 'Measure a pyramid with a stick', intro: 'Thales was said to have measured the Great Pyramid without climbing it. Move the sun and watch the two shadows.'},
      {id: 'stuff', title: 'What is everything made of?', intro: 'Each thinker saw the same world and named a different basis for it. Choose one and see how the world behaves.'}],
    moments: [['c. 1000 BC', 'Greeks settle the coast of Asia'], ['c. 600 BC', 'Sappho sings on Lesbos'], ['585 BC', 'An eclipse that Thales is said to have foretold'], ['c. 550 BC', 'Anaximander draws a map of the world'], ['c. 500 BC', 'Heraclitus writes'], ['494 BC', 'Persia destroys Miletus']],
    people: [['Thales', 'He is said to have fallen into a well while watching the stars, and to have cornered the olive presses in a good year to prove that philosophers could be rich if they cared.'], ['Anaximander', 'He held that the Earth stays in place because it has no reason to fall one way more than another. It is an argument from symmetry, of a kind physicists still use.'], ['Sappho', 'Ancient editors filled nine scrolls with her songs. New scraps have been found on papyrus in our own century.']],
    voice: ['You cannot step twice into the same rivers; for fresh waters are ever flowing in upon you.', 'Heraclitus, translated by John Burnet'],
    age: [['Coin and map', 'Ionia took up coined money from neighbouring Lydia and drew early maps. One made very different goods comparable, and the other did it for places.'], ['Nature without tantrums', 'Thales also said that all things are full of gods. He did not throw religion out. He stopped using it as the reason that things happen.']],
    link: {then: 'Thales’ answer was wrong. His habit of offering a reason that others could test was the discovery.', now: 'A model can give us an answer without a reason that we can follow. Ionia suggests we should keep asking for the second.', next: 'Anaximander thought that worlds were many. We have now confirmed more than 6,000 planets around other stars, and so far no sign of life on any.'},
    since: 'Historians now doubt that Thales could have predicted the eclipse, since the methods needed did not exist. They also stress how much Ionians learned from Babylon and Egypt, a debt that Durant himself insisted on. In 2014 lines from two further poems by Sappho were published from papyrus, though the way that papyrus was acquired has since been seriously questioned.',
    quiz: {q: 'Why does Thales matter, although water is the wrong answer?', o: ['He gave a natural explanation that others could criticize and improve', 'He was the first to prove that atoms exist', 'He banned the worship of the gods'], a: 0, why: 'His pupils disagreed with him within one generation. That is how science moves.'},
  },
  {
    id: 'west', short: 'The Greek west', title: 'Number hears the music',
    durant: 'Book II, chapter VII', dates: 'About 750 to 400 BC', field: '#e0a030', ink: '#271502', deep: '#74430a',
    lead: 'In southern Italy a secret brotherhood found that harmony is a ratio. From that one discovery they leaped to the idea that the whole universe can be written in numbers.',
    body: `
      <h3>Greater Greece</h3>
      <p>Colonists planted cities round the foot of Italy and across Sicily, some richer than the towns they had left. Sybaris became a byword for luxury. In 510 BC its austere neighbour Croton destroyed it.</p>
      <h3>The brotherhood</h3>
      <p>Pythagoras came to Croton from Samos and founded something between a school and a religious order. Members shared property, kept silence and avoided meat. He taught that souls pass from body to body. Women could join, which Durant notes with approval.</p>
      <h3>All is number</h3>
      <p>The school found that strings in simple proportions sound sweet together. Halve the length and the note rises by an octave. Take two thirds and you hear a fifth. If music obeys number, they reasoned, perhaps the planets do as well. Durant calls this a turning point for science, although they mixed it with number magic.</p>
      <h3>The number that would not behave</h3>
      <p>The diagonal of a square cannot be written as any fraction of its side. Legend says that a member drowned at sea for giving away the secret. A theory of perfect order had proved, by its own logic, that the world was stranger than the theory.</p>`,
    scenes: [{id: 'strings', title: 'Find the harmony', intro: 'Two strings start the same length. Move the bridge under the second and pluck both. The notes you hear are a recorded instrument.'}],
    moments: [['734 BC', 'Corinth founds Syracuse'], ['c. 530 BC', 'Pythagoras settles in Croton'], ['510 BC', 'Croton destroys Sybaris'], ['c. 475 BC', 'Parmenides argues that change is an illusion'], ['c. 450 BC', 'Empedocles names four roots: earth, water, air, fire']],
    people: [['Pythagoras', 'He left no writing. Every wise saying was later credited to him, so the man himself is nearly invisible. The famous theorem was known in Babylon a thousand years earlier.'], ['Theano', 'Named in ancient sources as his wife or his pupil, and as a thinker of the school. The writings that carry her name are probably later.'], ['Empedocles', 'A doctor, poet and politician in Sicily who imagined that odd forms arose by chance and only the workable ones survived.']],
    voice: ['They supposed the elements of numbers to be the elements of all things, and the whole heaven to be a musical scale and a number.', 'Aristotle on the Pythagoreans, Metaphysics, translated by W. D. Ross'],
    age: [['The one-stringed instrument', 'The monochord is a string, a box and a movable bridge. It may be the first apparatus built to test a mathematical law.'], ['A cult of proof', 'The Pythagoreans purified the soul with mathematics. For them a proof was a kind of prayer. Science and spirit have seldom stood closer.']],
    link: {then: 'They heard that nature runs on number, and never got over it.', now: 'Everything an AI system handles, whether a word, a face or a song, is first turned into numbers. The Pythagoreans would feel at home.', next: 'The ratios 2 to 1 and 3 to 2 are the same everywhere. The gold record on the Voyager probes carries both mathematics and music, on the hope that somebody would recognize one of them.'},
    since: 'Scholars now separate the historical Pythagoras from the legend more strictly than Durant did. The stories about hammers and planets come from late writers, and some experts doubt that he did any mathematics himself. The law of the strings is true, and his followers in the fifth and fourth centuries BC certainly worked on it.',
    quiz: {q: 'Which change raises a string by exactly one octave?', o: ['Taking away one third of its length', 'Halving its length', 'Doubling its length'], a: 1, why: 'The ratio 2 to 1 gives an octave. Leaving two thirds of the string gives a fifth.'},
  },
  {
    id: 'gods', short: 'Gods and games', title: 'What made them one people',
    durant: 'Book II, chapters VIII and IX', dates: 'About 776 to 480 BC', field: '#2a1f1a', ink: '#ffdcbd', deep: '#5b2f16',
    lead: 'Greeks never formed one country. They shared a language, a crowd of badly behaved gods, a sacred truce for athletics and the conviction that a cup should be beautiful.',
    body: `
      <h3>Gods like us, only more so</h3>
      <p>Zeus rules by being strongest. Athena thinks, Aphrodite disrupts, Hermes cheats and Apollo aims from a distance. There was no holy book and no church to settle the details. Durant thinks this looseness helped, because no priesthood was strong enough to forbid thought.</p>
      <h3>The other religion</h3>
      <p>Below the bright gods of Homer lay older and darker things: snakes, the dead, the seed in the ground. At Eleusis thousands went through secret rites that promised something after death. The secret was kept so well that we still do not know it.</p>
      <h3>Delphi and Olympia</h3>
      <p>A priestess at Delphi answered questions from kings and shepherds in the name of Apollo. Every fourth summer a truce protected travellers to Olympia, where free Greek men competed naked for a wreath of leaves. Married women were barred. Unmarried girls had their own races in honour of Hera.</p>
      <h3>The potter’s fire</h3>
      <p>Athenian potters turned storage jars into the best record of Greek daily life that we have. They signed them, boasted on them and joked on them. The shining black is not paint but the same clay, changed by exact control of a fire.</p>`,
    scenes: [{id: 'kiln', title: 'Fire a painted vase', intro: 'Pick a god and a style, then work the kiln. One firing in three stages makes red and black from a single clay.'}],
    moments: [['776 BC', 'Traditional first Olympic Games'], ['c. 600 BC', 'Greeks begin temples in stone'], ['c. 540 BC', 'Exekias paints Achilles and Ajax at a board game'], ['c. 525 BC', 'Red-figure painting begins in Athens'], ['AD 393', 'Usual date for the end of the ancient games']],
    people: [['The Pythia', 'The priestess of Delphi. One woman at a time, chosen from the district, spoke for the god to the most powerful men of the age.'], ['Exekias', 'A potter and painter who signed both jobs. He showed heroes thinking, and left the space around them quiet.'], ['Xenophanes', 'A wandering poet who told the Greeks that they had made the gods in their own image, and that one god, unlike us, was nearer the truth.']],
    voice: ['If cattle or lions had hands, so as to paint with their hands and produce works of art as men do, they would paint their gods and give them bodies in form like their own.', 'Xenophanes, translated by Arthur Fairbanks'],
    age: [['Three-stage firing', 'Air, then smoke, then air again. Potters controlled iron chemistry by eye at about 900 degrees. Modern laboratories needed until the twentieth century to explain it.'], ['Healing sleep', 'The sick slept in the temples of Asclepius and hoped for a dream. Physicians worked near by, and some inscriptions describe diet and exercise beside the miracles.']],
    link: {then: 'Greeks saw their own tempers in the sky, and called them gods.', now: 'We say that a chatbot thinks, wants or feels, because it answers in our language. Xenophanes would recognize the habit.', next: 'The aliens in our films have two eyes and family trouble. If we ever meet someone, the first task will be to stop looking for ourselves.'},
    since: 'Chemists have confirmed how the black surface forms. Geologists have found faults under the temple at Delphi and traces of gases that could affect the mind, though how much this explains is disputed. The girls’ races at Olympia are attested by Pausanias, who wrote in the second century AD.',
    quiz: {q: 'How did potters get red and black in one firing?', o: ['They glued on coloured glass', 'They painted the black on after firing', 'They controlled the air in the kiln, so that fine clay slip stayed black'], a: 2, why: 'The slip sealed itself in the smoky stage. When air came back, only the bare clay turned red again.'},
  },
  {
    id: 'freedom', short: 'The Persian wars', title: 'The cities against the king',
    durant: 'Book II, chapter X', dates: '499 to 479 BC', field: '#0f5785', ink: '#fff',
    lead: 'The largest empire on Earth came west twice. A few dozen cities that could agree on almost nothing agreed, for one summer, to fight.',
    body: `
      <h3>Marathon</h3>
      <p>In 490 BC a Persian force landed north of Athens to punish it for helping rebels in Ionia. The Athenians and the men of Plataea charged across the plain with heavy shields and thin numbers, and won. The story of the runner who gasped out the news and died was written down centuries later.</p>
      <h3>Silver into ships</h3>
      <p>A rich vein was struck in the mines at Laurium. Most Athenians expected a cash gift. Themistocles talked them into two hundred warships instead. It may be the best investment that any democracy has made.</p>
      <h3>Thermopylae</h3>
      <p>Ten years later Xerxes himself came by land and sea. At a narrow pass Leonidas held him for three days with some seven thousand Greeks, among them three hundred Spartans. When the pass was turned, a rearguard stayed and died. Athens was emptied and burned.</p>
      <h3>Salamis</h3>
      <p>The Greek fleet waited in a channel beside the island of Salamis. Themistocles sent the king a false message that the Greeks were about to run. The big fleet rowed into the narrows by night. By the next evening the war had turned, while Xerxes watched from a throne on the shore. Durant thinks that this victory kept Europe free to try its own experiments.</p>`,
    scenes: [{id: 'salamis', title: 'Choose the water', intro: 'The larger fleet should win. Change the width of the strait and find out when it does not. This is a simple model, not a reconstruction.'}],
    moments: [['499 BC', 'Ionia rebels against Persia'], ['490 BC', 'Marathon'], ['483 BC', 'Silver at Laurium pays for a fleet'], ['August 480 BC', 'Thermopylae'], ['September 480 BC', 'Salamis'], ['479 BC', 'Plataea and Mycale end the invasion']],
    people: [['Themistocles', 'Son of an Athenian and a foreign mother. He won the war by argument and trickery, was exiled by the voters, and died in the service of the Persian king.'], ['Artemisia', 'Queen of Halicarnassus. She commanded five ships for Xerxes, advised him not to fight at Salamis, and was right.'], ['Aeschylus', 'He fought at Marathon. Eight years after Salamis he put the defeat on stage from the side of the Persians, and gave them grief instead of mockery.']],
    voice: ['Advance, ye sons of Greece, from thraldom save <br>Your country, save your wives, your children save.', 'Aeschylus, The Persians, translated by Robert Potter'],
    age: [['The trireme', 'About 170 rowers on three levels drove a bronze ram. Poor citizens pulled the oars, and afterwards they expected a vote that counted.'], ['The wooden wall', 'Delphi foretold that a wooden wall would save Athens. Some piled planks on the Acropolis. Themistocles said that the wall meant ships. A prophecy needed an interpreter.']],
    link: {then: 'A smaller side won by choosing where to fight, and by turning the giant’s size into a burden.', now: 'Size also decides much in AI today, through data, chips and power. Salamis is a reminder that choosing the ground is another kind of strength.', next: 'Durant saw one lesson in many wars. Two civilizations with very different power have rarely met gently. It is a reason to listen for a long time before we shout.'},
    since: 'Herodotus gives Xerxes 1,207 warships and millions of men. Modern estimates run from about 400 to 800 ships at Salamis and a much smaller army. Persian records are silent on the defeat. Historians now also see Persia as a tolerant and capable empire, and are careful with the word freedom, since every Greek city held slaves.',
    quiz: {q: 'What turned the size of the Persian fleet against it?', o: ['Narrow water, where ships could not spread out and fouled each other', 'A storm on the day of the battle', 'A lack of rowers'], a: 0, why: 'Themistocles chose the place. Numbers help only if they can all reach the fight.'},
  },
  {
    id: 'pericles', short: 'Pericles’ Athens', title: 'The people rule, or some of them',
    durant: 'Book III, chapters XI to XIII', dates: '479 to 431 BC', field: '#d8bd7a', ink: '#2a1d05', deep: '#5e4712',
    lead: 'For about fifty years ordinary men ran a great power by talking and voting in the open air. Most of the people who lived there were not asked.',
    body: `
      <h3>Government by crowd</h3>
      <p>Any citizen could speak in the assembly on its hill. Six thousand made a quorum for the gravest questions. Pericles arranged pay for jurors, so that a poor man could afford a day of public service. He was elected general year after year, and led by persuasion because he had no other power.</p>
      <h3>Who was missing</h3>
      <p>Women could not vote, own much property or plead for themselves in court. Resident foreigners, called metics, paid tax and fought but had no say. Slaves did much of the work, and in the silver mines they died of it. Durant keeps both truths in view. It was the fullest democracy yet seen, and it was a democracy of a minority.</p>
      <h3>An empire pays</h3>
      <p>Allies had joined Athens against Persia. Their contributions slowly became tribute. In 454 BC the treasury moved to Athens, and some of that money went up on the Acropolis in marble. Cities that tried to leave were besieged.</p>
      <h3>Life at home</h3>
      <p>Durant likes the texture of it: plain houses on crooked streets, barley and fish, gossip in the barber’s chair, a passion for lawsuits. A respectable wife was told to stay indoors. An educated foreign woman, Aspasia, lived with Pericles, talked philosophy with his friends and was slandered for it.</p>`,
    scenes: [{id: 'citizens', title: 'Who were “the people”?', intro: 'Each figure stands for about 600 people in Attica in the fourth century BC, when the figures are best. Narrow the circle one step at a time.'}],
    moments: [['478 BC', 'Athens leads a league against Persia'], ['461 BC', 'Reforms strip the old noble council'], ['454 BC', 'The league’s treasury moves to Athens'], ['451 BC', 'Citizens must now have two citizen parents'], ['431 BC', 'War with Sparta begins']],
    people: [['Pericles', 'Reserved, eloquent, and mocked for the shape of his head. He guided Athens for decades and could be fined by it whenever he failed.'], ['Aspasia', 'From Miletus. Socrates jokes in Plato that she wrote the great funeral speech. All our sources about her are men who admired her or attacked her.'], ['Nicarete, Thratta and others', 'Most working women of Athens survive only as names on small gravestones: wool worker, nurse, seller of ribbons.']],
    voice: ['Our constitution does not copy the laws of neighbouring states; we are rather a pattern to others than imitators ourselves.', 'Pericles in Thucydides, book 2, translated by Richard Crawley'],
    age: [['Public pay and the water clock', 'Two bowls of water gave each side in court the same time to speak. Fair procedure can be a very cheap device.'], ['Impiety', 'Friends of Pericles were accused of insulting the gods. The philosopher Anaxagoras left the city for saying that the sun was a burning stone. Free speech had an edge, and people found it.']],
    link: {then: 'Athens gave power to people who had never had it, and drew the line at who counted.', now: 'Billions of people live with the effects of AI. The decisions are made by a very small number. The Athenian question is where that circle should be drawn.', next: 'If we ever share a decision with another kind of mind, we will need an answer to what a citizen is. The Greeks asked it badly, and asked it first.'},
    since: 'Population figures are estimates. A common reading gives 250,000 to 300,000 people in Attica in the fourth century BC, with about 30,000 adult male citizens, and perhaps 60,000 a century earlier. Work on gravestones and inscriptions shows many women with jobs, so seclusion was partly an ideal of the rich.',
    quiz: {q: 'About what share of the adults in Attica could vote?', o: ['Nearly all of them', 'About two thirds', 'No more than about three in ten'], a: 2, why: 'Women, slaves and resident foreigners were shut out. For its time it was still remarkably broad.'},
  },
  {
    id: 'parthenon', short: 'The Parthenon', title: 'Not one straight line',
    durant: 'Book III, chapter XIV', dates: '447 to 406 BC', field: '#cfdcea', ink: '#15253a', deep: '#27496f',
    lead: 'The Persians had burned the Acropolis. Athens answered with a building so carefully bent that the eye reads it as perfectly straight.',
    body: `
      <h3>Work for a generation</h3>
      <p>Pericles defended the cost by saying that it gave employment to every trade: quarrymen, carters, ropemakers, goldsmiths. Plutarch says the works went up with amazing speed. The Parthenon took about fifteen years. Accounts were carved in stone where anyone could check them.</p>
      <h3>The curves</h3>
      <p>The floor rises gently toward the middle. The columns swell, lean inwards and stand a little thicker at the corners. Almost every block had to be cut for its own single place. Durant repeats the classic explanation, that the builders were correcting tricks of the eye.</p>
      <h3>Pheidias</h3>
      <p>Pheidias oversaw the sculpture: gods watching a birth, a procession of the whole city, and inside a goddess of gold and ivory about twelve metres high. He was accused of theft and of impiety, and died in prison or exile. The gold could be taken off and weighed, which proved him honest about that.</p>
      <h3>Colour</h3>
      <p>We picture white marble. The Greeks painted it. Lips, hems, horses and mouldings carried blue, red and gold. Our taste for the pale ruin would have puzzled the people who made it.</p>`,
    scenes: [{id: 'refine', title: 'Turn up the curves', intro: 'The true refinements are too small to see in a drawing. Exaggerate them, then bring them back to life size.'}],
    moments: [['480 BC', 'Persians burn the old temples'], ['447 BC', 'Work on the Parthenon starts'], ['432 BC', 'The last sculptures are in place'], ['1687', 'Venetian artillery blows up the powder stored inside'], ['1801', 'Lord Elgin’s agents begin to remove sculptures'], ['2009', 'The Acropolis Museum opens beside the hill']],
    people: [['Ictinus and Callicrates', 'The architects. Ictinus wrote a book on the building. It would be the most wanted lost manual in the history of architecture.'], ['Pheidias', 'Ancient writers said that he alone had seen the exact image of the gods, or that they had come to show themselves to him.'], ['Polygnotus and Zeuxis', 'Master painters whose every picture has vanished. Birds were said to peck at Zeuxis’ painted grapes.']],
    voice: ['There is a sort of bloom of newness upon those works of his, preserving them from the touch of time.', 'Plutarch on Pericles, the translation called Dryden’s'],
    age: [['Iron and lead', 'Clamps held block to block. Masons poured lead around the iron to keep out rust. Restorers around 1900 left the lead out, and their rusting iron split the marble.'], ['A treasury with a goddess', 'The Parthenon had no great altar of its own and housed the city’s reserves. Faith, pride and finance shared one roof.']],
    link: {then: 'Human judgement was built into every stone, at a scale of millimetres.', now: 'Restorers scan the fragments and use software to test which piece fits where. The decision to place one is still made by people, and can be undone.', next: 'Would beauty mean anything to minds with other eyes? Symmetry might. The small departures from it could be the hardest part of us to explain.'},
    since: 'The curves are real and measured. The middle of the floor stands about six centimetres higher than its edges. In 2026 the Oxford mathematician Alain Goriely argued that they cannot have worked as corrections for the eye, so the reason is open again. Traces of blue pigment have been mapped with special light, and the question of returning the sculptures from London is still being negotiated.',
    quiz: {q: 'What is unusual about the Parthenon’s lines?', o: ['They are the straightest ever built', 'Many of them curve or lean very slightly', 'They were bent by an earthquake'], a: 1, why: 'The floor rises, the columns swell and lean. Why the builders did it is still debated.'},
  },
  {
    id: 'theatre', short: 'The theatre', title: 'A city watches itself',
    durant: 'Book III, chapter XVII', dates: '534 to 386 BC', field: '#7a2a5e', ink: '#fff',
    lead: 'Once a year Athens stopped work, sat down on a hillside and watched people like themselves make terrible choices. Attendance was a civic act.',
    body: `
      <h3>From chorus to character</h3>
      <p>Drama grew out of choral dances for Dionysus, the god of wine. Thespis is said to have stepped out of the chorus and answered it. Aeschylus added a second actor, and conflict became possible. Sophocles added a third.</p>
      <h3>Three ways to suffer</h3>
      <p>Aeschylus asks whether a chain of revenge can end, and answers with a court of law. Sophocles shows Antigone choosing her brother’s burial over the king’s order, and lets us feel the force of both. Euripides gives the best speeches to a betrayed foreign wife, to slaves and to the defeated. Durant clearly loves him, as the modern man of the three.</p>
      <h3>Everyone is fair game</h3>
      <p>Then came the comedies. Aristophanes put living politicians on stage and mocked them by name, in the middle of a war. In one of his plays the women of Greece end the fighting by refusing to sleep with their husbands.</p>
      <h3>History as an inquiry</h3>
      <p>In the same decades Herodotus collected what people said, and told us when he did not believe it. Thucydides cut out the marvels and studied power. Durant loves the first for his curiosity and respects the second for his severity.</p>`,
    scenes: [{id: 'theatre', title: 'Can you hear a coin drop?', intro: 'Guides at Epidaurus tell visitors that a whisper on stage reaches the last row. In 2017 a team of acousticians measured it. Choose a sound and try the seats.'}],
    moments: [['534 BC', 'Thespis wins the first contest'], ['458 BC', 'Aeschylus, the Oresteia'], ['c. 441 BC', 'Sophocles, Antigone'], ['431 BC', 'Euripides, Medea'], ['411 BC', 'Aristophanes, Lysistrata']],
    people: [['Sophocles', 'He wrote more than a hundred plays, served as a general and a treasurer, and was still writing near ninety. Seven plays survive.'], ['Euripides', 'He seldom won. The story goes that Athenian prisoners in Sicily earned their freedom by reciting his verses.'], ['Herodotus', 'He travelled to Egypt, Babylon and the Black Sea with a tireless interest in how other people bury, marry and cook.']],
    voice: ['Wonders are many, and none is more wonderful than man.', 'Sophocles, Antigone, translated by R. C. Jebb'],
    age: [['The hillside bowl', 'Rows of stone in a fan put thousands of people within reach of an unaided voice. At Epidaurus the seats came first in stone in the fourth century BC.'], ['A god of losing yourself', 'Plays were part of a festival. Dionysus stood for everything that reason cannot manage, and Athens gave him a fixed place in the calendar.']],
    link: {then: 'The stage let a city practise grief, doubt and pity before real life demanded them.', now: 'Streams tailored to each person are the opposite of a hillside. A shared story takes on another value when nobody else has seen yours.', next: 'We have been broadcasting our dramas for about a century. A listener within range would know us first as people who pretend, and who cry about it.'},
    since: 'A few dozen plays survive from more than a thousand. In 2024 scholars published nearly a hundred lines, many of them new, from two lost plays of Euripides on a papyrus found in Egypt. The 2017 measurements at Epidaurus showed that loud speech reaches the top, while a coin or a whisper does not.',
    quiz: {q: 'What did a second actor make possible?', o: ['Conflict between characters on the stage', 'Louder singing', 'Shorter plays'], a: 0, why: 'With one actor and a chorus a story can be told. With two, it can be fought over.'},
  },
  {
    id: 'socrates', short: 'Socrates', title: 'The man who asked questions',
    durant: 'Book III, chapters XV and XVI', dates: '460 to 399 BC', field: '#2f6253', ink: '#fff',
    lead: 'Teachers arrived in Athens who could argue either side for a fee. A stonemason’s son with bare feet asked for something harder, which was to know what we mean.',
    body: `
      <h3>Science finds its feet</h3>
      <p>Anaxagoras taught that the moon is lit by the sun and that eclipses are shadows. Leucippus and Democritus proposed that nothing exists but atoms and empty space. In the school of Hippocrates a writer said of epilepsy, the sacred disease, that it is no more sacred than any other, and has a cause.</p>
      <h3>Wisdom for sale</h3>
      <p>The sophists sold lessons in speaking, which in a democracy meant power. Protagoras said that man is the measure of all things. About the gods he could not say whether they exist. Durant defends the sophists. They gave Europe grammar, logic and a habit of doubt. They also taught clever young men that any custom could be argued away.</p>
      <h3>The gadfly</h3>
      <p>Socrates wrote nothing and charged nothing. He asked generals about courage and priests about piety, and found that they could not say what they meant. He claimed only to know that he did not know. It charmed the young and infuriated the important.</p>
      <h3>What he was after</h3>
      <p>Durant asks us to notice the aim beneath the irony. If old beliefs no longer hold, conduct needs a foundation that reason can accept. Socrates believed that nobody does wrong knowingly. That may be mistaken, and it is hard to stop thinking about.</p>`,
    scenes: [{id: 'ask', title: 'Talk with Socrates', intro: 'Choose a question and give your answer. He will ask one back. These short exchanges are ours, in the manner of Plato’s early dialogues.'}],
    moments: [['c. 460 BC', 'Hippocrates and Democritus are born'], ['c. 450 BC', 'Protagoras teaches in Athens'], ['423 BC', 'Aristophanes mocks Socrates in The Clouds'], ['406 BC', 'Socrates alone refuses to put an illegal motion to the vote'], ['399 BC', 'His trial and death']],
    people: [['Socrates', 'Ugly by his own account, brave in battle, able to outdrink anyone and then walk home. His wife Xanthippe had the household to run.'], ['Protagoras', 'The most famous of the sophists. A story tells that his book on the gods was burned in the marketplace.'], ['Democritus', 'He laughed at human folly, and guessed that the Milky Way is the light of countless stars.']],
    voice: ['The life which is unexamined is not worth living.', 'Socrates in Plato’s Apology, translated by Benjamin Jowett'],
    age: [['The case notebook', 'Hippocratic doctors recorded patients day by day and admitted when they died. Honest failure on the record is one of the strongest tools of medicine.'], ['The inner voice', 'Socrates said that a sign, something divine, sometimes warned him to stop. The hero of reason obeyed it. His accusers called it a new god.']],
    link: {then: 'Socrates showed that sounding wise and being able to give reasons are different things.', now: 'A chatbot can sound certain about anything. His method still works on it: ask what a word means, find a case that does not fit, and ask again.', next: 'A first real conversation with other minds could only be Socratic. Both sides would begin by not knowing what the other means.'},
    since: 'We know Socrates only from friends and enemies, and scholars still disagree on which words are his. Democritus’ atoms were a brilliant argument and not yet evidence. Experiments confirmed atoms only in the early twentieth century.',
    quiz: {q: 'What did Socrates claim to know?', o: ['The true nature of the gods', 'How to win any argument', 'That he did not know'], a: 2, why: 'He thought it better than being wrong and certain. It let the search continue.'},
  },
  {
    id: 'war', short: 'The great war', title: 'How Greece defeated itself',
    durant: 'Book III, chapter XVIII', dates: '431 to 399 BC', field: '#4a1f24', ink: '#fff',
    lead: 'Athens and Sparta fought for twenty-seven years. Thucydides wrote it down as something to keep, because he expected people to do it again.',
    body: `
      <h3>Fear and growth</h3>
      <p>The real cause, says Thucydides, was the growth of Athenian power and the fear it caused in Sparta. Pericles brought the farmers inside the walls and trusted the fleet. In the second year plague came through the harbour. It killed perhaps a quarter of the people, and Pericles after his sons.</p>
      <h3>What happens to words</h3>
      <p>As the war went on, says Thucydides, words changed their meanings. Recklessness was called courage, and caution cowardice. In 427 BC the assembly voted to kill every man in rebel Mytilene. Next day it was ashamed. A second ship rowed without stopping and arrived just in time.</p>
      <h3>Melos and Sicily</h3>
      <p>In 416 BC no second ship was sent. The small island of Melos asked to stay neutral. Athens killed its men and sold its women and children. The year after, Athens voted for a great expedition against Syracuse, and lost nearly all of it: ships, generals and men.</p>
      <h3>The cup</h3>
      <p>In 404 BC the walls came down to the music of flutes. Thirty tyrants ruled for some months, and some had been friends of Socrates. The restored democracy put him on trial for impiety and for corrupting the young. Durant blames neither side simply. He sees a frightened city that had lost nearly everything and wanted its certainties back.</p>`,
    scenes: [{id: 'trial', title: 'The vote on Socrates', intro: 'Five hundred and one citizens judged him in a single day. Each pebble is one man. See how close it was, and what he did next.'}],
    moments: [['431 BC', 'The war begins'], ['430 BC', 'Plague in Athens'], ['416 BC', 'Melos is destroyed'], ['413 BC', 'The expedition to Sicily ends in ruin'], ['404 BC', 'Athens surrenders'], ['399 BC', 'Socrates drinks the hemlock']],
    people: [['Alcibiades', 'Handsome, brilliant and loyal to himself. He persuaded Athens to sail for Sicily, defected to Sparta, then Persia, then came home to cheers.'], ['Thucydides', 'A general exiled for losing a city. He used the twenty years to interview both sides.'], ['Nicias', 'A cautious man given command of a war he had opposed. He delayed the retreat from Syracuse because of an eclipse of the moon.']],
    voice: ['The strong do what they can and the weak suffer what they must.', 'The Athenian envoys at Melos in Thucydides, book 5, translated by Richard Crawley'],
    age: [['Walls and grain ships', 'Long walls joined Athens to its port and made it almost an island. They kept Sparta out and the plague in.'], ['An eclipse and an army', 'Pericles is said to have calmed a sailor during an eclipse by holding up his cloak. Nicias, frightened by another one, waited, and lost his army. The knowledge was there. It was not evenly spread.']],
    link: {then: 'Each city armed because the other did. Neither wanted the war that followed.', now: 'People worry about the same trap in a race for advanced AI, where each side cuts corners because it fears the other will. Agreements that can be checked are one way out.', next: 'Some explain the silence of the sky by the idea that civilizations destroy themselves. It is only a guess. Athens shows that it takes no outside enemy.'},
    since: 'A mass grave from the plague was found in 1994. In 2005 one team reported typhoid DNA in teeth from it, and other scientists disputed the result, so the cause is unknown. Political scientists speak of a Thucydides trap when a rising power frightens an established one, and historians argue about how often it really holds.',
    quiz: {q: 'What did Thucydides name as the truest cause of the war?', o: ['An insult to the goddess Athena', 'The growth of Athenian power and Sparta’s fear of it', 'A shortage of silver'], a: 1, why: 'He separated the excuses from the cause. Analysts of war still begin there.'},
  },
  {
    id: 'plato', short: 'Plato and Aristotle', title: 'Two men who divided the world',
    durant: 'Book IV, chapters XIX to XXI', dates: '387 to 322 BC', field: '#4b2e83', ink: '#fff',
    lead: 'The cities went on losing. In a grove outside Athens, Plato taught that what we see is a shadow. His best pupil picked up a sea urchin and looked closer.',
    body: `
      <h3>The Academy</h3>
      <p>Plato was about twenty-eight when his teacher was put to death by a vote. He never trusted voters again. His school outside the walls lasted, with breaks, for about nine hundred years. Tradition has it that a sign at the door turned away anyone who knew no geometry.</p>
      <h3>The perfect state</h3>
      <p>In the Republic he imagines rulers who own nothing, train for decades and would rather be doing philosophy. Women may rule as well as men. Poets are censored and children are sorted. Durant admires the daring and shivers at the result, in which he sees both a noble dream and a police state.</p>
      <h3>The Lyceum</h3>
      <p>Aristotle, a doctor’s son from the north, stayed for twenty years and then disagreed. He collected animals, plants and the constitutions of 158 states. He worked out the first system of formal logic. Durant finds his science full of errors, and marvels that one mind laid out nearly every field we still use.</p>
      <h3>The good life</h3>
      <p>For Aristotle happiness is an activity: using our best powers well over a whole life. Virtue is a habit, and most virtues lie between two failures. Courage stands between cowardice and rashness. The same careful man also argued that some people are slaves by nature.</p>`,
    scenes: [{id: 'cave', title: 'Leave the cave', intro: 'Plato asks us to imagine prisoners who have only ever seen shadows. Hold something up to the fire, then walk one prisoner out.'}],
    moments: [['387 BC', 'Plato opens the Academy'], ['367 BC', 'Aristotle arrives, aged seventeen'], ['338 BC', 'Philip of Macedon defeats the cities at Chaeronea'], ['335 BC', 'Aristotle opens the Lyceum'], ['322 BC', 'Aristotle dies a year after Alexander'], ['AD 529', 'Justinian’s decree against pagan teachers in Athens']],
    people: [['Plato', 'A wrestler and would-be poet. He wrote dialogues in which he never speaks himself. Once, it was said, he was sold into slavery after annoying a tyrant.'], ['Aristotle', 'He taught the young Alexander, opened hens’ eggs day by day to watch the chick form, and freed several slaves in his will.'], ['Demosthenes', 'He trained away a stammer, the story says, with pebbles in his mouth. He warned Athens about Philip for years and was right too late.']],
    voice: ['Behold! human beings living in an underground den, which has a mouth open towards the light.', 'Plato, Republic, book 7, translated by Benjamin Jowett'],
    age: [['Logic', 'All men are mortal, Socrates is a man, therefore he is mortal. Aristotle found that an argument can be checked by its form alone. Computing descends from that.'], ['The unmoved mover', 'Plato’s highest reality is the Good, and Aristotle’s is thought thinking itself. Later Jewish, Christian and Muslim thinkers built much of their theology with these parts.']],
    link: {then: 'The prisoners in the cave were experts in shadows, and gave prizes for predicting them.', now: 'An AI trained only on text learns from descriptions of a world it has never touched. How far shadows can teach the thing itself is a live question in the field.', next: 'All that we know of the wider universe arrives as faint light on a detector. In a way we are still in the cave, reading the wall with care.'},
    since: 'In 2024 researchers reading a carbonized scroll from Herculaneum reported a passage saying that Plato was buried in the garden of the Academy, near a shrine to the Muses. Aristotle was wrong on heavy bodies and on slavery, but biologists have confirmed some of his odder observations, such as a shark that nourishes its young through a placenta.',
    quiz: {q: 'How did Aristotle differ most from Plato?', o: ['He began from particular things that can be observed', 'He thought that philosophy was useless', 'He refused to teach anyone'], a: 0, why: 'Plato trusted the pattern behind things. Aristotle looked for the pattern in the things.'},
  },
  {
    id: 'alexander', short: 'Alexander', title: 'Twelve years to the edge of the map',
    durant: 'Book IV, chapter XXII, and Book V, chapters XXIII and XXIV', dates: '336 to 200 BC', field: '#a9480f', ink: '#fff',
    lead: 'He was king at twenty and dead before thirty-three. In between he destroyed the Persian Empire, and by accident made Greek the common language of half the known world.',
    body: `
      <h3>Philip’s son</h3>
      <p>Philip of Macedon built the army, broke the Greek cities and was murdered at a wedding. Alexander inherited the plan. He crossed to Asia in 334 BC with fewer than fifty thousand men, and is said to have slept with the Iliad under his pillow.</p>
      <h3>The long road east</h3>
      <p>He beat the Persians at the Granicus and at Issus, took Tyre after seven months by building a road into the sea, founded Alexandria, and won the empire at Gaugamela. He went on, through Afghanistan and over the Hindu Kush, to the rivers of the Punjab. There the army simply stopped.</p>
      <h3>Two men in one</h3>
      <p>Durant sees courage, charm and a real wish to join Greek and Persian. He sees also the murders: a friend killed with a spear in a drunken quarrel, Thebes and Tyre erased, Persepolis burned. He thinks that Alexander understood conquest far better than government.</p>
      <h3>What came after</h3>
      <p>His generals fought over the pieces for forty years. Three large kingdoms remained. Greek settlers, traders and mercenaries spread from the Nile to the Oxus, and learned as much as they taught. In Judea the meeting led to revolt. In Gandhara it helped give the Buddha a face in stone.</p>`,
    scenes: [{id: 'march', title: 'March with the army', intro: 'Drag through the years from Pella to Babylon. The route is simplified, and the distances are ours, measured along the line drawn here.'}],
    moments: [['336 BC', 'Philip is murdered'], ['331 BC', 'Alexandria is founded. Gaugamela is won'], ['330 BC', 'Persepolis burns'], ['326 BC', 'The army refuses to go further'], ['323 BC', 'Alexander dies in Babylon'], ['312 BC', 'Seleucus holds Babylon and begins a dynasty']],
    people: [['Olympias', 'His mother, a princess of Epirus. She kept snakes, or so her enemies said, and after his death fought for his heir until she was killed.'], ['Hephaestion', 'The friend he trusted above all others. When he died Alexander would not eat for days.'], ['Calanus', 'An Indian ascetic who joined the march, fell ill, and burned himself calmly before the army. He is said to have told Alexander that they would meet in Babylon.']],
    voice: ['O king Alexander, every man possesses as much of the earth as this, upon which we have stepped.', 'Indian sages to Alexander, in Arrian, translated by E. J. Chinnock'],
    age: [['The siege train', 'Engineers travelled with the army and built towers, rams and torsion catapults on the spot. At Tyre they changed an island into a peninsula, and it has stayed one.'], ['Son of Ammon', 'An oracle in the Egyptian desert greeted him as the son of a god. He may have come to believe it. Later kings of every sort found the idea convenient.']],
    link: {then: 'A few thousand settlers made one common speech, and ideas from India to Italy could meet in it.', now: 'English and translation software do that work today. AI may let everyone meet without giving up their own language, or may flatten what it cannot translate well.', next: 'Alexander reached the edge of his maps in eight years. The nearest star is so far that our fastest probes would need tens of thousands. Curiosity will have to outlive us.'},
    since: 'Tombs found at Vergina in 1977 were hailed as Philip’s. Scholars still argue about who lies in which. A 2025 study held that the bones in Tomb I are not his. Sites such as Ai Khanoum in Afghanistan, excavated from the 1960s, show a Greek theatre and gymnasium beside Persian-style palaces, more mixed than Durant could know.',
    quiz: {q: 'What did Alexander’s conquests leave behind for longest?', o: ['A single empire ruled from Macedon', 'A tax system still in use', 'A common Greek language and culture that mixed with older ones'], a: 2, why: 'The empire broke up at once. The language carried science, trade and later the New Testament.'},
  },
  {
    id: 'alexandria', short: 'Alexandria', title: 'The city that measured the world',
    durant: 'Book V, chapters XXV to XXVIII', dates: '323 to 150 BC', field: '#0b6b5d', ink: '#fff',
    lead: 'The Ptolemies paid scholars to think and tried to buy every book there was. In one lifetime the Greeks sized up the Earth, weighed a crown and put the sun at the centre.',
    body: `
      <h3>A home for the Muses</h3>
      <p>The Museum in Alexandria gave scholars meals, rooms and salaries. The Library beside it copied any scroll that came off a ship. Its catalogue, by Callimachus, filled 120 rolls. Durant admires it as the first great institution for research paid for by a state.</p>
      <h3>The peak of Greek science</h3>
      <p>Euclid set out geometry so that each step rested on the one before. Aristarchus argued that the Earth goes round the sun. Herophilus dissected bodies and traced nerves to the brain. Eratosthenes measured the Earth with a well, a shadow and a road.</p>
      <h3>Archimedes</h3>
      <p>In Syracuse Archimedes worked out the law of floating bodies, closed in on pi and invented a way of writing enormous numbers so that he could count the grains of sand that would fill the universe. His machines held off a Roman siege for many months. When the city fell, a soldier killed him, it is said, over his diagrams.</p>
      <h3>Why no industrial revolution?</h3>
      <p>They had gears, pumps and later a toy that spun by steam. Durant points to slavery. Labour was cheap, and gentlemen looked down on workshops. The science stood ready, and nobody in charge needed it.</p>`,
    scenes: [
      {id: 'earth', title: 'Measure the Earth', intro: 'At noon in midsummer the sun shone straight down a well at Syene. In Alexandria, to the north, a pole cast a shadow. The angle is all you need.'},
      {id: 'gears', title: 'Turn the bronze sky', intro: 'Divers found this machine in 1901 in a wreck off Antikythera. These wheels carry the tooth counts found in it. Turn the handle and move the sun and moon.'}],
    moments: [['c. 300 BC', 'Euclid writes the Elements'], ['c. 270 BC', 'Aristarchus puts the sun in the middle'], ['c. 240 BC', 'Eratosthenes measures the Earth'], ['212 BC', 'Archimedes is killed at Syracuse'], ['c. 130 BC', 'Hipparchus finds the slow turn of the heavens'], ['1901', 'The Antikythera mechanism comes up from the sea']],
    people: [['Eratosthenes', 'Head of the Library. Friends called him Beta, because he was second best at everything. We remember him for something nobody else had done.'], ['Archimedes', 'He asked for a sphere inside a cylinder on his tomb. Of all his work, he was proudest of the ratio between them.'], ['Theocritus', 'A poet from Sicily who wrote about shepherds for city people. Pastoral poetry in Europe begins with him.']],
    voice: ['There are some, king Gelon, who think that the number of the sand is infinite in multitude.', 'Archimedes, The Sand Reckoner, translated by T. L. Heath'],
    age: [['Gears', 'At least thirty bronze wheels, cut by hand, modelled the sky in a box about the size of a shoebox. Nothing as intricate is known for the next thousand years or more.'], ['Serapis', 'The Ptolemies promoted a new god with Greek looks and Egyptian roots, so that two peoples could share a temple. Bring together scholars, priests and politics, and faith can be designed too.']],
    link: {then: 'A computer made of bronze worked out the sky for people who thought that the planets were gods.', now: 'We too have built machines that calculate beyond our reach. The Greek lesson is that an invention changes little until a society has a use for it, and changes a great deal after.', next: 'Aristarchus was right eighteen centuries too early and was mostly ignored. If evidence of other life ever comes, it may first look like an odd result from someone out of step.'},
    since: 'X-ray scans in 2005 read thousands of hidden letters inside the mechanism. A 2025 paper suggested that, with the errors now measured in its teeth, it would have jammed, and its authors warned that corrosion may mislead us. The Library probably faded through lost funding, unrest and more than one fire. In June 2026 a scroll from Herculaneum was read from end to end without being opened.',
    quiz: {q: 'What did Eratosthenes need to measure the Earth?', o: ['A shadow’s angle and the distance between two cities', 'A voyage around the world', 'A telescope'], a: 0, why: 'The angle was about one fiftieth of a circle, so the Earth is about fifty times the distance between the cities.'},
  },
  {
    id: 'heritage', short: 'The heritage', title: 'Greece is conquered, and moves in',
    durant: 'Book V, chapters XXIX and XXX, and the Epilogue', dates: '322 to 30 BC, and since', field: '#7d6118', ink: '#fff',
    lead: 'Rome took Corinth in 146 BC, burned it, and carried off the statues. Within a few generations Roman children were learning Greek from the people their fathers had enslaved.',
    body: `
      <h3>How to live when nothing is certain</h3>
      <p>The cities had lost their freedom, and philosophy turned inward. Diogenes lived in a jar and owned a cup until he saw a child drink from his hands. Epicurus taught in a garden that the gods do not meddle, that death is nothing to us and that friends are the greatest good. Zeno taught from a painted porch that we control our judgements and little else.</p>
      <h3>Broken from inside</h3>
      <p>Durant thinks that no great civilization is conquered from outside until it has first ruined itself within. For Greece his list is long: city against city, rich against poor, forests cut and soil washed away, few children, faith gone and nothing firm in its place. The book came out in 1939, when readers had good reason to look up from the page.</p>
      <h3>Rome learns to read</h3>
      <p>Roman generals brought home libraries and tutors. Plays, temples, medicine and manners followed. Greek went on as the language of the eastern half of the Roman world for well over a thousand years.</p>
      <h3>The long relay</h3>
      <p>Durant closes with an epilogue on what we owe: the words democracy, theatre, history, physics, and the things as well. Civilization, he says, does not die. It moves house. Greek books went to Constantinople and Baghdad, came back through Toledo and Sicily, and helped begin the Renaissance.</p>`,
    scenes: [{id: 'roots', title: 'Build a word from Greek', intro: 'You already speak some Greek. Join two pieces. Some make words you know, and some are free for anyone who needs them.'}],
    moments: [['c. 306 BC', 'Epicurus opens his Garden'], ['c. 300 BC', 'Zeno teaches in the painted porch'], ['146 BC', 'Rome destroys Corinth'], ['c. 830', 'Baghdad translates Aristotle, Euclid and Galen'], ['1453', 'Constantinople falls. Greek scholars have already reached Italy']],
    people: [['Epicurus', 'He was ill for years and wrote cheerful letters about it. His enemies made his name mean gluttony. He lived mostly on bread, water and a little cheese.'], ['Zeno of Citium', 'A merchant from Cyprus, wrecked near Athens. He walked into a bookshop, heard about Socrates and asked where such men could be found.'], ['Polybius', 'A Greek hostage in Rome who made friends with his captors and tried to explain, calmly, why they had won.']],
    voice: ['Captive Greece took captive her fierce conqueror, and introduced her arts into rude Latium.', 'Horace, Epistles, book 2, translated by Christopher Smart'],
    age: [['The scroll, copied by hand', 'Almost every Greek book we own survives because someone copied it, again and again, for up to two thousand years. What nobody copied is gone.'], ['Peace of mind', 'Stoics and Epicureans disagreed about the universe and agreed on practice: examine the day, limit your wants, keep good company. A modern form of therapy began by reading them.']],
    link: {then: 'Greek knowledge lived because strangers thought that it was worth copying.', now: 'Our libraries are digital and larger than anyone can read, and some of the readers are now machines. What we choose to keep, and whether anyone understands it, is the old problem at a new size.', next: 'Durant’s hope was that civilization migrates. If life on Earth ever had to hand on its story, to children on another world or to a stranger, Greece shows that it can be done by copying, one careful hand at a time.'},
    since: 'Historians now see the centuries after Alexander less as a decline than Durant did, and more as a creative and connected age. They give more credit to Syriac, Arabic and Jewish translators, who corrected and extended what they received. Durant himself told that part in Book 4.',
    quiz: {q: 'What did Durant mean by saying that civilization migrates?', o: ['That armies always move west', 'That its ideas pass on to other peoples when a state falls', 'That scholars prefer warm countries'], a: 1, why: 'Rome, Byzantium, Baghdad and Florence each carried it for a while. It is our turn.'},
  },
  {
    id: 'beyond', short: 'Talos and the stars', title: 'The bronze guard and other worlds',
    durant: '', dates: '700 BC to after us', field: '#1a1242', ink: '#fff', deep: '#0f0a2c', beyond: 'This chapter is our own. It uses Greek ideas to look at AI and at life elsewhere. Claims about the future are speculation.',
    lead: 'The Greeks told stories about artificial servants 2,700 years ago, wrote rules against letting one man grow too strong, and argued about life on other worlds. They left us useful notes.',
    body: `
      <h3>The first robot</h3>
      <p>In a Greek myth Hephaestus forges Talos, a giant of bronze who walks round Crete three times a day and hurls rocks at strangers. In the Iliad the same god has golden maids who can think and speak, and tripods on wheels that roll to the feast by themselves. People imagined thinking machines long before anyone could build a clock.</p>
      <h3>Tools that work alone</h3>
      <p>Aristotle once wondered what would happen if every tool could do its own work. He concluded that masters would then need no slaves. He did not ask what would become of the free man who lived by his hands. That is the part that is left for us.</p>
      <h3>Rules for the very strong</h3>
      <p>Athens feared concentrated power and built four defences: written law, short terms chosen by lot, a public account at the end of every office, and a vote to send the most dangerous man away for ten years. None was perfect. Together they held for most of two centuries. Superintelligence, meaning a system far better than us at nearly all thinking, does not exist today. If it is ever built, somebody will need answers of the same kind.</p>
      <h3>Other worlds</h3>
      <p>Democritus and Epicurus reasoned that endless atoms in endless space must make endless worlds, some of them with animals. Aristotle said that there could be only one. The argument lasted for two thousand years. The first planet around another sunlike star was confirmed in 1995. By December 2026 the count was above 6,400. We still know of life on one.</p>`,
    scenes: [
      {id: 'guardian', title: 'Who guards the guard?', intro: 'Suppose a city is given a bronze guardian far stronger than its people. Choose which Athenian safeguards to keep, then let ten years pass. It is a thought experiment, not a forecast.'},
      {id: 'proof', title: 'A message without words', intro: 'Four equal triangles in a square. Slide them and the empty space changes shape, but not size. A mind anywhere could check this, whatever it called the pieces.'}],
    moments: [['c. 700 BC', 'Homer describes golden maids who think'], ['c. 420 BC', 'Democritus argues for many worlds'], ['c. 330 BC', 'Aristotle imagines tools that work alone'], ['1600', 'Giordano Bruno, who taught infinite worlds, is burned in Rome'], ['1995', 'A planet is found around the star 51 Pegasi'], ['2026', 'More than 6,400 planets confirmed']],
    people: [['Medea', 'In the myth she defeats Talos without fighting him. She finds the single nail that seals his one vein, and talks him into letting her near it. It is the oldest security flaw on record.'], ['Hephaestus', 'The only god with a job. He is lame, laughed at, and makes everything the others depend on.'], ['Metrodorus of Chios', 'A follower of Democritus. He is credited with saying that a single world in infinite space would be as strange as a single ear of wheat in a great plain.']],
    voice: ['Moreover, there is an infinite number of worlds, some like this world, others unlike it.', 'Epicurus, Letter to Herodotus, translated by R. D. Hicks'],
    age: [['Automata', 'By the first century AD Hero of Alexandria described puppet theatres that ran by weights and cord, and a coin-operated dispenser of holy water. Temples were among his best customers.'], ['Wonder', 'Plato and Aristotle both said that philosophy begins in wonder. Priest and scientist share that first moment, and part over what to do next.']],
    link: {then: 'The Greeks imagined the machine, the danger and the other worlds, and had no means to test any of it.', now: 'We are testing all three in one lifetime. How it turns out depends on choices about power that Athens would have recognized.', next: 'A proof, a ratio and a question are the best gifts the Greeks could give us for a first message. The answer, if there is one, will still have to be examined.'},
    quiz: {q: 'How does Medea defeat Talos?', o: ['She builds a stronger machine', 'She persuades him, and pulls out the one nail that seals his vein', 'She outruns him'], a: 1, why: 'The strongest guard fell to a small design flaw and a friendly voice. Both still matter.'},
  },
  ],
  sources: [
    ['Will Durant, The Life of Greece, publisher’s description and contents', 'https://www.everand.com/book/224327540'],
    ['The decipherment of Linear B', 'https://mathweb.ucsd.edu/~crypto/Projects/ElizabethSmit/decipherment.html'],
    ['Lazaridis and others, Genetic origins of the Minoans and Mycenaeans, 2017', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5565772/'],
    ['Livius, Troy and its layers', 'https://www.livius.org/articles/place/troy/'],
    ['Debby Sneed, Disability and infanticide in ancient Greece, Hesperia 2021', 'https://www.ascsa.edu.gr/publications/hesperia/article/90/4/747-772'],
    ['The kleroterion, the Athenian allotment machine', 'https://en.wikipedia.org/wiki/Kleroterion'],
    ['Athenian democracy: population and participation', 'https://en.wikipedia.org/wiki/Athenian_democracy'],
    ['The Battle of Salamis: numbers and sources', 'https://en.wikipedia.org/wiki/Battle_of_Salamis'],
    ['Harvard Gazette, Unearthed papyrus contains lost scenes from Euripides, 2024', 'https://news.harvard.edu/gazette/story/2024/10/unearthed-papyrus-contains-lost-scenes-from-euripides-plays/'],
    ['Alain Goriely on the curves of the Parthenon, 2026', 'https://arxiv.org/abs/2510.16831'],
    ['Eindhoven University of Technology measures the acoustics of Epidaurus, 2017', 'https://cursor.tue.nl/en/news/2017/oktober/superb-acoustics-greek-theaters-proven-mythical'],
    ['The plague of Athens and the typhoid debate', 'https://en.wikipedia.org/wiki/Plague_of_Athens'],
    ['Freeth and others, A model of the cosmos in the Antikythera mechanism, 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7955085/'],
    ['Szigety and Arenas on the triangular teeth of the mechanism, 2025', 'https://arxiv.org/abs/2504.00327'],
    ['James Evans, The two Earths of Eratosthenes', 'https://www.pugetsound.edu/two-earths-eratosthenes'],
    ['Vesuvius Challenge, the first scroll read from end to end, 2026', 'https://scrollprize.org/firstscroll'],
    ['NASA Exoplanet Archive', 'https://exoplanetarchive.ipac.caltech.edu/'],
    ['Thucydides, translated by Richard Crawley', 'https://classics.mit.edu/Thucydides/pelopwar.html'],
    ['Plato, Apology, translated by Benjamin Jowett', 'https://classics.mit.edu/Plato/apology.html'],
    ['Epicurus, Letter to Herodotus, translated by R. D. Hicks', 'https://lexundria.com/epic_ep_hdt/0-49/hks'],
    ['Fragments of Xenophanes, translated by Arthur Fairbanks', 'https://www.uvm.edu/~jbailly/courses/11Presocratics/Xenophanes%20Fragments.html'],
    ['Homer, Odyssey, translated by Butcher and Lang', 'https://www.ellopos.net/elpenor/greek-texts/ancient-greece/homer/odyssey-19.asp?pg=9'],
    ['Narration voice: Kokoro-82M, an open model (Apache 2.0)', 'https://github.com/hexgrad/kokoro'],
    ['Instrument recordings: MuseScore General (MIT) and Versilian Studios Chamber Orchestra 2 Community Edition (CC0)', 'https://github.com/sgossner/VSCO-2-CE'],
  ],
};
