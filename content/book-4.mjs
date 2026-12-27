// Book 4, The Age of Faith. Text is an original summary. Quotations come from old, public-domain translations.
export const book = {
  title: 'The Age of Faith',
  year: 1950,
  chapters: [
    {
      id: 'fall', short: 'The West falls', title: 'The last pagan, and the fall of the West',
      durant: 'Book I, chapters I to IV', dates: 'AD 325 to 529', field: '#a63a24', ink: '#fff',
      lead: 'Durant opens with an emperor who tried to turn the clock back, and then counts the strangers at the frontier. By the time he finishes, nobody rules the West, and a bishop in Africa has explained why that need not be the end of the world.',
      body: `
      <h3>Julian looks backward</h3>
      <p>Constantine’s nephew was raised a Christian and fell in love with the old Greek books. In 361 he became emperor and announced that he still served the gods. He reopened temples, dismissed barbers and cooks from a bloated palace, and wrote better prose than any ruler since Marcus Aurelius. He lasted twenty months. A spear in Persia ended the experiment.</p>
      <h3>A river that failed</h3>
      <p>In 376 whole families of Goths stood on the Danube with the Huns behind them, and begged to come in. Roman officers let them cross, then cheated them of food. Two years later the hungry guests destroyed an emperor and his army at Adrianople. In 410 their descendants walked through the gates of Rome.</p>
      <h3>Two cities</h3>
      <p>Refugees asked Augustine, bishop of Hippo, how God could allow it. His answer took thirteen years and twenty-two books. Every earthly city passes, he wrote. Another city, made of all who love God, is quietly growing inside them. Durant had little faith in the theology and great respect for the writer, who also gave us the first true autobiography.</p>
      <h3>A quiet ending</h3>
      <p>In 476 a German general pensioned off a boy emperor and did not bother to name another. Few people noticed. The new kings kept Roman law, Roman tax men and Roman baths while they could. In Alexandria a mob had already murdered Hypatia, who taught mathematics. In Athens an order from the emperor silenced the school that Plato founded.</p>`,
      scenes: [{id: 'peoples', title: 'Watch the frontier dissolve', intro: 'Move through two centuries, or press play. Each people sets out when its own neighbours push. Select a name to follow one journey from beginning to end.'}],
      moments: [['361', 'Julian becomes emperor'], ['376', 'Goths cross the Danube'], ['410', 'Alaric enters Rome'], ['415', 'Hypatia is murdered'], ['451', 'Attila is stopped in Gaul'], ['476', 'The last emperor in Italy is retired'], ['529', 'The school of Athens is closed']],
      people: [['Hypatia', 'She taught mathematics and philosophy to pagans and Christians alike, and was killed in a quarrel between a bishop and a governor. None of her own books survives.'], ['Alaric', 'A Gothic general who wanted land and a Roman command more than he wanted Rome. He died within months of taking it.'], ['Galla Placidia', 'Daughter of an emperor, carried off by the Goths, married to their king, and later ruler of the West for her son. Her small tomb at Ravenna has a ceiling of blue glass stars.']],
      voice: ['Accordingly, two cities have been formed by two loves: the earthly by the love of self, even to the contempt of God; the heavenly by the love of God, even to the contempt of self.', 'Augustine, The City of God, book 14, translated by Marcus Dods'],
      age: [['The stirrup and the saddle', 'Riders from the steppe sat in firm wooden saddles and shot from the gallop. Stirrups reached Europe with the Avars in the sixth century. Foot soldiers had won Rome’s wars, and horsemen would now win everybody else’s.'], ['Time has a beginning', 'Augustine asked what God was doing before he made the world. There was no before, he answered, because time was made together with things. Some readers of modern cosmology find that surprisingly familiar.']],
      link: {then: 'Rome had taken in newcomers for centuries. It fell apart when it took them in badly.', now: 'Systems rarely fail on the day the headlines give. Trust, repair and tax go first, and the date is chosen afterwards.', next: 'A visitor could arrive as the Goths did, asking for help and not for conquest. How the first officers behave might matter more than anything the emperor says.'},
      since: 'Ancient DNA is redrawing these journeys. In 2025 a study of more than 550 genomes found that from the sixth to the eighth century newcomers from the east replaced over 80 percent of the ancestry in parts of eastern Germany and Poland. The signs point to whole families on the move, and not only to warriors. They were early Slavs.',
      quiz: {q: 'Why did the Goths go to war with Rome in the 370s?', o: ['They had always planned to conquer Italy', 'They were let in as refugees and then starved and cheated', 'Augustine told them to'], a: 1, why: 'Bad officials on one river bank did more harm than a century of raids.'},
    },
    {
      id: 'justinian', short: 'Justinian', title: 'The dome and the law',
      durant: 'Book I, chapters V and VI', dates: 'AD 527 to 565', field: '#4a2a86', ink: '#fff',
      lead: 'The East did not fall. In Constantinople a farmer’s nephew and an actress set out to restore the whole empire. Durant admires what they built and adds up what it cost.',
      body: `
      <h3>The actress and the emperor</h3>
      <p>Theodora grew up behind the race track, the child of a bear keeper. Respectable people never forgave her. When half the city rioted in 532 and Justinian ordered a ship to escape, she refused to run. Purple, she said, makes a fine burial cloth. He stayed. Thirty thousand people are said to have died in the stadium, and he reigned another thirty-three years.</p>
      <h3>A thousand years of law</h3>
      <p>Roman law had grown into a heap that no judge could read. Justinian’s lawyers cut three million lines down to a hundred and fifty thousand. They worked fast, sometimes carelessly, and kept slavery and heresy laws that make us wince. When the West rediscovered their book five centuries later, students crossed Europe to hear it explained.</p>
      <h3>Heaven on four arches</h3>
      <p>The riot had burned the great church. Two mathematicians, Anthemius and Isidore, replaced it in under six years. Their dome was more than thirty metres wide and stood on four arches, with forty windows round its base, so that it seemed to float. Justinian is supposed to have whispered that he had outdone Solomon.</p>
      <h3>The bill</h3>
      <p>His generals took back Africa, Italy and part of Spain, and left Italy poorer than the Goths had. In 541 plague arrived on the grain ships. It came back again and again for two hundred years. Durant’s verdict is that Justinian spent the strength of the East on a memory.</p>`,
      scenes: [
        {id: 'dome', title: 'Put a round dome on a square room', intro: 'This is the problem that Anthemius and Isidore solved. Build the church step by step, then try the dome that fell and the dome that stands.'},
        {id: 'sickness', title: 'A sickness arrives by sea', intro: 'One ship docks with infected fleas. Decide how crowded the city is and what its people do, then follow a hundred days.'},
      ],
      moments: [['527', 'Justinian and Theodora are crowned'], ['532', 'The Nika riot burns the centre'], ['533', 'The Digest of Roman law'], ['537', 'Hagia Sophia is opened'], ['541', 'Plague reaches the empire'], ['552', 'Silkworm eggs are smuggled from the east'], ['558', 'The first dome falls in']],
      people: [['Theodora', 'She founded a refuge for women who had been sold, protected a persecuted Church, and could dismiss a minister. Her portrait at Ravenna is as large as her husband’s.'], ['Anthemius of Tralles', 'A geometer who wrote on burning mirrors. He is said to have shaken a neighbour’s house with steam to win an argument.'], ['Procopius', 'He praised Justinian in public histories and called him a demon in a secret one. Historians need both and trust neither completely.']],
      voice: ['From the lightness of the building, it does not appear to rest upon a solid foundation, but to cover the place beneath as though it were suspended from heaven by the fabled golden chain.', 'Procopius on Hagia Sophia, translated by W. R. Lethaby and H. Swainson'],
      age: [['Silk in a hollow cane', 'Two monks are said to have brought silkworm eggs from the east inside their walking sticks. The empire soon spun its own silk, and one of China’s oldest secrets was out.'], ['Light as an argument', 'Byzantine builders set glass mosaic at slight angles, so that each cube catches the light separately. The gold seems to move as you walk. They wanted you to feel that matter was not the whole story.']],
      link: {then: 'A messy pile of old decisions was compressed into one book, and the book outlived the state.', now: 'We are doing the same with everything ever written. As with the Digest, it matters who decides what to leave out.', next: 'If we ever had to explain our laws to a stranger, we would first have to agree on a short version. Justinian’s lawyers had three years.'},
      since: 'In 2025 researchers identified the plague germ, Yersinia pestis, in teeth from a mass grave under the old race track at Jerash in Jordan. It was the first such proof from near the centre of Justinian’s plague. Tree rings and ice cores add that eruptions around 536 and 540 had already dimmed the sun and chilled the harvests.',
      quiz: {q: 'What did the curved triangles called pendentives make possible?', o: ['A round dome above a square space', 'Windows without glass', 'A church without columns outside'], a: 0, why: 'They carry the circle’s weight down to four piers. Mosques and churches have borrowed the trick ever since.'},
    },
    {
      id: 'persia', short: 'Persia', title: 'The other great empire',
      durant: 'Book I, chapter VII', dates: 'AD 224 to 651', field: '#0e6b62', ink: '#fff',
      lead: 'For four centuries Rome had one equal. Durant gives Sasanian Persia a chapter of its own, because so much that we call Byzantine, Arab or medieval was first tried on there.',
      body: `
      <h3>King of kings</h3>
      <p>The new dynasty called itself the heir of Cyrus. Its kings sat behind a curtain in a palace at Ctesiphon, under one of the widest vaults ever made of plain brick. Fire burned in their temples, and the priests of Zoroaster taught that every person chooses each day between truth and the lie.</p>
      <h3>The immortal soul</h3>
      <p>Khosrow, whom his people named Anushirvan, of the immortal soul, came to power after a social revolt and crushed it. Then he borrowed some of its ideas. Taxes were fixed in advance, land was measured, and orphans were raised by the state. When Justinian closed the school of Athens, its last teachers packed their books and went to him.</p>
      <h3>A game and a hospital</h3>
      <p>From India came fables, numerals and, the story says, a board with sixteen pieces a side. From Syria came Christian doctors, who taught Greek medicine at a school in Gundeshapur. Persia was the place where the books of three civilizations lay on one table. The Arabs would inherit the table.</p>
      <h3>Two tired giants</h3>
      <p>Between 602 and 628 Persia and Byzantium fought the last great war of antiquity. Persians took Jerusalem and Egypt. Byzantines marched almost to Ctesiphon. Both won, both were bankrupt, and neither looked south. Within ten years riders from Arabia had beaten the one and crippled the other.</p>`,
      scenes: [{id: 'counsellor', title: 'The game that crossed three empires', intro: 'Chess has changed on its way to you. Choose a piece and an age, and see how far it could go. Then try the oldest story about the board.'}],
      moments: [['224', 'Ardashir founds the dynasty'], ['260', 'A Roman emperor is taken alive'], ['276', 'The prophet Mani dies in prison'], ['531', 'Khosrow becomes king'], ['614', 'Persia captures Jerusalem'], ['627', 'Byzantium wins near Nineveh'], ['651', 'The last king is killed']],
      people: [['Khosrow I', 'Remembered in a hundred Persian and Arab stories as the just king. He was also capable of drowning a rebellion in blood.'], ['Mani', 'A prophet and painter who tried to join Zoroaster, Buddha and Jesus in a single faith. It spread from Africa to China, and Augustine belonged to it for nine years.'], ['Borzuya', 'A physician sent to India for a herb that gives life. He came back with a book of animal fables, which has since been translated into most languages of the world.']],
      voice: ['It is wisdom which is better than the wealth of every kind which is in the world.', 'The Spirit of Wisdom, a Persian book of Sasanian times, translated by E. W. West'],
      age: [['The windmill', 'On the plains of eastern Persia the wind blows for four months without a pause. By the ninth century, and perhaps earlier, millers there had put it to work with upright sails that turned like a revolving door.'], ['A world with two sides', 'Zoroaster taught that good and evil are real, that they are at war, and that the war will end. Heaven, hell, a last judgement and a named devil have cousins in this old Persian faith. Scholars still argue over who influenced whom.']],
      link: {then: 'Knowledge travelled as gifts between rival kings, inside games, medicines and stories.', now: 'Chess was the first contest in which machines passed the best humans, in 1997. People play more of it now than ever.', next: 'A game is a small world with clear rules, and needs no shared language. It might be a gentler first conversation than mathematics.'},
      since: 'In 2025 archaeologists in northern Iraq reported a building of about AD 500 that seems to be a Christian church or monastery, close to a Sasanian fort. If both were in use together, Christians and Zoroastrians lived there as neighbours. Durant’s picture of a persecuting state is part of the truth and not all of it.',
      quiz: {q: 'Where did the last teachers of the school of Athens go?', o: ['To Rome', 'To an island in the Black Sea', 'To the court of the Persian king'], a: 2, why: 'They came home disappointed, but Khosrow’s peace treaty protected them. It is one of the few treaties to mention philosophers.'},
    },
    {
      id: 'muhammad', short: 'Muhammad', title: 'The merchant who was told to recite',
      durant: 'Book II, chapters VIII and IX', dates: 'AD 570 to 632', field: '#1f7a3d', ink: '#fff',
      lead: 'In a dry valley far from any empire, a merchant of forty said that an angel had spoken to him. Durant, who did not share the faith, judged him by his influence and called him one of the giants of history.',
      body: `
      <h3>Arabia</h3>
      <p>There was no state, only clans. A man without kin was a man without law. Poets were honoured like champions, and Mecca earned its living from caravans and from pilgrims who came to the Kaaba, a shrine full of many gods. Jews and Christians lived in the oases, and their stories were known.</p>
      <h3>Recite</h3>
      <p>Muhammad was an orphan, brought up by relatives, and trusted enough to be nicknamed the honest one. He married Khadija, his employer, a widow of means, and she was the first to believe him. The message was brief. There is one God. You will answer to him. Feed the poor, free the captive, and do not bury your infant daughters.</p>
      <h3>From refugee to ruler</h3>
      <p>The merchants of Mecca laughed, then boycotted, then planned a murder. In 622 he slipped away to Medina, and Muslims count their years from that journey. There he became a judge, a lawgiver and a commander. In 630 he returned to Mecca with ten thousand men, broke the idols, and pardoned most of his enemies.</p>
      <h3>The book</h3>
      <p>Believers hold that the Quran is the word of God. Historians can say that it was recited by Muhammad, learned by heart, and gathered in writing within a generation. It limited the wives a man might take, gave daughters a share of inheritance, and accepted slavery while praising those who freed slaves. Durant asks us to compare it with its own century as well as with ours.</p>`,
      scenes: [{id: 'months', title: 'The month that walks through the seasons', intro: 'A year of twelve moons is about eleven days shorter than a year of the sun. Follow the fasting month of Ramadan, and see what that small gap does in a lifetime.'}],
      moments: [['About 570', 'Muhammad is born in Mecca'], ['610', 'The first recitation'], ['619', 'Khadija dies'], ['622', 'The move to Medina'], ['630', 'Mecca opens its gates'], ['632', 'He dies in Medina'], ['About 650', 'A standard text of the Quran']],
      people: [['Khadija', 'She ran a trading business, hired the young Muhammad, and proposed to him herself. He took no other wife while she lived.'], ['Bilal', 'An enslaved African who was tortured for his faith and bought free. His voice was chosen to call the first Muslims to prayer.'], ['Aisha', 'The Prophet’s wife, and after his death a source for well over a thousand traditions. She also led one side in the first civil war.']],
      voice: ['Recite thou! For thy Lord is the most Beneficent, who hath taught the use of the pen; hath taught Man that which he knoweth not.', 'The Quran, sura 96, translated by J. M. Rodwell'],
      age: [['The camel saddle', 'A frame that sat over the hump let riders fight and let traders load a quarter of a tonne. Camels became so cheap that the Near East almost gave up the wheel. For centuries the donkey path and the camel road were enough.'], ['No picture, no priest', 'Islam placed nobody between the worshipper and God, and put no image in the mosque. The art went into writing instead. Few cultures have loved the shape of letters more.']],
      link: {then: 'A message kept by memory was fixed in writing while people who had heard it were still alive.', now: 'We can now copy any voice perfectly. The old question of a trustworthy chain, who heard it from whom, is urgent again.', next: 'Every tradition that tells of a voice from beyond agrees on one thing. The hearer was frightened first. Contact would also be an event inside a human being.'},
      since: 'Two leaves of an early Quran in Birmingham were dated by radiocarbon. The animal skin was prepared between 568 and 645, with 95 percent probability, which overlaps the Prophet’s own lifetime. The test dates the parchment and not the ink. Still, few founding texts can be followed back so close to their beginning.',
      quiz: {q: 'What event starts the Muslim calendar?', o: ['The birth of Muhammad', 'The move from Mecca to Medina', 'The first recitation'], a: 1, why: 'The community counted from the year it became a community.'},
    },
    {
      id: 'caliphs', short: 'The caliphs', title: 'A city drawn with a compass',
      durant: 'Book II, chapters X and XI', dates: 'AD 632 to 1058', field: '#c98a1c', ink: '#1d1206', deep: '#7a4c06',
      lead: 'In a hundred years the followers of one man ruled from the Pyrenees to the Indus. Durant explains the speed, enjoys the splendour, and looks at who paid.',
      body: `
      <h3>Why so fast?</h3>
      <p>The two old empires were exhausted. Their own subjects, taxed and persecuted over fine points of doctrine, often opened the gates. The Arabs were united for the first time, hungry, and certain. They asked conquered peoples for a tax and usually left their worship alone. Most of Egypt and Syria stayed Christian for centuries.</p>
      <h3>Quarrel in the family</h3>
      <p>Who should lead after the Prophet? The best Muslim, said some. His family, said the followers of Ali. In 680 Ali’s son Husayn was killed with his small company at Karbala. That day still divides Sunni and Shia, and it is mourned every year as if it were yesterday.</p>
      <h3>The round city</h3>
      <p>In 762 the caliph al-Mansur had a circle marked out in ashes beside the Tigris and set alight, so that he could see his capital before it existed. Baghdad had four gates, each on the road to a province. In two generations it was among the largest cities on earth, with floating bridges, street lamps, hospitals and a police force.</p>
      <h3>The arithmetic of splendour</h3>
      <p>Harun al-Rashid of the Arabian Nights gave pearls to poets. Canals and markets made the wealth, and so did slaves, some of whom drained the southern marshes until they rose in revolt. Farmers fled from tax collectors. By the tenth century the caliph was a prisoner of his own guards, and the provinces were courts of their own.</p>`,
      scenes: [{id: 'roundcity', title: 'Walk into the round city', intro: 'Nothing of al-Mansur’s Baghdad stands above the ground. Writers who walked its streets left descriptions, and this plan follows them. Choose a ring and go in.'}],
      moments: [['632', 'Abu Bakr is the first caliph'], ['637', 'The Arabs enter Jerusalem and Ctesiphon'], ['680', 'Husayn is killed at Karbala'], ['691', 'The Dome of the Rock'], ['711', 'Armies cross to Spain and to the Indus'], ['762', 'Baghdad is founded'], ['869', 'The Zanj rise in revolt']],
      people: [['Umar', 'The second caliph conquered an empire and, tradition says, entered Jerusalem in a patched cloak, taking turns with his servant on one camel.'], ['Khayzuran', 'Bought as a slave from Yemen, she became the wife of one caliph and the mother of two. Petitioners waited at her door and not at theirs.'], ['Shahrazad', 'She never lived, and she outlasted them all. The Nights gathered Indian, Persian and Arab tales about a woman who saves her life by leaving a story unfinished.']],
      voice: ['If I do well, support me; if ill, then set me right. Obey me as I obey the Lord and his Prophet; wherein I disobey, obey me not.', 'Abu Bakr to the people of Medina, from William Muir, The Caliphate'],
      age: [['The cheque', 'A merchant in Baghdad could write a sakk, a signed order to pay, and have it honoured in a distant city. The word may be the ancestor of our own cheque.'], ['Five prayers and a direction', 'Every mosque had to face Mecca and every prayer had its hour. That gave the astronomer a job in the house of worship. For centuries faith paid for some of the best spherical trigonometry in the world.']],
      link: {then: 'A capital was planned as a perfect circle, and it outgrew the circle in a few decades.', now: 'Grand designs for digital societies have the same habit. The market sets up outside the gate, and the market wins.', next: 'A colony on another world would have to be drawn before it is lived in. Baghdad suggests that we should leave room for the suburbs.'},
      since: 'Much of what we know of Abbasid life is still arriving. In 2025 Iraqi archaeologists announced a large Abbasid town near Basra, with palaces, streets and coins of the tenth century. The round city itself lies under modern Baghdad and has never been dug. Its size is still a matter of argument.',
      quiz: {q: 'Why did many towns in Syria and Egypt accept Arab rule quickly?', o: ['They had been worn down by war, taxes and religious persecution', 'They had never been ruled by an empire before', 'They all converted to Islam at once'], a: 0, why: 'Conversion took centuries. Relief from the old masters was immediate.'},
    },
    {
      id: 'wisdom', short: 'The House of Wisdom', title: 'The caliph’s translators',
      durant: 'Book II, chapter XII', dates: 'AD 750 to 1050', field: '#0c5c8a', ink: '#fff',
      lead: 'Baghdad wanted to know everything, and paid for it. Durant spent some of his happiest pages here, among doctors, stargazers and mathematicians who wrote in Arabic and came from every faith.',
      body: `
      <h3>Paper</h3>
      <p>Chinese prisoners taken in 751 are said to have shown the Arabs how to make it. By 800 there was a mill in Baghdad, and soon a whole street of booksellers. Parchment had made books precious. Paper made them common, and a clerk could own a library.</p>
      <h3>Its weight in gold</h3>
      <p>The caliph al-Mamun gathered manuscripts from Byzantium, Persia and India. Hunayn ibn Ishaq, a Christian, compared several copies of each Greek work before he translated a line of it. People said he was paid the weight of his books in gold, and noticed that he wrote on very thick paper. Many Greek works now exist only because of his circle.</p>
      <h3>Restoring and balancing</h3>
      <p>Al-Khwarizmi explained Indian numerals, zero included, and wrote a short book on solving equations. One word of its title, al-jabr, became algebra. His own name became algorithm. Al-Biruni measured the size of the earth from one mountain and came remarkably close.</p>
      <h3>See for yourself</h3>
      <p>Al-Razi told measles from smallpox and suspected the authorities. Ibn Sina put all medicine into one book, which Europe used for five hundred years. Ibn al-Haytham sat in a dark room, let light through a small hole, and proved that we see because light enters the eye. He built his argument out of experiments, and warned readers to doubt their teachers.</p>`,
      scenes: [
        {id: 'square', title: 'Solve an equation by finishing a square', intro: 'This is al-Khwarizmi’s own famous example, done as he did it, with areas and no symbols. Change the numbers and complete the square.'},
        {id: 'camera', title: 'A dark room with a hole in it', intro: 'Ibn al-Haytham watched lamps through a small opening. Move the lamps, change the size of the hole, and find out why the picture is upside down.'},
      ],
      moments: [['751', 'Paper makers are captured at Talas'], ['About 820', 'Al-Khwarizmi writes his algebra'], ['873', 'Hunayn ibn Ishaq dies'], ['About 910', 'Al-Razi describes smallpox and measles'], ['About 1021', 'The Book of Optics'], ['About 1025', 'Ibn Sina finishes the Canon'], ['1030', 'Al-Biruni’s book on India']],
      people: [['Hunayn ibn Ishaq', 'He translated a hundred works of Galen into Syriac or Arabic, and once went to prison because he would not mix a poison for the caliph.'], ['Al-Biruni', 'He learned Sanskrit to describe India fairly, and wrote that the earth might well turn. The mathematics worked either way, he said, so the question belonged to physics.'], ['Mariam al-Asturlabi', 'A maker of astrolabes in tenth-century Aleppo. A catalogue of 988 mentions her in a line, as the daughter and apprentice of a master. Nearly everything else told about her is modern invention.']],
      voice: ['A short work on Calculating by the rules of Completion and Reduction, confining it to what is easiest and most useful in arithmetic.', 'Al-Khwarizmi on his own book, translated by Frederic Rosen'],
      age: [['The alembic', 'Arab chemists improved the still and used it for rose water, oils and medicines. They left us the words alcohol, alkali and elixir, and a habit of writing down the recipe.'], ['Reason in the mosque', 'A school of theologians, the Mutazila, taught that God is just and that reason can find out what justice is. For a time the caliphs forced this on everyone. It was a strange fate for a party of free thought, and it did not last.']],
      link: {then: 'The ideas of three civilizations were poured into one language and became more than their sum.', now: 'The word algorithm is a man’s name. A model trained on every language at once is a new House of Wisdom, and it needs the same care over which manuscript is right.', next: 'If a message from another star had to be read, we would need a Hunayn. Someone would have to collect every copy, compare, and refuse to guess.'},
      since: 'Historians now doubt that the House of Wisdom was a grand academy with staff and observatory. The documents describe something closer to a palace library. The translation movement itself was real, and larger than any one building. Rich families, doctors and officials paid for it for two hundred years.',
      quiz: {q: 'Where does the word algorithm come from?', o: ['A Greek word for number', 'A river near Baghdad', 'The name of al-Khwarizmi'], a: 2, why: 'Latin readers wrote his name as Algoritmi. Every program you have ever used carries it.'},
    },
    {
      id: 'cordoba', short: 'Córdoba', title: 'The garden in the west',
      durant: 'Book II, chapter XIII', dates: 'AD 711 to 1086', field: '#b5482a', ink: '#fff',
      lead: 'A prince escaped the massacre of his family, swam a river, crossed Africa and founded a kingdom in Spain. Durant finds there a civilization of fountains, libraries and mixed company, and does not hide its cracks.',
      body: `
      <h3>The prince and the palm</h3>
      <p>Abd al-Rahman was nineteen when his house fell. Six years later he ruled Córdoba. He planted a palm tree from Syria and wrote to it as a fellow exile. In 785 he bought half of a church and began a mosque on the site. His heirs kept adding aisles, until a forest of eight hundred columns stood under red and white arches.</p>
      <h3>The largest city in the West</h3>
      <p>By the tenth century Córdoba had paved streets, hundreds of baths and lamps after dark, when Paris was a muddy island. The caliph al-Hakam sent agents to buy books in Cairo and Baghdad. His library was said to hold four hundred thousand volumes. The number is probably legend. The passion was not.</p>
      <h3>Living together</h3>
      <p>Muslims, Christians and Jews shared streets, songs and business. The Jewish physician Hasdai ran the caliph’s foreign affairs. This was tolerance with a tax, and never equality. In the 850s about fifty Christians courted execution by insulting the Prophet in public. In 1066 a mob in Granada killed the Jewish minister and many of his people.</p>
      <h3>The breaking</h3>
      <p>After 1009 the caliphate split into some thirty little courts, each with a poet and a grudge. Christian kings pushed south and took Toledo in 1085. They found its libraries, and had the sense to hire translators. Through that door Aristotle and algebra came to Paris and Oxford.</p>`,
      scenes: [{id: 'astrolabe', title: 'Hold the sky in your hand', intro: 'The astrolabe was the pocket computer of its age. Set the date and the hour, turn the net of stars, and ask it a question that a traveller, a sailor or a worshipper might have asked.'}],
      moments: [['711', 'An army crosses from Africa'], ['756', 'Abd al-Rahman takes Córdoba'], ['785', 'The great mosque is begun'], ['929', 'Córdoba proclaims its own caliph'], ['1013', 'The city is sacked'], ['1085', 'Toledo falls to Castile'], ['1492', 'Granada, the last kingdom, surrenders']],
      people: [['Al-Zahrawi', 'A surgeon near Córdoba who drew some two hundred instruments, many of his own design, and stitched wounds with gut. European surgeons copied his pictures for centuries.'], ['Ibn Hazm', 'He wrote a tender book about love and a vast one comparing religions. When a prince burned his works, he answered that they could burn the paper but not what the paper held.'], ['Lubna of Córdoba', 'A poet and mathematician of slave birth, named by an Arab historian as a secretary to the caliph and at home in the palace library.']],
      voice: ['Beautiful palm-tree! thou art, like me, a stranger in this land.', 'Abd al-Rahman, first emir of Córdoba, from Calvert and Gallichan, Cordova'],
      age: [['The water wheel and the orange', 'Arab farmers brought lemons, spinach, cotton, sugar and rice, along with the canals and lifting wheels to water them. A water court that traces itself to those days still meets in Valencia every Thursday.'], ['Three books, one street', 'Scholars of each faith argued with the others using the same Aristotle. Ibn Rushd of Córdoba held that truth cannot contradict truth. Paris would fight over that sentence for a century.']],
      link: {then: 'Peoples who prayed differently worked from the same books, and the work travelled further than the peace did.', now: 'Open science is our Toledo. Teams whose governments do not speak still share code and data.', next: 'Translators were the real heroes of the frontier. A first contact would make translator the most important job on earth.'},
      since: 'In 2024 a historian in Verona noticed something on a museum astrolabe. It was made in Muslim Spain in the eleventh century, with prayer lines and Arabic star names. Later owners had scratched Hebrew words on it, and someone else added western numerals. Three communities had used one instrument, each correcting the last.',
      quiz: {q: 'How did much of Greek and Arabic science reach northern Europe?', o: ['Crusaders carried it back from Jerusalem', 'Translators worked in Spain after Toledo changed hands', 'Vikings traded for it'], a: 1, why: 'Jews, Christians and Muslims translated side by side, often through a spoken Spanish that nobody wrote down.'},
    },
    {
      id: 'khayyam', short: 'Omar Khayyam', title: 'The poet, the pattern and the Mongols',
      durant: 'Book II, chapter XIV', dates: 'AD 1058 to 1258', field: '#137f8c', ink: '#fff',
      lead: 'Turks now ruled in the name of helpless caliphs, and Persia had a golden autumn. Durant lingers over its poets and tiles, because he knows who is riding toward them.',
      body: `
      <h3>The great vizier</h3>
      <p>Nizam al-Mulk, minister to the Seljuk sultans, built colleges across the empire and wrote a manual on ruling well. He could not stop a sect in the mountain castle of Alamut, which sent young men with daggers to the courts of its enemies. One of them killed him in 1092. The sect left us the word assassin.</p>
      <h3>The tent maker’s son</h3>
      <p>Omar Khayyam solved cubic equations with curves, and helped to reform the calendar so well that it was closer to the sun than the one we use. He was also credited with four-line verses about wine, dust and doubt. How many are truly his, nobody knows. The English version of 1859 made him more famous than his mathematics ever did.</p>
      <h3>The great doubter</h3>
      <p>Al-Ghazali was the most celebrated professor in Baghdad when he lost his faith, and then his voice. He gave away his money and wandered for years as a Sufi. He came back sure that God is known by the heart, and turned philosophy’s own tools against the philosophers. Durant thought he closed a door. Others think he opened a window.</p>
      <h3>February 1258</h3>
      <p>The Mongols had already emptied the cities of Persia. Now Hulagu’s army broke the walls of Baghdad and killed for days. The dead were counted in hundreds of thousands, though no figure is secure. Libraries went into the river. The story that the Tigris ran black with ink was written later, and it says what people felt.</p>`,
      scenes: [{id: 'pattern', title: 'Weave a pattern that never needs a ruler', intro: 'Craftsmen in Persia drew endless stars with a few simple rules. Choose a grid, change one angle, and watch the lines find their own way.'}],
      moments: [['1010', 'Firdausi finishes the Book of Kings'], ['1055', 'The Seljuk Turks enter Baghdad'], ['1079', 'A new solar calendar'], ['1092', 'Nizam al-Mulk is murdered'], ['1111', 'Al-Ghazali dies'], ['1258', 'The Mongols take Baghdad'], ['1260', 'Egypt stops them at Ain Jalut']],
      people: [['Firdausi', 'He worked for some thirty years on the epic of the Persian kings, sixty thousand couplets by tradition. The sultan paid in silver what had been promised in gold.'], ['Rabia of Basra', 'A freed slave and mystic of the eighth century. She is said to have carried fire and water through the street, to burn heaven and drown hell, so that people would love God for himself.'], ['Rumi', 'His family fled the Mongols from Balkh. In Konya he became the most widely read of all Persian poets, and his followers still turn.']],
      voice: ['Awake! for Morning in the Bowl of Night has flung the Stone that puts the Stars to Flight.', 'Omar Khayyam, translated very freely by Edward FitzGerald, 1859'],
      age: [['Glazed tile', 'Potters who wanted to imitate Chinese porcelain invented a white glaze of tin, and painted it with blue and with a metallic lustre. Buildings of mud brick began to shine like water.'], ['The Sufi path', 'Beside the law grew a religion of music, poverty and longing. Sufi brotherhoods walked where armies could not, and carried Islam to Bengal, West Africa and the islands of Indonesia.']],
      link: {then: 'Centuries of books were lost in a week because there were too few copies in too few places.', now: 'We store more than any age, on machines that last about ten years. Copying is still the only form of permanence.', next: 'Patterns need no translation. If two minds from different worlds met, a star made of ten lines might be understood before a word was.'},
      since: 'In 2007 two physicists showed that craftsmen in Isfahan had tiled a shrine of 1453 with a pattern very close to one that Western mathematics described only in the 1970s. It almost never repeats. Historians have also softened the old story that science in Islam died with al-Ghazali or the Mongols. Observatories at Maragha and Samarkand came afterwards.',
      quiz: {q: 'What did Omar Khayyam do besides the poems?', o: ['He solved cubic equations and reformed a calendar', 'He founded the Assassins', 'He built the walls of Baghdad'], a: 0, why: 'The calendar of Iran still descends from his. It keeps step with the sun better than ours does.'},
    },
    {
      id: 'byzantium', short: 'Byzantium', title: 'Fire, icons and a new alphabet',
      durant: 'Book IV, chapter XVIII', dates: 'AD 565 to 1204', field: '#7d1f5a', ink: '#fff',
      lead: 'The Greeks of Constantinople called themselves Romans for eleven hundred years. Durant returns to them now, and asks how a state with so many plots and so many enemies refused to die.',
      body: `
      <h3>The secret weapon</h3>
      <p>In the 670s an Arab fleet lay under the walls. A refugee named Callinicus gave the emperor a liquid that burned on water, pumped through bronze tubes. Greek fire saved the city, and the recipe was guarded so closely that it was finally lost. We can guess at petroleum. We cannot be sure.</p>
      <h3>The war over pictures</h3>
      <p>Was an icon a window to heaven, or an idol? In 726 the emperor Leo turned against them, and for more than a century mosaics were scraped and monks were beaten. Two empresses, Irene and Theodora, brought the pictures back. Durant enjoys the irony. A dispute about art was settled by women whom the bishops would not have allowed to preach.</p>
      <h3>Letters for the Slavs</h3>
      <p>In 863 two brothers from Thessalonica, Cyril and Methodius, went north to preach. The Slavs had no alphabet, so Cyril invented one to fit the sounds they used. His pupils in Bulgaria made a simpler script and named it after him. Over two hundred million people write in it today.</p>
      <h3>The slow bleeding</h3>
      <p>Around 1025 the empire was again the richest state in Europe. Then Turks took the farms of Asia Minor, Venice took the trade, and in 1054 the churches of Rome and Constantinople cursed each other. In 1204 it was an army of Christians, on its way to Jerusalem, that broke in and carried off a thousand years of treasure.</p>`,
      scenes: [{id: 'letters', title: 'Give a language its letters', intro: 'Type a name and watch it move through Greek, Glagolitic and Cyrillic. Then see which sounds Greek could not write, and how Cyril solved the problem.'}],
      moments: [['717', 'The great Arab siege fails'], ['726', 'The quarrel over icons begins'], ['863', 'Cyril and Methodius go to Moravia'], ['988', 'Vladimir of Kyiv is baptized'], ['1054', 'Rome and Constantinople part'], ['1071', 'The Turks win at Manzikert'], ['1204', 'Crusaders sack the city']],
      people: [['Anna Comnena', 'An emperor’s daughter who plotted for the throne, lost, and wrote a brilliant history of her father’s reign. She is among the first women known to have written a major history.'], ['Basil II', 'He never married, ate like a soldier and left a full treasury. Later legend says that he blinded thousands of Bulgarian prisoners, and historians doubt the number.'], ['Kassia', 'A nun of the ninth century whose hymns are still sung in Holy Week. Tradition says she lost an emperor by answering him too cleverly.']],
      voice: ['Time in its irresistible and ceaseless flow carries along on its flood all created things, and drowns them in the depths of obscurity.', 'Anna Comnena, The Alexiad, translated by Elizabeth Dawes'],
      age: [['The fork', 'A Byzantine princess married in Venice around 1004 ate with a small golden fork. A churchman called it a scandal, since God had provided fingers. Italy kept the fork.'], ['Painting with patience', 'An icon was prayed over and painted by rule, with no signature. Its gold is not a sky. It says that this scene is not happening in any place or time.']],
      link: {then: 'Two brothers believed that every people should hear the message in its own tongue, and built the tool to do it.', now: 'Most of the world’s seven thousand languages are still poorly served by computers. Who writes the alphabet decides who can join.', next: 'Cyril listened before he wrote. A script for an unknown language must begin with its sounds, or whatever it uses in the place of sounds.'},
      since: 'Durant followed older historians who thought the empire static and overdressed. Newer work stresses its schools, hospitals and careful money. Its gold coin kept nearly full value from Constantine until the 1030s, some seven hundred years. Very few currencies have ever done so well.',
      quiz: {q: 'Why did Cyril invent a new alphabet?', o: ['The emperor had banned Greek letters', 'To keep his letters secret from Rome', 'Slavic languages had sounds that Greek letters could not write'], a: 2, why: 'He made it fit the speech of the people who would use it. The script now called Cyrillic was made by his pupils.'},
    },
    {
      id: 'jews', short: 'The Jews', title: 'A people carried by a book',
      durant: 'Book III, chapters XV to XVII', dates: 'AD 135 to 1300', field: '#274a9c', ink: '#fff',
      lead: 'They had no land, no army and no king. Durant gives them a whole section, because few histories show so plainly that a nation can live inside a text.',
      body: `
      <h3>The sea of the Talmud</h3>
      <p>When the Temple was gone, teachers in Galilee and Babylonia argued about everything it had meant. Around AD 200 their law was written down. By about 600 the arguments over that law filled the Talmud, some two million words of cases, jokes, medicine and prayer. It keeps the losing opinion beside the winner, in case a later age should need it.</p>
      <h3>Scattered</h3>
      <p>Jews lived from Cologne to Cochin. Rulers barred them from land and from guilds, then blamed them for lending money, which was one of the few trades left. A Jewish merchant could find a cousin, a law court and a shared alphabet in almost any port. A letter written in Cairo might be answered from India.</p>
      <h3>The wine grower of Troyes</h3>
      <p>Rashi kept vineyards in Champagne and wrote notes to help pupils through the Talmud. They are so clear that every printed copy still carries them. In 1096, on the road to Jerusalem, crusaders stopped to murder the communities of the Rhine. Some families killed their own children so that nobody could baptize them.</p>
      <h3>From Moses to Moses</h3>
      <p>Moses Maimonides fled Córdoba as a boy, when a harsher dynasty made Jews choose between conversion and exile. In Cairo he became physician to the sultan’s court, put the whole of Jewish law in order, and wrote a guide for people torn between Aristotle and the Bible. Some rabbis had it burned. Aquinas read it and quoted it with respect.</p>`,
      scenes: [{id: 'page', title: 'One page, a thousand years of conversation', intro: 'A page of the Talmud holds many centuries at once. Select each block to hear who is speaking, and turn the lights on in the order that they were written.'}],
      moments: [['About 200', 'The Mishnah is written down'], ['About 600', 'The Babylonian Talmud takes its form'], ['1040', 'Rashi is born in Troyes'], ['1096', 'Massacres along the Rhine'], ['1190', 'The Guide for the Perplexed'], ['About 1285', 'The Zohar appears in Spain'], ['1290', 'England expels its Jews']],
      people: [['Maimonides', 'His day began at the palace and ended lying down, still seeing patients. He told a friend that he was often too weak to speak at nightfall.'], ['Judah Halevi', 'A physician and the finest Hebrew poet of Spain. His heart, he wrote, was in the east and he at the end of the west. He sailed for Palestine in old age.'], ['Wuhsha the broker', 'A businesswoman of Cairo around 1100, known only from letters and accounts found in a synagogue store room. She lent money, had a lover, and left gifts to the congregation that disapproved.']],
      voice: ['One should accept the truth from whatever source it proceeds.', 'Maimonides, The Eight Chapters, translated by Joseph Gorfinkle'],
      age: [['A network of letters', 'Merchants sent copies of the same letter by several ships, trusted partners they had never met, and settled debts through agents. It was a banking system made of reputation.'], ['A ladder of numbers', 'Mystics of Spain and Provence read the Bible as a code and mapped God’s hidden life as ten lights joined by paths. They called it the received tradition, Kabbalah.']],
      link: {then: 'A people kept its identity by teaching every generation to read, question and answer the same pages.', now: 'The Talmud is a hypertext with its sources attached. Machines that answer us would be easier to trust if they also showed their dissenting opinions.', next: 'If humans ever live scattered among worlds, they may need what the Jews made. It would be a home that can be carried and a calendar that everyone keeps.'},
      since: 'About 400,000 scraps of paper from the store room of a Cairo synagogue show this world from the inside, with letters, shopping lists and drafts in the hand of Maimonides. Only a tenth had been transcribed. In 2025 a project named MiDRASH began using artificial intelligence to read the rest, with scholars checking the hardest pages.',
      quiz: {q: 'What does the Talmud do with opinions that lost the argument?', o: ['It deletes them', 'It keeps them on the page', 'It hides them in code'], a: 1, why: 'A later court might need them. It is a rare idea, and a useful one.'},
    },
    {
      id: 'monks', short: 'Monks and copyists', title: 'The last library in the West',
      durant: 'Book IV, chapters XIX and XXI', dates: 'AD 529 to 1000', field: '#3f6212', ink: '#fff',
      lead: 'Towns shrank, roads broke, and most people never saw a coin. Durant does not romanticize the Dark Ages. He goes to look for the few rooms where somebody was still copying a book.',
      body: `
      <h3>A rule for ordinary saints</h3>
      <p>Benedict had tried living alone in a cave. Around 530 he wrote a gentler plan for a house of monks. They would pray at set hours, work with their hands, read, and own nothing. A monk had about a quarter of a litre of wine a day, because Benedict could not persuade them to do without. The rule spread because it asked for the possible.</p>
      <h3>The edge of the world</h3>
      <p>Ireland had never been Roman, and now it became the teacher of Europe. Its monks drew letters that knot into birds and lions. They sailed in boats of hide to Scotland, France and Italy, and founded monasteries as they went. One of them, Columbanus, scolded kings and popes in equally good Latin.</p>
      <h3>Bede</h3>
      <p>At Jarrow in northern England a monk who hardly ever left home wrote the history of his people. He named his sources and warned readers when he had only hearsay. He also made popular the habit of counting years from the birth of Christ, and it is why you call this year what you do.</p>
      <h3>What was lost</h3>
      <p>A Bible could take the skins of hundreds of calves and years of work. Monks copied what they needed first, and that was not usually Lucretius. Some works survived in a single copy, nibbled by mice. When Durant thanks the Church for saving the classics, he also mentions the pages that were scraped clean to make room for psalms.</p>`,
      scenes: [{id: 'copyist', title: 'Copy after copy after copy', intro: 'Every hand makes small mistakes, and the next hand copies them. Send a sentence down the centuries. Then play the modern scholar, and work back to what the author wrote.'}],
      moments: [['About 530', 'Benedict writes his Rule'], ['563', 'Columba settles on Iona'], ['590', 'Gregory the Great becomes pope'], ['597', 'Missionaries land in Kent'], ['About 700', 'The Lindisfarne Gospels'], ['731', 'Bede finishes his History'], ['About 800', 'The Book of Kells']],
      people: [['Gregory the Great', 'A rich Roman who turned his house into a monastery. As pope he fed a starving city, wrote eight hundred letters that survive, and called himself servant of the servants of God.'], ['Hilda of Whitby', 'She ruled a house of both men and women, trained five bishops, and encouraged a shy cowherd named Caedmon to sing the first English poem we know.'], ['Boethius', 'A Roman scholar who planned to put all of Plato and Aristotle into Latin. In prison, waiting to be killed, he wrote instead about what fortune cannot take away.']],
      voice: ['So this life of man appears for a little while, but of what is to follow or what went before we know nothing at all.', 'Bede, Ecclesiastical History, translated by A. M. Sellar'],
      age: [['The space between words', 'Romans wrote without gaps, and read aloud to make sense of it. Irish scribes, for whom Latin was a foreign language, began to separate the words. Silent reading became easy, and so did private thought.'], ['Work is prayer', 'Philosophers had looked down on manual labour. Benedict put it into the holy day, between psalms. Some historians think that this quiet change of attitude helps to explain Europe’s later love of machines.']],
      link: {then: 'A few careful copyists decided what the future would know of the past.', now: 'The first web pages are already vanishing. Archivists race to copy them, and must choose, like the monks, with little time and no certainty.', next: 'The golden records on the two Voyager craft may last a billion years. They are a manuscript in two copies, with the instructions drawn on the lid.'},
      since: 'In 2026 two scholars from Dublin announced a forgotten copy of Bede’s History in the National Library in Rome. It was made at the Italian abbey of Nonantola, and had been thought lost. The Old English words of Caedmon’s hymn stand in the main text, where other early copies push them to the margin. An old book was sitting on a shelf, waiting for someone to look.',
      quiz: {q: 'Why did Irish scribes begin to put spaces between words?', o: ['To use up more parchment', 'Latin was a foreign language to them, and spaces made it easier to read', 'Benedict’s rule demanded it'], a: 1, why: 'Learners invented one of the most useful improvements in the history of writing.'},
    },
    {
      id: 'charlemagne', short: 'Charlemagne', title: 'The king who slept with a writing tablet',
      durant: 'Book IV, chapter XIX', dates: 'AD 751 to 987', field: '#e0b23c', ink: '#1f1406', deep: '#7a5204',
      lead: 'He was over six feet tall, hated doctors and loved swimming. Durant likes him enormously, and measures how much one energetic person can do for a civilization, and for how long.',
      body: `
      <h3>Fifty-three campaigns</h3>
      <p>Charles, king of the Franks, fought almost every summer of his life. He took Lombard Italy, Bavaria and the lands of the Avars. He fought the pagan Saxons for thirty years, and once had thousands of prisoners beheaded. Baptism or death was the law he gave them. His own adviser, Alcuin, told him that faith cannot be forced.</p>
      <h3>Christmas in Rome</h3>
      <p>On the twenty-fifth of December 800 the pope put a crown on his head, and the crowd called him emperor. The West had not had one for three centuries. Who had given it to whom? Popes and emperors would fight over that small gesture for five hundred years.</p>
      <h3>A school in the palace</h3>
      <p>Charles could read but had never learned to write. He put tablets under his pillow and practised at night. He hired the best teachers of England, Italy and Spain, and sat in class with his children. He ordered every monastery to open a school. Scribes were told to use clean copies and a clear hand, and most of the Latin literature we own survives because of what they copied.</p>
      <h3>Three grandsons</h3>
      <p>His empire held together by his presence, because he was always on the road. His son was devout and weak. In 843 three grandsons cut the map in three at Verdun. The western part became France and the eastern part Germany. The strip between them has been fought over ever since. Then sails appeared on the rivers.</p>`,
      scenes: [{id: 'verdun', title: 'Divide an empire between three brothers', intro: 'It is 843, and a hundred and twenty agents have listed every estate. Move the two borders and try to be fair. Then see what the brothers signed.'}],
      moments: [['732', 'Charles Martel fights an Arab army near Tours'], ['751', 'His son takes the crown'], ['778', 'The rearguard dies at Roncesvalles'], ['782', 'Alcuin comes to the palace school'], ['800', 'Charles is crowned in Rome'], ['843', 'The empire is divided at Verdun'], ['987', 'A new family rules France']],
      people: [['Alcuin of York', 'A schoolmaster who wrote textbooks as dialogues and signed letters with nicknames. He helped to give Europe the punctuation mark that became our question mark.'], ['Dhuoda', 'A noblewoman of southern France who wrote a handbook of advice for a son taken from her as a hostage. It is one of the few books by a laywoman of that age.'], ['Abul-Abbas', 'An elephant. Harun al-Rashid sent him from Baghdad with a brass water clock, and he walked over the Alps to Aachen in 802.']],
      voice: ['He also tried to write, and used to keep tablets and blanks in bed under his pillow.', 'Einhard, Life of Charlemagne, translated by Samuel Epes Turner'],
      age: [['Small letters', 'The scribes of his abbeys shaped a neat round script with gaps between words. Italian scholars found it six hundred years later, thought it ancient Roman, and copied it. You are reading its descendant now.'], ['The tenth sheep', 'A tax of one tenth for the Church became law. It paid for priests, the poor and buildings, and tied every village to a parish. Religion was now also an address.']],
      link: {then: 'A ruler who could barely write made writing the business of the state.', now: 'It is not too late, at any age or in any office, to be a beginner. He was among the most powerful men alive, and he practised his letters.', next: 'His empire depended on one person, and his handwriting did not. If we send anything to the future, it had better be a standard.'},
      since: 'In 2014 scientists reported on bones kept in Aachen and thought to be his. They fit a tall, thin man of about 1.84 metres who died old, with worn knees and heels, as you would expect of a rider. Historians now give more credit to the kings before and after him. The revival of learning was a relay and not a single flame.',
      quiz: {q: 'Which of Charlemagne’s projects do you use every day?', o: ['The clear small letters his scribes perfected', 'His coins', 'His palace chapel'], a: 0, why: 'Lower-case printing type descends from the script of his monasteries.'},
    },
    {
      id: 'vikings', short: 'The Vikings', title: 'Long ships, silver and a parliament on the rocks',
      durant: 'Book IV, chapter XX', dates: 'AD 793 to 1066', field: '#24566e', ink: '#fff',
      lead: 'To the monks they burned, they were the end of the world. Durant follows them home, and finds farmers, shipwrights, lawyers and some of the best storytellers in Europe.',
      body: `
      <h3>The ship</h3>
      <p>It was built of overlapping planks, light enough to carry past a waterfall, and it bent with the waves. It needed less than a metre of water, so no town on a river was safe. In June 793 such ships came out of the sea at Lindisfarne. Ninety years later hundreds of them lay under the walls of Paris.</p>
      <h3>East for silver</h3>
      <p>Swedes went the other way, up the Russian rivers and down to the Black Sea and the Caspian. They sold furs, amber, honey and slaves. The word slave itself comes from Slav. Arab silver coins turn up in Scandinavian fields by the hundred thousand. The Slavs called these traders Rus, and Kyiv grew up round their fort.</p>
      <h3>An island of lawyers</h3>
      <p>Settlers who disliked kings sailed to Iceland. In 930 they founded the Althing, a yearly assembly held in the open air, where one man recited a third of the law from memory. They also wrote sagas, plain and deadly prose about neighbours who cannot stop a quarrel. Durant ranks them with the best fiction of the age.</p>
      <h3>Settling down</h3>
      <p>Around the year 1000 Leif Eriksson landed in North America and found the locals unwilling to share it. By then most of his people were Christian. Those who had been given Normandy to keep them quiet spoke French within a century. In 1066 one of them took England. The raiders had become the police.</p>`,
      scenes: [{id: 'voyages', title: 'Sail with them', intro: 'Pick a voyage and follow the ship. Watch how far it goes, what it carries, and how little water it needs.'}],
      moments: [['793', 'The raid on Lindisfarne'], ['About 870', 'Settlers reach Iceland'], ['885', 'Paris is besieged'], ['911', 'Normandy is granted to Rollo'], ['930', 'The Althing first meets'], ['About 1000', 'Landfall in North America'], ['1066', 'Two invasions of England in one autumn']],
      people: [['Gudrid', 'She sailed to Vinland, bore the first European child known to have been born in America, returned, walked to Rome, and ended as a nun in Iceland.'], ['Alfred of Wessex', 'He hid from the Danes in a marsh, came back and beat them, and then translated Latin books into English himself because he thought every free boy should read.'], ['Ibn Fadlan', 'An envoy from Baghdad who met the Rus on the Volga in 922. He admired their bodies, despaired of their washing, and left the only eyewitness account of a ship burial.']],
      voice: ['Cattle die and kinsmen die, thyself too soon must die, but one thing never, I ween, will die: fair fame of one who has earned.', 'The Hávamál, translated by Olive Bray'],
      age: [['Sails of wool', 'A large sail could take the fleece of hundreds of sheep and years of spinning. The ships that frightened Europe were built as much by women with spindles as by men with axes.'], ['Gods who will lose', 'Odin gave an eye for wisdom, and knew that he would die in the last battle and fight it anyway. It is a rare religion that promises its gods defeat. It taught people how to behave when there was no hope.']],
      link: {then: 'A cheap, light ship turned farmers at the edge of the world into neighbours of everyone.', now: 'New tools give reach to small groups long before anyone has agreed on the rules. The Vikings raided first and founded parliaments afterwards.', next: 'They reached America five centuries before Columbus, and nothing came of it. A first contact can fail quietly if there is no reason to stay.'},
      since: 'A wooden beam from Newfoundland was cut with metal tools in exactly 1021, scientists showed in that anniversary year. In 2025 a study of the Bedale hoard, found in Yorkshire, traced nearly a third of its silver to the mints of Iran and Iraq. In 2026 Danish archaeologists reported a textile works of more than eighty huts, begun before the raids did.',
      quiz: {q: 'Why were Viking ships so dangerous to towns far from the sea?', o: ['They carried cannon', 'They floated in very shallow water and could go up rivers', 'They sailed only at night'], a: 1, why: 'A ship that needs less than a metre of water can turn almost any river into a coast.'},
    },
    {
      id: 'feudal', short: 'Lords and peasants', title: 'Land, loyalty and the plough',
      durant: 'Book IV, chapter XXII, and Book V, chapter XXV', dates: 'AD 800 to 1300', field: '#8a5a12', ink: '#fff',
      lead: 'When no king could protect you, you looked for a strong neighbour. Durant explains feudalism as a bargain made in danger, and then turns to the people underneath it, who fed everybody.',
      body: `
      <h3>The bargain</h3>
      <p>A man knelt, put his hands between the hands of another, and became his vassal. He owed forty days of war a year and good advice. He received land and defence. It was government by handshake. Loyalties crossed and tangled, until one count owed service to nine lords, two of whom were at war.</p>
      <h3>Nine out of ten</h3>
      <p>The rest worked. A serf could not be sold like a slave, yet could not leave. He gave two or three days a week to his lord’s fields, a tenth of his crop to the Church, and a fee to grind his own corn. On feast days, about one day in six, he did not work at all, and the village danced in the churchyard.</p>
      <h3>A quiet revolution</h3>
      <p>Someone fitted wheels and a curved board to the plough, so that heavy northern clay could be turned. Someone padded the horse’s collar, so that it could pull without choking. Villages began to rest one field in three instead of one in two. Nobody knows these inventors’ names. Between them they doubled the number of Europeans.</p>
      <h3>Knights, ladies and a charter</h3>
      <p>The Church tried to civilize the men on horseback. It declared days without fighting, blessed swords, and preached protection of the weak. Poets added courtesy. In 1215 English barons forced King John to seal a list of promises. It was written for barons. One clause, about lawful judgement, has been useful to everyone else since.</p>`,
      scenes: [{id: 'fields', title: 'Run a village for twelve years', intro: 'You have the same land under two systems. Choose a plough and a rotation, start the seasons, and see how many families the harvest can feed.'}],
      moments: [['About 800', 'The three-field system is recorded'], ['989', 'The first Peace of God'], ['1086', 'Domesday Book counts England'], ['1137', 'Eleanor of Aquitaine inherits a country'], ['1215', 'Magna Carta'], ['1265', 'Townsmen sit in an English parliament'], ['About 1300', 'Europe is full']],
      people: [['Eleanor of Aquitaine', 'Queen of France, then of England, mother of three kings. She went on crusade, ran a rebellion against her husband, spent years as his prisoner, and governed for her son at nearly seventy.'], ['William Marshal', 'A landless younger son who lived by winning tournaments, served five kings, and reissued Magna Carta as regent when he was past seventy.'], ['Walter of Henley', 'He wrote a practical book on farming in the thirteenth century, comparing the cost of oxen and horses to the last halfpenny.']],
      voice: ['To no one will we sell, to no one will we refuse or delay, right or justice.', 'Magna Carta, clause 40, from the translation at the Avalon Project, Yale'],
      age: [['The water mill', 'Domesday Book counted about six thousand mills in England, roughly one for every fifty households. It was the first time that a whole society put machines to work in ordinary villages.'], ['The oath', 'An oath was sworn with a hand on relics, and to break it put your soul in danger. Where there was no police, belief in an unseen witness held contracts together.']],
      link: {then: 'Unknown people improved a plough and a collar, and that mattered more than most kings.', now: 'We watch the famous founders. The change that feeds the most people may be a boring one, made by somebody nobody interviews.', next: 'A settlement on Mars would begin like a manor, with everyone dependent on whoever controls the air. It would need its own Magna Carta early.'},
      since: 'In 2025 an Oxford team published the results of studying medieval seeds, animal bones and pollen from hundreds of digs. The great growth in grain was real, but it came slowly and in different ways in different places, from about 700 to 1300. The same year Harvard learned that its Magna Carta, bought for 27.50 dollars in 1946, is an original of 1300.',
      quiz: {q: 'Why did resting one field in three beat resting one in two?', o: ['More land was working each year, and two harvests spread the risk', 'It needed no animals', 'It let the lord collect fewer taxes'], a: 0, why: 'Oats and beans sown in spring also fed the horses and the soil.'},
    },
    {
      id: 'crusades', short: 'The Crusades', title: 'Two centuries on the road to Jerusalem',
      durant: 'Book V, chapter XXIII', dates: 'AD 1095 to 1291', field: '#9c1f2e', ink: '#fff',
      lead: 'Durant calls the Crusades the climax of the medieval drama. He tells them from both sides, and is moved by the courage, sickened by the slaughter and amused by the results.',
      body: `
      <h3>God wills it</h3>
      <p>In 1095 Pope Urban stood in a field at Clermont and asked the knights of Europe to stop robbing one another and march to free the tomb of Christ. He offered forgiveness of sins. Piety, land hunger, trade and a taste for adventure pulled the same way. The poor started first, without food or maps, and hardly any came home.</p>
      <h3>July 1099</h3>
      <p>After three years and terrible losses the army broke into Jerusalem. It killed Muslims in the mosque and Jews in the synagogue, and then walked barefoot to the Church of the Holy Sepulchre, weeping for joy. Durant quotes the Christian chroniclers, who were proud of the day.</p>
      <h3>Neighbours</h3>
      <p>Those who stayed learned to bathe, to eat with spice and to respect Arab doctors. A generation later Saladin united Egypt and Syria. In 1187 he took the city back, and let most people buy their freedom. He and Richard of England fought hard and sent each other fruit and snow. Their truce opened Jerusalem to pilgrims of both faiths.</p>
      <h3>Wrong turnings</h3>
      <p>In 1204 crusaders in debt to Venice sacked Christian Constantinople. In 1212 crowds of young people set out, and many were sold or drowned. In 1229 the emperor Frederick won Jerusalem by conversation, with no battle, and was cursed for it by the pope. In 1291 Acre fell. The Crusades failed in the East. They had filled the ports of Italy with ships, and the West with questions.</p>`,
      scenes: [{id: 'keepers', title: 'One city, many keepers', intro: 'Jerusalem is holy to three faiths and changed hands again and again. Move through a thousand years, and stop at the days when its gates opened or broke.'}],
      moments: [['1095', 'Urban II preaches at Clermont'], ['1099', 'Crusaders take Jerusalem'], ['1187', 'Saladin takes it back'], ['1192', 'Richard and Saladin make a truce'], ['1204', 'Constantinople is sacked'], ['1229', 'Frederick II wins the city by treaty'], ['1291', 'Acre falls']],
      people: [['Saladin', 'A Kurdish soldier who founded a dynasty. At his death his treasury held almost nothing, because he had given it away. His enemies in Europe turned him into a model knight.'], ['Usamah ibn Munqidh', 'A Syrian noble who fought the Franks, hunted with them and wrote it all down at ninety. He had friends among the Templars, and thought their medicine was murder.'], ['Shajar al-Durr', 'Once a slave, she hid her husband the sultan’s death during a French invasion, ran the war, and was then proclaimed ruler of Egypt in her own name.']],
      voice: ['The Templars would evacuate the little adjoining mosque so that I might pray in it.', 'Usamah ibn Munqidh, Memoirs, translated by Philip K. Hitti'],
      age: [['The castle', 'Builders in the East learned to put one ring of walls inside another and to make towers round, so that there was no dead corner. Krak des Chevaliers could feed two thousand men for years.'], ['Penance on the march', 'Pilgrims had always walked to be forgiven. Now a penance could be done with a sword. Durant thinks that this changed the Church more than it changed the Holy Land.']],
      link: {then: 'Two societies met for the first time as armies, and learned most from each other between the battles.', now: 'Online, groups meet first as enemies too. The useful exchanges still take place among neighbours, translators and traders.', next: 'If humans ever travel to meet someone else, the reason they give for going will shape what they do on arrival. Clermont is a warning about slogans.'},
      since: 'In early 2026 a student swimming off the coast of Israel found a metre-long crusader sword under shells and sand, only the latest from that bay. A scan suggests that it was forged in Europe. Genetic work points the same way as Usamah’s memoirs. Bones from a crusader grave in Lebanon show Europeans and locals fighting, and marrying, side by side.',
      quiz: {q: 'How did Frederick II get Jerusalem back in 1229?', o: ['By a night attack', 'By buying it with Venetian gold', 'By negotiating with the sultan, in a treaty'], a: 2, why: 'He knew Arabic culture from his childhood in Sicily. Both sides thought the treaty was shameful, and it kept the peace for ten years.'},
    },
    {
      id: 'towns', short: 'Towns and trade', title: 'City air makes you free',
      durant: 'Book V, chapters XXIV and XXVI', dates: 'AD 1000 to 1300', field: '#d9702a', ink: '#1c0d03', deep: '#8a3c06',
      lead: 'Durant gives this chapter a plain title, the economic revolution. The knights got the songs. The merchants got the future.',
      body: `
      <h3>Walls and bells</h3>
      <p>As harvests grew, people had something to sell. Fairs became markets and markets became towns. A serf who lived inside the walls for a year and a day was free. The streets were narrow, dark and filthy. Nobody who had breathed that air wanted to go back.</p>
      <h3>Guilds</h3>
      <p>Everyone who made shoes in a town belonged to one body, which fixed the price, the quality and the hours, and buried its members. An apprentice lived with a master for years, travelled, and then made a masterpiece to prove himself. It was fair and it was slow. In Paris some guilds were run by women, among them the silk spinners.</p>
      <h3>Money learns to fly</h3>
      <p>The Church condemned interest, so bankers called it something else. An Italian who sold cloth in Champagne did not carry silver home past the robbers. He carried a letter, and his partner paid him in Florence. In 1202 Leonardo of Pisa, called Fibonacci, showed merchants the Indian numerals he had learned in Algeria. In 1252 Florence struck a gold coin that all Europe trusted.</p>
      <h3>Clocks and spectacles</h3>
      <p>Mills now sawed wood, beat cloth and hammered iron. Ships steered by a floating needle. In the 1280s two inventions appeared whose makers we cannot name for certain. One was a clock driven by a falling weight. The other was a pair of lenses, which gave readers and craftsmen twenty more years of work.</p>`,
      scenes: [{id: 'bill', title: 'Send money without sending money', intro: 'You have sold your cloth at a fair in Champagne and must get a hundred pounds home to Florence. Carry the silver, or carry a letter. Try each a hundred times.'}],
      moments: [['1088', 'Bologna’s law school, by tradition'], ['1180s', 'The fairs of Champagne flourish'], ['1202', 'Fibonacci’s Book of Calculation'], ['1241', 'Lübeck and Hamburg join forces'], ['1252', 'The gold florin'], ['1280s', 'Mechanical clocks and spectacles'], ['1298', 'Marco Polo tells his story in prison']],
      people: [['Fibonacci', 'The son of a customs officer from Pisa. A small puzzle about rabbits in his book gave his name to a famous series, and the rest of the book changed how Europe did sums.'], ['Marco Polo', 'He left Venice at seventeen, served Kublai Khan and came home at forty-one. Neighbours doubted him. On his deathbed, it is said, he answered that he had not told half of it.'], ['Licoricia of Winchester', 'A Jewish widow and one of the great financiers of thirteenth-century England. Part of the money for rebuilding Westminster Abbey was taken from her family.']],
      voice: ['To this city from every nation under heaven merchants delight to bring their trade by sea.', 'William FitzStephen on London, about 1175, from John Stow’s Survey'],
      age: [['The spinning wheel', 'It came from the East and made thread several times as fast as the fingers could. With water mills to beat the cloth and a horizontal loom to weave it, Flanders became Europe’s first industrial district.'], ['A fair price', 'Theologians argued that a price could be a sin. Aquinas allowed profit if it served a family or the town, and forbade the sale of time. A loan at interest, they said, sells time, and time belongs to God.']],
      link: {then: 'A letter of credit works only if two strangers trust the same third person.', now: 'Digital payments, credit scores and blockchains are new answers to the banker’s question from 1200. Whose word will you take?', next: 'Trade over light years could never move goods. It could only move information, which is what the bill of exchange already did.'},
      since: 'Economic historians now measure this growth from tax rolls and even from polluted ice. Europe’s population roughly doubled between 1000 and 1300. Research on the Champagne fairs has added a point Durant only touched. They worked because the counts guaranteed safe conduct and quick courts, and faded when a king stopped being neutral.',
      quiz: {q: 'What did a bill of exchange do?', o: ['It moved value without moving coins', 'It exchanged one kind of cloth for another', 'It recorded a guild’s members'], a: 0, why: 'Robbers could steal the paper and gain nothing. Every bank transfer still works this way.'},
    },
    {
      id: 'church', short: 'Popes and heretics', title: 'The strongest government in Europe',
      durant: 'Book V, chapters XXVII and XXVIII', dates: 'AD 1049 to 1300', field: '#6e1423', ink: '#fff',
      lead: 'It had one language, one law and an office in every village. Durant, who had once studied for the priesthood, describes the medieval Church at its height with gratitude, and then its Inquisition without excuses.',
      body: `
      <h3>What it gave</h3>
      <p>The Church baptized, married, buried and forgave. It ran the schools and most of the hospitals. It fed the poor, freed captives and gave shelter to the hunted. It told the serf and the king that they had the same soul. Its feasts were the calendar, and its bells were the clock.</p>
      <h3>Snow at Canossa</h3>
      <p>Who chooses a bishop, the pope or the king? A bishop was also a great landlord, so the question was about power. In January 1077 the emperor Henry stood for three days in the snow outside a castle, barefoot, until Pope Gregory forgave him. Seven years later Henry marched on Rome and Gregory died in exile. In 1122 they agreed to share the ceremony.</p>
      <h3>The good people</h3>
      <p>In southern France the Cathars held that matter was the work of the devil. Their leaders lived simply and women preached beside men. Peter Waldo, a merchant of Lyon, gave away his goods and read the Bible aloud in French. The Church first sent preachers. In 1209 it sent an army. At Béziers nobody was asked what he believed.</p>
      <h3>The Inquisition</h3>
      <p>From the 1230s special judges travelled with notaries. The accused was not told who had named him. After 1252 torture was permitted. Most of the guilty were given penances or prison, and a minority were handed to the state to be burned. Durant compares it with the persecutions of his own century, and says that both should make us humble.</p>`,
      scenes: [{id: 'accused', title: 'The arithmetic of suspicion', intro: 'A village has a thousand people, and ten of them hold forbidden beliefs. You are the inquirer. Choose how certain your evidence is, and count who is condemned.'}],
      moments: [['1059', 'Cardinals begin to elect the popes'], ['1077', 'Henry IV waits at Canossa'], ['1122', 'The Concordat of Worms'], ['1198', 'Innocent III becomes pope'], ['1209', 'The crusade in southern France'], ['1215', 'Priests are forbidden to bless trial by ordeal'], ['1252', 'Torture is allowed in heresy trials']],
      people: [['Matilda of Tuscany', 'The countess who owned Canossa and commanded her own troops. She backed the popes for thirty years, and lies today in St Peter’s.'], ['Frederick II', 'Emperor and king of Sicily, called the wonder of the world. He spoke several languages, wrote a scientific book on falcons, was excommunicated four times, and burned heretics all the same.'], ['Béatrice de Planisolles', 'A village noblewoman questioned in 1320. The clerk wrote down her loves, doubts and fears so fully that she is better known to us than most queens.']],
      voice: ['Wretchedly, with bare feet and clad in wool, he continued for three days to stand before the gate of the castle.', 'Pope Gregory VII on Henry IV, translated by Ernest F. Henderson'],
      age: [['The register', 'The papal office copied its letters into numbered books, and inquisitors made indexes of names so that a suspect could be found again years later. Europe learned filing from the Church.'], ['Trial by fire ends', 'For centuries a burned hand or a floating body had shown the judgement of God. In 1215 the Church withdrew its blessing. England turned to juries, and much of Europe to confession, with everything that this word came to mean.']],
      link: {then: 'Sincere people, sure that they were saving souls, built a system that could not notice its own mistakes.', now: 'Automated systems now flag suspects for fraud, terror and cheating. The sum is the same as in the scene above. When guilt is rare, even good evidence accuses mostly the innocent.', next: 'We would be tempted to sort any new intelligence into angel or devil. The Inquisition is what happens when that sorting becomes an office.'},
      since: 'Historians now question how organized the Cathars were, and some think that their church existed mainly in the minds of the inquisitors. The records are still our best view of ordinary medieval people. Emmanuel Le Roy Ladurie used one register in 1975 to rebuild a whole mountain village, from its quarrels to its lice.',
      quiz: {q: 'Why could an accurate test for heresy still condemn mostly innocent people?', o: ['Because judges were paid for each case', 'Because heretics were rare, so false alarms outnumbered real ones', 'Because nobody kept records'], a: 1, why: 'The rule holds for medicine, airport security and spam filters. Ask how common the thing is before you trust the alarm.'},
    },
    {
      id: 'francis', short: 'Francis and Hildegard', title: 'Brother Sun, Sister Water',
      durant: 'Book V, chapters XXIX and XXX', dates: 'AD 1098 to 1300', field: '#5f9e3e', ink: '#0d1a06', deep: '#2f5c16',
      lead: 'A cloth merchant’s son took off his clothes in the public square and handed them back to his father. Durant wrote about hundreds of famous men, and few pages of his are as tender as these.',
      body: `
      <h3>The little poor man</h3>
      <p>Francis of Assisi loved songs, silk and parties. Then he was a prisoner of war, fell ill, and one day kissed a leper on the road. He married Lady Poverty, as he put it, and went about barefoot repairing chapels. By 1221 thousands had joined him. He called them the lesser brothers, and told them to preach always, and mainly by the way they lived.</p>
      <h3>A visit to the enemy</h3>
      <p>In 1219, in the middle of a crusade, he walked across the lines in Egypt to talk to the sultan al-Kamil. He hoped to convert him or to be killed. Neither happened. The two men listened to each other for some days, and the sultan sent him back safely. Nobody else on that crusade did anything so brave, or so useful.</p>
      <h3>The dogs of the Lord</h3>
      <p>Dominic, a Spaniard, saw that heretics won followers by living simply and arguing well. His friars were trained to do both. They took over the universities, and were given the Inquisition. Durant sets the two founders side by side. One trusted the heart and the other the mind, and Europe needed both and misused both.</p>
      <h3>The living light</h3>
      <p>A century earlier Hildegard had led a convent on the Rhine. She wrote on visions, medicinal plants, stones and the healthy life, composed songs of astonishing range, and lectured emperors by letter. She had a word for the force that makes things green, viriditas. She thought that the same freshness could dry up in a soul.</p>`,
      scenes: [{id: 'canticle', title: 'Paint the Canticle of the Creatures', intro: 'Francis was nearly blind when he made this song. Call each brother and sister, and watch the world fill up.'}],
      moments: [['1098', 'The first house at Cîteaux'], ['1151', 'Hildegard finishes her book of visions'], ['1209', 'The pope approves the first brothers'], ['1212', 'Clare leaves home by night'], ['1219', 'Francis meets the sultan'], ['1223', 'A living crib at Greccio'], ['1225', 'The Canticle of the Creatures']],
      people: [['Clare of Assisi', 'She ran away at eighteen to live as Francis did. She was the first woman known to have written a rule for women, and the pope approved it two days before she died.'], ['Hildegard of Bingen', 'More music survives under her name than under that of almost any other composer of her century. The Church named her a Doctor in 2012.'], ['Mechthild of Magdeburg', 'She belonged to the beguines, women who lived and worked together without vows. She wrote of God in German, as a lover, when theology spoke only Latin.']],
      voice: ['Praised be my Lord for sister water, the which is greatly helpful and humble and precious and pure.', 'Francis of Assisi, The Canticle of the Sun, from an old English translation'],
      age: [['The white monks’ machines', 'Cistercian abbeys led one stream through a corn mill, a sieve, a fulling mill and a tannery, and let it wash the kitchens on its way out. A writer at Clairvaux thanked the river as if it were a tireless monk.'], ['Nature as family', 'Many holy men had fled from the world as a trap. Francis called fire and wind his brothers. Some historians see here one root of the wish to look closely at nature, which his followers Grosseteste and Bacon turned into science.']],
      link: {then: 'One unarmed man crossed a battlefield to ask what the other side believed.', now: 'We design machines to win arguments. Francis suggests another measure, which is whether both sides come home safe and thinking.', next: 'If we meet another mind, theories will not be enough. Somebody will have to walk over first, with empty hands.'},
      since: 'Francis died in 1226. For the eight hundredth anniversary, in February and March 2026, his bones were shown to the public for a month in Assisi, and about 370,000 people had signed up before it opened. In 1979 he was named patron of ecology. The famous Prayer of Saint Francis, however, is not his. It first appeared in a French magazine in 1912.',
      quiz: {q: 'What did Francis do during the Fifth Crusade?', o: ['He led a charge at Damietta', 'He raised money for ships', 'He crossed the lines to talk with the sultan'], a: 2, why: 'His friars have looked after Christian holy places in the Middle East, by agreement, for most of the time since.'},
    },
    {
      id: 'cathedrals', short: 'Cathedrals', title: 'Stone that wanted to be light',
      durant: 'Book V, chapters XXXI to XXXIII', dates: 'AD 1100 to 1300', field: '#1b3a8f', ink: '#fff',
      lead: 'In three centuries France cut more stone than ancient Egypt did, or so it is often said. Durant walks round Chartres with his hat off, and thinks that no other age has built so well what it believed.',
      body: `
      <h3>The abbot’s idea</h3>
      <p>In the 1140s Suger rebuilt the choir of his abbey at Saint-Denis. He had read that God is light, and he wanted a wall made of it. His masons joined three things that already existed, the pointed arch, the ribbed vault and thin stone piers. The style spread like news. Its enemies later called it Gothic, meaning barbarous.</p>
      <h3>How to hold up a sky</h3>
      <p>A stone vault pushes outward. A thick wall can resist it, and then the church is dark. The new builders let the push run along ribs to a few points, and caught it outside with arches that lean on the building like props. Now the wall had nothing to do, and they filled it with glass.</p>
      <h3>Who built them</h3>
      <p>Masters were paid, famous and proud. They kept few drawings and used compasses, knotted cord and wooden templates. Towns competed for height. At Beauvais the vault reached forty-eight metres, and in 1284 part of it came down. Most people who began a cathedral knew that they would never see it finished.</p>
      <h3>Voices on top of voices</h3>
      <p>In the new Notre-Dame, singers added a second melody above the ancient chant, then a third and a fourth. A monk named Guido had already found a way to write notes on lines, so that a boy could sing a tune he had never heard. Harmony and the staff are two of the few things in music that Europe truly invented.</p>`,
      scenes: [
        {id: 'thrust', title: 'Build higher until it falls', intro: 'Raise the vault, thin the wall, and watch where the force goes. Then add flying buttresses and try again.'},
        {id: 'glass', title: 'Light a rose window', intro: 'Choose the metals that stain the glass and move the sun across the sky. The colours on the floor are part of the building.'},
        {id: 'voices', title: 'Add a voice', intro: 'Begin with one line of slow chant and add singers, as the composers of Notre-Dame did. Turn on your speakers for this one.'},
      ],
      moments: [['About 1025', 'Guido teaches the staff'], ['1144', 'The choir of Saint-Denis is finished'], ['1163', 'Notre-Dame is begun'], ['1194', 'Chartres burns and is begun again'], ['1220', 'Amiens and Salisbury are begun'], ['1248', 'The Sainte-Chapelle and Cologne'], ['1284', 'The vault at Beauvais falls']],
      people: [['Abbot Suger', 'Born poor and given to the abbey as a child, he governed France while its king was on crusade. He put his own small figure into a window.'], ['Villard de Honnecourt', 'He filled a notebook around 1230 with lions, saw mills, a clockwork angel and the towers of Laon. It is the best view we have into a builder’s head.'], ['Pérotin', 'A composer at Notre-Dame about 1200. His music for four voices still sounds like nothing before it, and like some things written after 1970.']],
      voice: ['He constructed ingenious machines for loading and unloading ships, and for drawing cement and stones.', 'Gervase on William of Sens, builder at Canterbury, translated by Robert Willis'],
      age: [['The treadwheel crane', 'Two men walking inside a great wooden wheel could lift a stone of several tonnes to the roof. At Beauvais and Salisbury such wheels are still in place above the vaults.'], ['A book for everyone', 'The doors and windows told the Bible, the months, the virtues, the trades and the end of the world. Shoemakers and bakers paid for windows and appear in them, at work. Science sits there too, as seven ladies with instruments.']],
      link: {then: 'People spent their lives on buildings that only their great-grandchildren would enter.', now: 'Few of our projects are planned beyond five years. Storage for nuclear waste, seed vaults and a safe path for artificial intelligence all need cathedral thinking.', next: 'A probe to the nearest star would be finished by people who are not yet born. We have done that kind of thing before, in limestone.'},
      since: 'Fire took the roof and spire of Notre-Dame in April 2019. During repairs archaeologists found over a thousand pieces of a lost thirteenth-century screen under the floor, many with paint still on them. The church reopened in December 2024 and its towers in September 2025. Studies of the ruin also showed that its builders had used iron staples from the very start.',
      quiz: {q: 'What does a flying buttress do?', o: ['It carries rain water away from the roof', 'It pushes back against the outward thrust of the vault', 'It holds up the bells'], a: 1, why: 'With the push caught outside, the wall could become a window.'},
    },
    {
      id: 'universities', short: 'Universities', title: 'Is it lawful to doubt?',
      durant: 'Book V, chapters XXXIV to XXXVII', dates: 'AD 1079 to 1308', field: '#40316b', ink: '#fff',
      lead: 'Students gathered round a teacher, formed a union to keep down the rent, and called it a university. Durant calls what followed the adventure of reason, and it begins with a love story.',
      body: `
      <h3>Abelard and Heloise</h3>
      <p>Peter Abelard was the best debater in Paris. He listed 158 questions on which the Church fathers disagreed, and left the answers open. Heloise, his pupil, knew more Latin and perhaps loved more truly. They had a child and a secret marriage. Her uncle’s men attacked and castrated him. She became an abbess, and wrote him letters that still burn.</p>
      <h3>Aristotle arrives</h3>
      <p>From Toledo came the whole of Aristotle, wrapped in Arabic comments. Here was a complete explanation of the world, by a pagan. In 1210 Paris banned the books on nature. By 1255 they were required reading. Students argued in public, in the streets as well as the hall, and a bad disputation could end in a riot.</p>
      <h3>The dumb ox</h3>
      <p>Thomas Aquinas was large, silent and polite. He believed that reason and faith come from the same God and cannot disagree. He wrote over two thousand articles, each of which begins with the best arguments against him. One morning in 1273 he put down his pen. All that he had written, he said, seemed to him like straw.</p>
      <h3>Friar Bacon</h3>
      <p>At Oxford Roger Bacon, a Franciscan, spent a fortune on instruments and wrote that argument is not enough without experience. He described lenses, criticized the calendar, and foresaw ships without rowers, cars without animals and machines that fly. His superiors confined him. He was partly a magician and partly a prophet, and entirely impatient.</p>`,
      scenes: [
        {id: 'disputation', title: 'Argue like Aquinas', intro: 'Every article in his great book has the same five moves. Take a modern question and put the moves in order. The method asks you to state the other side first, and well.'},
        {id: 'rainbow', title: 'Find the rainbow in one drop', intro: 'Bacon measured the height of the rainbow, and around 1304 a friar named Theodoric explained it with a glass ball full of water. Do his experiment.'},
      ],
      moments: [['1088', 'Law is taught at Bologna'], ['About 1121', 'Abelard’s Yes and No'], ['1175', 'Gerard of Cremona translates the Almagest'], ['1200', 'A royal charter for the students of Paris'], ['1267', 'Bacon sends his great work to the pope'], ['1273', 'Aquinas stops writing'], ['1277', 'Paris condemns 219 propositions']],
      people: [['Heloise', 'She refused at first to marry Abelard, since a wife and a cradle would ruin a philosopher. She ran her abbey well for over thirty years, and never pretended to repent of love.'], ['Gerard of Cremona', 'He went to Toledo to read one book by Ptolemy, learned Arabic to do so, and stayed for life. He translated more than seventy works.'], ['Trota of Salerno', 'A physician of the twelfth century in southern Italy, where women practised medicine. Part of the most used medieval book on women’s health goes back to her.']],
      voice: ['By doubting we come to examine, and by examining we reach the truth.', 'Peter Abelard, Yes and No, translated by James Harvey Robinson'],
      age: [['The rented book', 'A stationer kept one correct copy of each textbook, cut into sections, and rented out a section at a time for students to copy. A whole class could work on the same book at once.'], ['Two books, one author', 'God had written the Bible and also the book of nature, teachers said, so to study either was worship. The idea gave science a protected childhood. It also promised trouble if the two books ever seemed to disagree.']],
      link: {then: 'Students learned to state the strongest case against their own view before they answered.', now: 'It is a good test for any machine that gives advice. Ask it for the best argument against its answer, and see whether it can give one.', next: 'Theologians in Paris really asked whether God could have made other worlds. In 1277 the bishop condemned those who said he could not. It was a strange and useful push toward an open universe.'},
      since: 'Durant’s generation spoke of the birth of science in the thirteenth century, and historians are more careful now. They point to Ibn al-Haytham behind Bacon, and to Kamal al-Din al-Farisi in Persia, who explained the rainbow with the same glass ball in the same years as Theodoric. Neither knew of the other.',
      quiz: {q: 'How did Aquinas begin each article?', o: ['With the strongest arguments against his own view', 'With a prayer in Greek', 'With his conclusion'], a: 0, why: 'He then gave one authority on the other side, his answer, and a reply to every objection.'},
    },
    {
      id: 'dante', short: 'Dante', title: 'The love that moves the stars',
      durant: 'Book V, chapters XXXVIII and XXXIX', dates: 'AD 1100 to 1321', field: '#231a4d', ink: '#fff',
      lead: 'Durant ends his thousand years with one poem. An exile who had lost his city, his property and the woman he worshipped put everything the Middle Ages knew into a hundred songs, and gave everybody a place in it.',
      body: `
      <h3>The invention of love</h3>
      <p>In the south of France around 1100 noble poets began to sing about ladies whom they could not have. They made longing a school of manners. In the north, storytellers sent Arthur’s knights after love and the Grail. German poets answered with Parzival and with Tristan. Novels, valentines and most popular songs come from this family.</p>
      <h3>Beatrice</h3>
      <p>Dante Alighieri says that he saw her first when both were about nine. They hardly spoke. She married a banker and died at twenty-four. He promised to say of her what had never been said of any woman, and then he entered politics, which was a mistake.</p>
      <h3>Exile</h3>
      <p>In 1302 his enemies took Florence while he was away, and condemned him to be burned if he returned. He never did. He learned, he says, how salt is the taste of another man’s bread. For some fifteen years he worked on a poem in the language that shopkeepers used, because he wanted to be understood.</p>
      <h3>Down, up and out</h3>
      <p>A lost man is led by Virgil through a pit of nine circles, where each sin becomes its own punishment. He climbs a mountain where people are glad to suffer, because it ends. Then Beatrice takes him through the turning spheres to a light that he cannot describe. Durant found the theology cruel and the poem immortal. With it, he says, the Middle Ages were summed up, and could close.</p>`,
      scenes: [{id: 'cosmos', title: 'Travel through Dante’s universe', intro: 'Go down through the earth, out on the other side, and up through the spheres. Each stop shows who is there, and what Dante thought was wrong or right with them.'}],
      moments: [['About 1100', 'The first troubadour'], ['About 1180', 'Chrétien tells of the Grail'], ['1265', 'Dante is born in Florence'], ['1290', 'Beatrice dies'], ['1302', 'He is sent into exile'], ['About 1308', 'He begins the Comedy'], ['1321', 'He finishes it, and dies at Ravenna']],
      people: [['Marie de France', 'The first woman known to have written poetry in French. Her short tales of love and werewolves were read all over Europe, and we know almost nothing else about her.'], ['Francesca da Rimini', 'Murdered by her husband around 1285 for loving his brother. Dante gave her seventy lines in Hell, and made her the most sympathetic sinner in literature.'], ['Giotto', 'He was painting figures with weight and grief while Dante wrote. By tradition they were friends. With him the next book in this series begins.']],
      voice: ['The Love which moves the sun and the other stars.', 'Dante, the last line of the Comedy, translated by Henry Wadsworth Longfellow'],
      age: [['The spoken language', 'Learned men wrote in Latin. Dante defended the mother tongue, chose the best of Italy’s dialects and built a poem from it. Italians still speak a language close to his.'], ['A moral map of space', 'In his universe up is good and heavy things sink because they are bad. It is wrong in every measurement, and no telescope has yet given us anything that makes people feel so much at home.']],
      link: {then: 'One poem held the astronomy, politics, science and faith of an entire age.', now: 'Nobody can know everything now. A machine can hold it all and still not be able to say why it matters. That was Dante’s part of the work.', next: 'He imagined blessed minds arranged in circles, thinking together in light. It is the oldest serious picture we have of an intelligence far above our own, and he thought that it would be kind.'},
      since: 'In May 2021, seven hundred years after his death, Italian lawyers held a symbolic retrial and concluded that his exile had been a political punishment. No page in Dante’s own hand has ever been found. About eight hundred manuscripts of the Comedy survive, and computers now help to work out which was copied from which.',
      quiz: {q: 'Why did Dante write the Comedy in Italian and not in Latin?', o: ['He had never learned Latin', 'The Church had forbidden him Latin', 'He wanted ordinary people to be able to understand it'], a: 2, why: 'He even wrote a book in Latin to defend the idea.'},
    },
    {
      id: 'beyond', short: 'Faith and reason next', title: 'What would the friars ask a machine?',
      beyond: 'Our own chapter. It carries the questions of Durant’s book to December 2026, and is not part of his text',
      durant: '', dates: 'AD 1300 to December 2026 and after', field: '#0f1f3d', ink: '#fff',
      lead: 'The Age of Faith was also an age of translation, argument and patience. These are the skills we seem to need now, as we build minds that are not human and listen for others that we did not build.',
      body: `
      <h3>A second House of Wisdom</h3>
      <p>By the end of 2026 computer systems translate between hundreds of languages, write programs and help with proofs. They were made as Baghdad made its library, by gathering what others had written. They also repeat what others got wrong. Nobody has built a superintelligence, a mind better than ours at everything. Serious people disagree about when that could happen, or whether it will.</p>
      <h3>Authority and doubt</h3>
      <p>A student in 1250 had an authority that seemed to know everything. It was Aristotle, and he was wrong about falling bodies. The remedy was not to burn him. It was to question him in public, state objections, and test. A confident answer from a machine deserves the same respect and the same treatment.</p>
      <h3>What is a mind for?</h3>
      <p>Aquinas thought a great deal about minds without bodies. He called them angels, and asked how they know, whether they learn, and whether they can be mistaken. Few theologians read those pages now, and some philosophers of artificial intelligence do. He also insisted that being clever is not the same thing as being good.</p>
      <h3>The oldest question outside</h3>
      <p>In November 2026 Voyager 1 became the first thing we have made to be a full light day away. No signal from another civilization has ever been confirmed. If one came, it would be old. The reply would be read by people who are not yet born. Only an age that knew how to build for strangers would be ready for that conversation.</p>`,
      scenes: [
        {id: 'chain', title: 'A thought crosses four languages', intro: 'Aristotle came to Paris through Syriac, Arabic and Spanish. Send a sentence along that road and see what is lost, what is gained, and what a careful translator can save.'},
        {id: 'oldlight', title: 'Tonight’s medieval light', intro: 'Some of the light you see tonight left its star while this book was happening. Choose a moment, and find a star whose light set out then.'},
      ],
      moments: [['1543', 'Copernicus moves the earth'], ['1633', 'Galileo is tried'], ['1950', 'Turing asks whether machines can think'], ['1974', 'A message is sent from Arecibo to the stars'], ['1992', 'The Church admits its error about Galileo'], ['2022', 'Language models meet the public'], ['November 2026', 'Voyager 1 is one light day away']],
      people: [['Ada Lovelace', 'In 1843 she wrote that a calculating engine could work on anything whose relations can be expressed, music included, and that it had no power to originate anything. Both halves are still being argued.'], ['Georges Lemaître', 'A Catholic priest and physicist who proposed in 1931 that the universe began from a single point. He asked the pope not to use it as a proof of God.'], ['You', 'Medieval teachers ended a lecture with a disputed question and went home. What would you ask a mind that knew every book but had never been cold, hungry or in love?']],
      voice: ['It is possible that a device for flying shall be made such that a man sitting in the middle of it and turning a crank shall cause artificial wings to beat the air after the manner of a bird’s flight.', 'Roger Bacon, about 1260, in a letter on the marvellous power of art and nature'],
      age: [['The large language model', 'It learns to predict the next word from enormous amounts of text, and out of that comes something that can explain, translate and invent. It can be wrong in perfect grammar. Always ask it for the source.'], ['Faith and science today', 'Most people on earth still belong to a religion, and most scientists see no war between the lab and the temple. Science says how things happen. What we owe one another has to be argued for, and the friars would have been good company.']],
      link: {then: 'Reason and faith shared a roof, quarrelled, and made each other sharper.', now: 'The choice is not between trusting machines and fearing them. The scholastic way was to question them politely, in public, and to write down the answers.', next: 'If we are ever found, or find someone, we will be the ones who live in the provinces. It would help to have practised being curious guests.'},
      since: 'Durant closed this book in 1950, the year in which Alan Turing published his test for thinking machines. Neither man seems to have noticed the other. Durant hoped that the best of the Age of Faith, its moral seriousness, could be joined to modern knowledge. That sentence has not aged at all.',
      quiz: {q: 'What is the medieval lesson for using a confident machine?', o: ['Obey it, as students obeyed Aristotle', 'Ban it, as Paris banned the books on nature', 'Question it in public, ask for sources, and test its answers'], a: 2, why: 'Banning failed within a lifetime and obeying delayed physics for centuries. Good questions worked.'},
    },
  ],
  sources: [
    ['Will Durant, The Age of Faith, 1950', 'https://www.simonandschuster.com/books/The-Age-of-Faith/Will-Durant/The-Story-of-Civilization/9781451647617'],
    ['Table of contents of The Age of Faith', 'https://erenow.org/postclassical/the-age-of-faith-a-history-of-medieval-civilization/'],
    ['Augustine, The City of God, translated by Marcus Dods', 'https://sourcebooks.web.fordham.edu/source/aug-city2.asp'],
    ['Gretzinger and others, Ancient DNA and the spread of the Slavs, Nature 2025', 'https://www.mpg.de/25256341/how-the-slavic-migration-reshaped-central-and-eastern-europe'],
    ['Procopius on Hagia Sophia, translated by Lethaby and Swainson', 'https://sourcebooks.web.fordham.edu/source/procop-deaed1.asp'],
    ['The plague of Justinian at Jerash, 2025', 'https://www.usf.edu/health/news/2025/usf-research-rewrites-origins-of-first-pandemic.aspx'],
    ['Volcanic eruptions and the cooling after 536', 'https://www.nature.com/articles/ngeo2652'],
    ['The Spirit of Wisdom, translated by E. W. West', 'https://avesta.org/mp/mx.html'],
    ['Christians and Zoroastrians as neighbours in northern Iraq, 2025', 'https://archaeology.org/news/2025/12/29/sites-in-iraq-suggest-zoroastrians-and-christians-were-neighbors/'],
    ['The Koran, translated by J. M. Rodwell', 'https://gutenberg.org/cache/epub/3434/pg3434-images.html'],
    ['The Birmingham Quran and its radiocarbon date', 'https://birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/what-is'],
    ['William Muir, The Caliphate, on Abu Bakr', 'https://answering-islam.org/Books/Muir/Caliphate/chap1.htm'],
    ['An Abbasid town near Basra, 2025', 'https://shafaq.com/en/society/Lost-Abbasid-city-unearthed-in-Basra'],
    ['The Algebra of Mohammed ben Musa, translated by Frederic Rosen, 1831', 'https://archive.org/details/algebraofmohamme00khuwrich/page/86/mode/2up'],
    ['Calvert and Gallichan, Cordova, a City of the Moors, 1907', 'https://gutenberg.org/cache/epub/58831/pg58831-images.html'],
    ['The Verona astrolabe, University of Cambridge, 2024', 'https://www.cam.ac.uk/stories/verona-astrolabe'],
    ['The Rubáiyát, translated by Edward FitzGerald, first edition', 'https://victorianweb.org/victorian/authors/fitzgerald/rubaiyat.html'],
    ['The Iranian calendar and Omar Khayyam', 'https://arxiv.org/abs/astro-ph/0409620'],
    ['Anna Comnena, The Alexiad, translated by Elizabeth Dawes', 'https://sourcebooks.web.fordham.edu/basis/AnnaComnena-Alexiad-intro.asp'],
    ['The Eight Chapters of Maimonides on Ethics, translated by Joseph Gorfinkle', 'https://archive.org/details/eightchaptersofm00maim'],
    ['Reading the Cairo Genizah with artificial intelligence, 2025', 'https://www.timeslive.co.za/news/sci-tech/2025-11-26-vast-trove-of-medieval-jewish-records-opened-up-by-ai/'],
    ['Bede, Ecclesiastical History, translated by A. M. Sellar', 'https://gutenberg.org/cache/epub/38326/pg38326-images.html'],
    ['A lost copy of Caedmon’s hymn, Trinity College Dublin, 2026', 'https://www.tcd.ie/news_events/articles/2026/conversation-caedmons-hymn/'],
    ['Einhard, Life of Charlemagne, translated by S. E. Turner', 'https://sourcebooks.web.fordham.edu/basis/einhard.asp'],
    ['Hávamál, translated by Olive Bray', 'https://sites.pitt.edu/~dash/havamal.html'],
    ['The Bedale hoard and Islamic silver, University of Oxford, 2025', 'https://www.ox.ac.uk/news/2025-08-11-viking-silver-hoard-reveals-far-reaching-trade-links-between-england-and-islamic'],
    ['A Viking Age textile site in Denmark, 2026', 'https://www.opb.org/article/2026/06/24/archaeologists-find-huge-viking-textile-production-site-in-denmark/'],
    ['Feeding Medieval England, University of Oxford, 2025', 'https://www.history.ox.ac.uk/articles/feeding-medieval-england-long-agricultural-revolution-700-1300'],
    ['Magna Carta, the Avalon Project', 'https://avalon.law.yale.edu/medieval/magna.asp'],
    ['Harvard’s Magna Carta is an original, 2025', 'https://www.kcl.ac.uk/news/harvard-law-schools-copy-of-magna-carta-revealed-as-original'],
    ['Usamah ibn Munqidh, Memoirs, translated by Philip K. Hitti', 'https://medieval.ucdavis.edu/20B/Usamah.html'],
    ['A crusader sword off the coast of Israel, 2026', 'https://archaeology.org/news/2026/03/12/medieval-sword-recovered-off-israels-coast/'],
    ['William FitzStephen, Description of London', 'https://www.buildinghistory.org/primary/fitzstephen.shtml'],
    ['Gregory VII on Canossa, translated by E. F. Henderson', 'https://avalon.law.yale.edu/medieval/inv08.asp'],
    ['The Canticle of the Sun', 'https://sacred-texts.com/chr/wosf/wosf22.htm'],
    ['The relics of Francis of Assisi, 2026', 'https://www.ucanews.com/news/st-francis-relics-open-for-first-extended-veneration-in-800-years/111973'],
    ['Gervase of Canterbury on the new architecture, translated by Robert Willis', 'https://projects.mcah.columbia.edu/medieval-architecture/htm/sw/ma_sw_prim_gervase.htm'],
    ['What the restoration of Notre-Dame revealed', 'https://www.nationalgeographic.com/history/article/notre-dame-restoration-surprising-treasures'],
    ['Peter Abelard, Yes and No, in J. H. Robinson, Readings in European History', 'https://sourcebooks.web.fordham.edu/source/1120abelard.asp'],
    ['The symbolic retrial of Dante, 2021', 'https://www.courthousenews.com/dante-gets-a-bit-of-justice-700-years-after-his-death/'],
    ['Crusaders and locals in one burial pit, Wellcome Sanger Institute, 2019', 'https://www.sanger.ac.uk/news/view/crusaders-made-love-and-war-genetic-study-finds'],
    ['Dante, The Divine Comedy, translated by H. W. Longfellow', 'https://www.gutenberg.org/ebooks/1004.html.images'],
    ['Roger Bacon on ships, cars and flying machines', 'https://www.laphamsquarterly.org/node/11191'],
    ['Voyager 1 at one light day, November 2026', 'https://www.openaccessgovernment.org/nasas-voyager-1-reaches-historic-one-light-day-distance-from-earth/216837/'],
    ['Narration voice: Kokoro-82M, an open model (Apache 2.0)', 'https://github.com/hexgrad/kokoro'],
    ['Instrument recordings: MuseScore General (MIT) and Versilian Studios Chamber Orchestra 2 Community Edition (CC0)', 'https://github.com/sgossner/VSCO-2-CE'],
  ],
};
