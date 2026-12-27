// Text of the Book 1 web edition. All prose is original summary, not quotation.
// Each chapter: id, short (nav label), title, durant (chapters covered), dates, field/ink (colours),
// lead, body (html), scenes [{id, title, intro}], link {then, now, next}, since (html), quiz.
export const book = {
  n: 1,
  title: 'Our Oriental Heritage',
  year: 1935,
  chapters: [
  {
    id: 'foundations', short: 'Foundations', title: 'What a civilization needs',
    durant: 'Introduction, chapters I to VI', dates: 'Prehistory to about 3500 BC', field: '#b4481f', ink: '#fff',
    lead: 'Durant opens with a definition: <q>Civilization is social order promoting cultural creation.</q> Before he names a single king, he asks what has to be in place for one to appear.',
    body: `
      <h3>Four elements</h3>
      <p>He counts four: a dependable economy, political organization, moral traditions, and the pursuit of knowledge and the arts. The order matters. People who fear tomorrow’s hunger do not write epics. Once fear recedes, curiosity has room to work.</p>
      <h3>Conditions, not destiny</h3>
      <p>Around the four elements sit conditions that can help or ruin them: climate, water, soil, minerals, trade routes, a shared language, a shared moral code, and schools. Durant is explicit that race is not on the list. Similar conditions produce similar results in any people.</p>
      <h3>It has to be taught again</h3>
      <p>Civilization is not inherited in the blood. Each generation has to learn it, so a single broken link can end it. Education, for Durant, is how a culture survives its own members.</p>`,
    scenes: [{id: 'engine', title: 'Run a civilization', intro: 'Move the six conditions and watch the city respond. The city can only be as strong as its weakest support.'}],
    link: {then: 'A farming surplus frees some people from the fields.', now: 'Automation could free many people from routine work. A surplus still needs order, ethics and schools to become culture.', next: 'Would a civilization around another star need the same four elements? We only have one planet’s worth of examples.'},
    since: 'Durant had settled farming come first and monuments after. At Göbekli Tepe in Türkiye, hunter-gatherers raised carved pillars up to 5.5 metres tall between about 9600 and 8200 BC, before settled farming was established there. Gathering for ritual may have come before the harvest.',
    quiz: {q: 'Why does Durant say civilization can vanish within a few generations?', o: ['Because it lives in monuments, which decay', 'Because it must be learned anew by each generation', 'Because some peoples are unable to sustain it'], a: 1, why: 'It is passed on by teaching, not by birth. He rejects race as a condition.'},
  },
  {
    id: 'sumer', short: 'Sumer', title: 'Sumer writes it down',
    durant: 'Chapter VII', dates: 'About 3500 to 2000 BC', field: '#7d4e24', ink: '#fff',
    lead: 'Between the Tigris and the Euphrates, people with mud and reeds and little else built cities. Then they invented a way for a clay tablet to remember what a person would forget.',
    body: `
      <h3>A long list of firsts</h3>
      <p>Durant credits Sumer with the earliest known states and empires, large-scale irrigation, gold and silver as measures of value, business contracts, credit, written law, schools, libraries, and the first stories of creation and the flood. In building it gave us the arch, the column, the vault and the dome.</p>
      <h3>Writing began as bookkeeping</h3>
      <p>The oldest tablets count things: grain, sheep, wages. Pictures drawn in clay were slow, so scribes pressed them with a cut reed instead. The marks became wedges, the wedges became sounds, and the accounts became literature.</p>
      <h3>The other firsts</h3>
      <p>The same list holds slavery, despotism, priestly power and imperial war. Durant places them side by side on purpose. The tools of civilization and its cruelties arrive together.</p>`,
    scenes: [{id: 'clay', title: 'From picture to wedge', intro: 'Choose a sign and move it through its history. Then press it into wet clay yourself.'}],
    link: {then: 'Writing moves memory out of the skull and into clay.', now: 'In 2023 a neural network translated Akkadian, written in the same wedges, straight into English. It also invented fluent sentences that were not on the tablet.', next: 'Voyager carries spoken greetings in 55 languages. Sumerian and Akkadian are two of them.'},
    since: 'Most specialists now see writing in Mesopotamia growing out of a long tradition of accounting with tokens and seals. Durant’s short dates have also shifted: the Uruk period, when the first tablets appear, runs from about 4000 to 3100 BC.',
    quiz: {q: 'What was most of the earliest writing in Sumer for?', o: ['Recording goods and transactions', 'Preserving poetry', 'Sending letters between kings'], a: 0, why: 'Accounts came first. Literature followed once signs could stand for sounds.'},
  },
  {
    id: 'egypt', short: 'Egypt', title: 'Egypt keeps time by a river',
    durant: 'Chapter VIII', dates: 'About 3100 to 30 BC', field: '#eeb23c', ink: '#2a1c05',
    lead: 'Every summer the Nile rose, covered the fields, and left them black and fertile. A state that could predict the flood could plan a harvest, a tax, and a pyramid.',
    body: `
      <h3>Order at scale</h3>
      <p>Egypt ran a census, an income tax, a postal service and vast public works. Khufu’s pyramid holds, by Durant’s figure, about two and a half million blocks. He reads it as a religious act before it is a feat of engineering: a house for the <i>ka</i>, the double that outlives the body.</p>
      <h3>Useful knowledge</h3>
      <p>Re-measuring drowned fields encouraged geometry. Watching for the flood encouraged a calendar of 365 days. Papyrus made writing light enough to carry, and the word <i>paper</i> still remembers it.</p>
      <h3>One god, briefly</h3>
      <p>King Ikhnaton (also spelled Akhenaten) declared that only Aton, the sun, was god. Art loosened and breathed. But he closed the old temples, neglected the empire, and convinced almost nobody. Durant admires the vision and faults the intolerance.</p>`,
    scenes: [{id: 'nile', title: 'A year on the Nile', intro: 'Drag through the 365 days. Egyptians divided them into three seasons of four months, plus five extra days.'}],
    link: {then: 'Predict the river and you can organize a kingdom.', now: 'Machine learning now issues river flood forecasts days ahead. The old question stands: who gets the warning, and who acts on it?', next: 'A calendar is a message about a planet. Its year and seasons would tell a distant astronomer a good deal about where we live.'},
    since: 'Ikhnaton’s reign is now usually placed around 1353 to 1336 BC, a little later than Durant’s 1380 to 1362. Excavated workers’ towns at Giza show that the builders were housed, fed and organized labourers.',
    quiz: {q: 'In Durant’s view, why did Ikhnaton’s reform fail?', o: ['Foreign armies destroyed the temples', 'He imposed it intolerantly and neglected the state', 'Egyptians had never heard of a sun god'], a: 1, why: 'The sun had long been worshipped. Forbidding everything else cost him priests, people and provinces.'},
  },
  {
    id: 'babylon', short: 'Babylonia', title: 'Babylon measures and judges',
    durant: 'Chapter IX', dates: 'About 1900 to 539 BC', field: '#1746a2', ink: '#fff',
    lead: 'Babylon gave the world two kinds of measurement that it still lives inside: sixty minutes to the hour, and a published price for every wrong.',
    body: `
      <h3>The law on a stone</h3>
      <p>Hammurabi’s code set out some 280 rules covering wages, marriage, medicine, building and theft. Durant sees it halfway along a road from divine to secular law, and from physical revenge to money damages. It protected the weak, and it also priced them. The same injury cost less if the victim ranked lower.</p>
      <h3>The sky as an archive</h3>
      <p>Priests studied the planets to read omens. Centuries of patient records turned superstition into astronomy: eclipses predicted, planets tracked, the zodiac divided. They counted in sixties, and our clocks and circles still do.</p>
      <h3>A rich and nervous city</h3>
      <p>Nebuchadrezzar’s Babylon dazzled visitors with blue glazed brick. Durant also hears doubt there. Its poets asked why the good suffer, and its people bought charms against demons. Persia took the city in 539 BC.</p>`,
    scenes: [
      {id: 'law', title: 'Equal before the law?', intro: 'Choose an injury, then change only the rank of the person hurt. Penalties are from the code itself.'},
      {id: 'sixty', title: 'The clock you inherited', intro: 'This is the time where you are, written the Babylonian way. A corner wedge is ten, an upright wedge is one.'}],
    link: {then: 'Rules carved in public, with different penalties by rank.', now: 'Courts, banks and hospitals use automated scoring. Hammurabi’s stone suggests two tests: can everyone read the rule, and does it price people differently?', next: 'Numbers are the usual proposal for a first shared language, because arithmetic should not depend on the species doing it.'},
    since: 'Hammurabi’s was not the first code. Fragments of the laws of Ur-Nammu, about three centuries older, were identified after Durant wrote. Scholars also debate whether the code worked as binding law or as a royal display of justice.',
    quiz: {q: 'What decided the penalty for an injury in Hammurabi’s code, apart from the injury itself?', o: ['The season', 'The social rank of the people involved', 'Whether the victim could read'], a: 1, why: 'A commoner’s eye was worth a mina of silver. A noble’s eye cost the offender his own.'},
  },
  {
    id: 'alphabet', short: 'Assyria and neighbours', title: 'An army falls, an alphabet travels',
    durant: 'Chapters X and XI', dates: 'About 1350 to 540 BC', field: '#74204d', ink: '#fff',
    lead: 'Assyria had the best army in the Near East. The Phoenicians had ships and twenty-two letters. One of them still shapes everything you read.',
    body: `
      <h3>Assyria: strength without roots</h3>
      <p>Iron, siege engines and calculated terror carried Assyria from the Caucasus to Egypt. Ashurbanipal, its last great king, was both a brutal conqueror and the collector of the library at Nineveh, which preserved much of what we know of Mesopotamian literature. Within a generation of his death the empire was gone. Nineveh fell in 612 BC.</p>
      <h3>The small nations</h3>
      <p>Durant’s next chapter gathers the peoples in between: Hittites, Armenians, Scythians, Phrygians, Lydians, Phoenicians, Syrians. They seem minor beside the empires, yet Lydia gave the world state coinage, and Phoenician merchants spread a script simple enough for a trader to learn.</p>
      <h3>What lasts</h3>
      <p>Hundreds of cuneiform signs took years of school. Twenty-two letters took weeks. The Greeks borrowed them around the eighth century BC and added vowels. The Romans took it from there.</p>`,
    scenes: [{id: 'letters', title: 'Your name in Phoenician', intro: 'Type a name. Phoenician runs right to left and leaves out most vowels. Select a letter to see what became of it.'}],
    link: {then: 'Fewer symbols let more people read.', now: 'Plain language is becoming a way to instruct computers. That is the alphabet’s bargain again: a hard skill opened to many.', next: 'No alphabet explains itself. A message to strangers needs its own key, built from things both sides can observe.'},
    since: 'The alphabet’s roots are older than Phoenicia. Short inscriptions from Egypt and Sinai, from around 1900 to 1700 BC, show Semitic speakers adapting Egyptian signs into the first letters.',
    quiz: {q: 'Why did the Phoenician script spread so widely?', o: ['An empire forced people to use it', 'It was a small set of signs that traders could learn quickly', 'It was the first writing system'], a: 1, why: 'It travelled with commerce. Cuneiform and hieroglyphs were far older, and far harder.'},
  },
  {
    id: 'judea', short: 'Judea', title: 'Judea argues with power',
    durant: 'Chapter XII', dates: 'About 1000 BC to AD 70', field: '#4f6b22', ink: '#fff',
    lead: 'A small country between large empires, conquered again and again, produced something none of its conquerors had: prophets who told kings that worship without justice was worthless.',
    body: `
      <h3>From tribal god to universal one</h3>
      <p>Durant traces a slow change in the idea of God, from the fierce protector of one people to the just ruler of all of them. He treats it as history, worked out through defeat and exile, and not as a sudden revelation.</p>
      <h3>The first radicals</h3>
      <p>Solomon’s building made some people very rich and many poor. Amos, a shepherd, came to town and said so. Isaiah attacked those who crushed the needy and then prayed in public. Durant hears in them the start of a long line of social protest. He also notes how harsh they could be toward other nations.</p>
      <h3>A portable homeland</h3>
      <p>When the Temple fell, the book remained. A people without a state held together through a text, a law and the duty to study both. Durant ranks its poetry and its stories among the finest in any language.</p>`,
    scenes: [{id: 'circle', title: 'Who counts?', intro: 'The prophets’ argument widened the circle of people owed justice. Select a ring. The dashed ones are questions, not history.'}],
    link: {then: 'Justice becomes a standard that even kings can fail.', now: 'As AI systems make more decisions, someone still has to be able to say to their owners: this is legal, and it is wrong.', next: 'If we ever meet other minds, the oldest moral question returns: who is my neighbour?'},
    since: 'Archaeology has complicated the biblical account of a grand united kingdom under David and Solomon. Its size and wealth remain in dispute. Exclusive monotheism is now usually dated late, around the exile of the sixth century BC.',
    quiz: {q: 'What did Amos hold against the wealthy of his day?', o: ['They performed religious ceremony while oppressing the poor', 'They had stopped building temples', 'They traded with foreigners'], a: 0, why: 'For Amos, ritual without justice counted for nothing.'},
  },
  {
    id: 'persia', short: 'Persia', title: 'Persia runs a world',
    durant: 'Chapter XIII', dates: 'About 550 to 330 BC', field: '#0b7480', ink: '#fff',
    lead: 'Cyrus and Darius governed dozens of peoples from the Indus to the Aegean. The empire’s secret was administrative: roads, riders, coin, inspectors, and a willingness to let people keep their gods.',
    body: `
      <h3>Twenty provinces</h3>
      <p>Each satrapy had a governor. Beside him stood a general who did not answer to him, and a secretary who reported on both. Inspectors called the King’s Eyes and Ears arrived without warning. Durant calls the result one of the most successful experiments in imperial government before Rome.</p>
      <h3>The good fight</h3>
      <p>Zarathustra taught that the world is a struggle between light and the lie, and that every person has to choose a side. Durant thinks this gave ordinary conduct a cosmic weight, and that its angels, devil and last judgment left traces in later faiths.</p>
      <h3>Why it ended</h3>
      <p>Comfort softened the court, tribute drained the provinces, and the army grew large and slow. Alexander found a rich empire that few of its subjects would die for.</p>`,
    scenes: [
      {id: 'race', title: 'How fast can news travel?', intro: 'The royal road let a message cross the empire in about nine days. Send one further and compare.'},
      {id: 'tribute', title: 'Who paid for it?', intro: 'Annual tribute in talents of silver, as Durant gives it from Herodotus. India’s share was paid in gold dust.'}],
    link: {then: 'Relays of riders join an empire together.', now: 'Messages are instant, so distance no longer slows a mistake. Persia’s answer was independent inspection.', next: 'Light is the fastest messenger there is. A reply from the nearest star would take more than eight years.'},
    since: 'Durant leaned on Greek writers, who were Persia’s enemies. Clay archives from Persepolis, published after he wrote, show a careful bureaucracy that issued rations to workers, including mothers, and travellers. The picture of a decadent decline is now widely doubted.',
    quiz: {q: 'How did the Persian king keep governors honest?', o: ['He replaced them every year', 'A separate general, a secretary and surprise inspectors watched them', 'Local people elected them'], a: 1, why: 'Power was divided and observed. No satrap controlled both the money and the army.'},
  },
  {
    id: 'india', short: 'India', title: 'India looks inward, and counts',
    durant: 'Chapters XIV to XXII', dates: 'About 2600 BC to the 1930s', field: '#3a3090', ink: '#fff',
    lead: 'Durant gives India nine chapters, more than any other civilization in the book. He finds there a deep search into the self, and ten small signs that made modern mathematics possible.',
    body: `
      <h3>A city without a voice</h3>
      <p>Mohenjo-daro had straight streets, brick houses, wells, bathrooms and covered drains. Its seals carry a script that nobody has read. Excavations were barely a decade old when Durant wrote, and he already saw that India’s history would have to start far earlier.</p>
      <h3>The self and the whole</h3>
      <p>The Upanishads ask what remains when everything passing is taken away. Their answer is that the innermost self, <i>Atman</i>, and the ground of the universe, <i>Brahman</i>, are one. The Buddha moved the question from what is real to what hurts. He set aside gods and metaphysics, and taught a practice.</p>
      <h3>Rulers and makers</h3>
      <p>Ashoka renounced conquest after seeing its cost and carved advice on kindness into rock. Akbar, a Muslim emperor, brought scholars of many faiths together to debate. Durant follows the arts from the caves of Ajanta to the Taj Mahal, and ends with Gandhi and a country preparing to rule itself.</p>
      <h3>The gift of zero</h3>
      <p>Indian mathematicians wrote any number with nine digits and a zero, giving each a value by its place. The system passed through Baghdad to Europe. Every computer depends on the same idea.</p>`,
    scenes: [
      {id: 'wheel', title: 'The eightfold path', intro: 'The Buddha’s argument has four steps, and the fourth is this wheel. Select a spoke. The second line of each is this edition’s modern reading, not Durant’s.'},
      {id: 'numbers', title: 'One number, five civilizations', intro: 'Enter a number and compare how many symbols each system needs.'}],
    link: {then: 'Zero and place value let anyone calculate.', now: 'All digital computing is place value with two digits. AI also revives India’s oldest question: is there a self behind the thinking?', next: 'Of everything here, counting is our best guess at common ground with a mind that shares nothing else with us.'},
    since: 'Durant accepted an Aryan invasion of India. Genetic studies published in 2019 support migrations from the steppe that mixed with descendants of the Indus cities, after those cities declined, and not a single conquest. The Indus cities are now dated to about 2600 to 1900 BC, so they did not last until the third century BC as he believed. His views on caste and on Hindu decline also reflect their time.',
    quiz: {q: 'What made the Indian number system so powerful?', o: ['It had a separate sign for every large number', 'A digit’s place gives its value, and zero holds an empty place', 'It was based on sixty'], a: 1, why: 'Ten signs are enough for any number. That is what makes written arithmetic easy.'},
  },
  {
    id: 'china', short: 'China', title: 'China asks how to live together',
    durant: 'Chapters XXIII to XXVII', dates: 'About 1600 BC to the 1930s', field: '#b52a1c', ink: '#fff',
    lead: 'While its states were at war, China held one of history’s great arguments. Should people be improved by example, by love, by law, or by being left alone?',
    body: `
      <h3>The hundred schools</h3>
      <p>Lao-tze, if he existed, advised rulers to do less. Confucius wanted order to grow outward from a well-run self to a family, a state and a world at peace. Mo Ti asked for equal love toward everyone. Mencius trusted human nature, and Hsün-tze did not. Durant admires all of them, and Confucius most.</p>
      <h3>Government by examination</h3>
      <p>For about two thousand years Confucian learning shaped who could hold office. Durant credits it with a stable, literate and courteous society. He also blames its rigid propriety for slowing change and confining women.</p>
      <h3>Poets, painters, printers</h3>
      <p>The T’ang gave China Li Po and Tu Fu. The Sung gave it landscape painting, porcelain, movable type and paper money. Silk, tea, paper, printing, gunpowder and the compass travelled west and changed every place they reached.</p>
      <h3>Revolution</h3>
      <p>Durant ends in the 1930s with an empire gone, a republic struggling and Japan invading. He expected China to absorb the shock and renew itself, because it had done so many times before.</p>`,
    scenes: [{id: 'schools', title: 'Ask the hundred schools', intro: 'Choose a problem and compare six answers. These are short paraphrases in the spirit of each thinker, not quotations.'}],
    link: {then: 'Six schools compete to define good conduct.', now: 'People building AI now argue over the same choice: teach values by example, write rules, or limit control.', next: 'If one voice ever has to speak for Earth, humanity will need to settle an argument China began 2,500 years ago.'},
    since: 'The Shang dynasty is now firmly documented by tens of thousands of inscribed oracle bones. Names are usually spelled in pinyin today: Laozi, Mozi, Mengzi, Xunzi, Zhuangzi, Li Bai, Du Fu.',
    quiz: {q: 'Where does good order begin for Confucius?', o: ['With strict punishments', 'With cultivating oneself, then the family, then the state', 'With withdrawing from society'], a: 1, why: 'Order spreads outward from personal character. Leaders teach by what they are.'},
  },
  {
    id: 'japan', short: 'Japan', title: 'Japan borrows and transforms',
    durant: 'Chapters XXVIII to XXXI', dates: 'About AD 300 to 1935', field: '#f3a5b1', ink: '#3a0f1d',
    lead: 'Twice Japan took in a foreign civilization at speed: China’s from the sixth century, and the industrial West’s after 1853. Both times it made something recognizably its own.',
    body: `
      <h3>The first borrowing</h3>
      <p>Buddhism, writing, city planning and court ritual came by way of Korea and China. In Kyoto they turned into something new. Around the year 1000 Lady Murasaki wrote <i>The Tale of Genji</i>, which Durant sets beside the great novels of any age.</p>
      <h3>Swords and prints</h3>
      <p>Under the shoguns, Japan closed itself off and enjoyed two and a half centuries of internal peace. Tea, gardens, theatre and the woodblock print flourished. Those prints later taught Paris to see differently.</p>
      <h3>The second borrowing</h3>
      <p>Commodore Perry’s ships arrived in 1853. Within two generations Japan had a constitution, railways, a modern navy and the world’s leading textile exports. Durant counts the cost as well: child labour, crowded slums and very low wages.</p>
      <h3>A warning that came true</h3>
      <p>He closes in 1935 with two industrial nations wanting the same markets, and asks whether America must fight Japan. War came six years later.</p>`,
    scenes: [{id: 'print', title: 'Print a view, block by block', intro: 'A colour woodblock print needs one carved block for each colour, all lined up on the same sheet. Add them in any order.'}],
    link: {then: 'A society adopts a foreign technology and has to choose what to keep.', now: 'Every country now faces that choice with AI. Japan’s record shows how fast it can go, and who pays when it goes too fast.', next: 'Contact with a more advanced civilization would be the largest borrowing of all. Japan and its neighbours are the nearest history we have.'},
    since: 'Durant tells some of Japan’s early story through imperial legend. Historians now date the first well-documented state to the Kofun period, from about AD 300, and give more weight to Korea’s part in it.',
    quiz: {q: 'What pattern does Durant find twice in Japan’s history?', o: ['Rapid borrowing, then transformation into something its own', 'Conquest by a foreign empire', 'Refusal of all outside ideas'], a: 0, why: 'First from China, later from the West. The period of isolation lay in between.'},
  },
  {
    id: 'web', short: 'The inheritance', title: 'What we inherited',
    durant: 'Envoi, with this edition’s additions', dates: '3500 BC to today', field: '#0e2a66', ink: '#fff',
    lead: 'Durant ends with a list of debts. He names eight elements of civilization, and shows that Asia and Egypt gave the West its first version of each. Here the list becomes a map.',
    body: `
      <h3>Eight elements</h3>
      <p>Labour, government, morality, religion, science, philosophy, letters and art. For Durant, Greece was an heir before it was an origin. It received tools, scripts, numbers, myths and methods from older neighbours, and then added a great deal: political freedom, the individual, and science pursued for its own sake.</p>
      <h3>How to read the threads</h3>
      <p>Lines from the left to the middle follow the inheritance Durant describes. Lines from the middle to the right are this edition’s own connections to the present. Some are direct, such as place value and binary. Others are analogies, and an analogy is a question worth asking, not a proof.</p>`,
    scenes: [{id: 'threads', title: 'Follow a thread', intro: 'Select anything. Its connections light up across five thousand years.'}],
    quiz: {q: 'How does Durant see classical Greece in this volume?', o: ['As the starting point of civilization', 'As an heir that built on older cultures', 'As unrelated to Asia'], a: 1, why: 'That is why his history of the West begins in the East.'},
  },
  {
    id: 'ai', short: 'The AI era', title: 'The eight elements, now',
    durant: 'Beyond the book', dates: 'Today', field: '#e3f6f0', ink: '#06352f', beyond: 'This chapter is not Durant. It applies his framework to the present.',
    lead: 'Durant died in 1981 and never saw a language model. His checklist still works. Take each element of civilization and ask what happens to it when thinking can be automated.',
    body: '',
    scenes: [{id: 'elements', title: 'Durant’s checklist for the AI era', intro: 'Choose an element. Each pairs an ancient beginning with a present fact or pressure, and leaves you a question to argue about.'}],
    quiz: {q: 'What did the 2023 Akkadian translation study find?', o: ['AI translates cuneiform perfectly', 'AI gives useful drafts, but sometimes invents fluent text that is not on the tablet', 'AI cannot read cuneiform at all'], a: 1, why: 'It did best on short sentences, and the authors describe hallucinations. Expert readers are still needed.'},
  },
  {
    id: 'contact', short: 'Contact', title: 'If someone is listening',
    durant: 'Beyond the book', dates: 'Open question', field: '#170f35', ink: '#fff', beyond: 'This chapter is speculation. As of December 2026, no signal or artefact from beyond Earth has been confirmed.',
    lead: 'Every chapter so far has been about strangers meeting, and about messages outliving their senders. Contact with another world would be both at once.',
    body: `
      <h3>What history can and cannot say</h3>
      <p>Meetings between unequal civilizations have brought trade, scripts and ideas. They have also brought conquest and disease. Those were all meetings between humans on one planet, so they are a source of caution and not a forecast. Radio contact might be more like Sumer: a voice from people long gone, which we slowly learn to read.</p>
      <h3>There is a plan</h3>
      <p>In June 2026 the International Academy of Astronautics’ SETI committee announced its first major update to its post-detection principles since 2010. In short: check, tell the world, and do not reply before international consultation. They are guidelines, not binding law.</p>`,
    scenes: [
      {id: 'signal', title: 'Decode a signal', intro: 'A stream of 713 bits arrives. It is noise until you wrap it at the right width. Hint: 713 is the product of two primes. This is a practice signal made for this book, modelled on the 1974 Arecibo message.'},
      {id: 'drake', title: 'How long do they last?', intro: 'The Drake equation estimates how many civilizations in our galaxy can be heard right now. Most of its values are guesses. The last one, lifetime, is the subject of Durant’s whole book.'},
      {id: 'message', title: 'Pack the next message', intro: 'You have room for five things from Book 1. What should strangers know about us?'}],
    quiz: {q: 'What do the current protocols say about replying to a detected signal?', o: ['Whoever finds it should answer at once', 'No reply before international consultation', 'Replies are forbidden forever'], a: 1, why: 'A reply would speak for everyone, so the principles call for consultation first, including through the United Nations.'},
  }],
  sources: [
    ['Will Durant, <cite>Our Oriental Heritage</cite>, Simon and Schuster, 1935. The chapter order and arguments summarized here follow this book.', 'https://www.simonandschuster.com/books/The-Complete-Story-of-Civilization/Will-Durant/9781476779713'],
    ['Series overview and reception', 'https://en.wikipedia.org/wiki/The_Story_of_Civilization'],
    ['UNESCO World Heritage Centre, Göbekli Tepe', 'https://whc.unesco.org/en/list/1572/'],
    ['Code of Hammurabi, L. W. King translation, Yale Avalon Project', 'https://avalon.law.yale.edu/ancient/hamcode.asp'],
    ['Nearing and others, Global prediction of extreme floods in ungauged watersheds, Nature, 2024', 'https://www.nature.com/articles/s41586-024-07145-1.pdf'],
    ['Ancient DNA and the history of South Asians, The Scientist, 2019', 'https://www.the-scientist.com/ancient-dna-traces-history-of-south-asians-66395'],
    ['Gutherz and others, Translating Akkadian to English with neural machine translation, PNAS Nexus, 2023', 'https://academic.oup.com/pnasnexus/article/2/5/pgad096/7147349'],
    ['Steve Croft, The Robots are Coming: AI Searching for Extraterrestrial Intelligence, 2026', 'https://arxiv.org/html/2610.04449'],
    ['SETI Institute on the 2026 post-detection protocols', 'https://www.seti.org/news/beyond-disclosure-day/'],
    ['Radio search of the K2-18b system, 2026', 'https://www.sciencedaily.com/releases/2026/07/260712011748.htm'],
    ['NASA, Voyager greetings in 55 languages', 'https://science.nasa.gov/mission/voyager/golden-record-contents/greetings/'],
    ['The Arecibo message', 'https://en.wikipedia.org/wiki/Arecibo_message'],
  ],
};
