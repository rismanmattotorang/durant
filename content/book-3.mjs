// Book 3, Caesar and Christ (1944). Chapter shape is the same as Book 1: see guide/adding-a-volume.md.
export const book = {
  title: 'Caesar and Christ', year: 1944,
  chapters: [
  {
    id: 'etruscans', short: 'The Etruscans', title: 'The people who read lightning',
    durant: 'Introduction, chapter I', dates: 'About 800 to 509 BC', field: '#b4472c', ink: '#fff',
    lead: 'Before Rome was anything, the hills to its north belonged to a rich and cheerful people who banqueted with their wives, drained marshes and read the will of the gods in thunder. Rome learned from them, conquered them, and forgot to say thank you.',
    body: `
      <h3>Teachers of Rome</h3>
      <p>Durant opens with a debt. The purple-edged toga, the triumphal parade, the bundle of rods carried before a magistrate, fights to the death at funerals, and the engineering that dried out the Forum all seem to have come to Rome from Etruria. Tradition gave Rome Etruscan kings, and the kings gave it a city wall and a drain.</p>
      <h3>A language in plain sight</h3>
      <p>Anyone can sound out an Etruscan inscription, because the letters come from Greek. Understanding it is harder. The language has no close living relative, and thousands of surviving texts are mostly short and mostly on tombs. Durant had to describe a people who left us their faces and very few of their sentences.</p>
      <h3>Women at the table</h3>
      <p>On painted walls and clay coffins, wives lie beside their husbands at dinner, talking and laughing. Greek visitors were scandalized. Durant takes the pictures as evidence of a freer life for women than Athens ever allowed.</p>
      <h3>From village to republic</h3>
      <p>He retells Romulus, the wolf and the Sabine women as legend, and then asks what they protect. Farmers and herders on a few hills above a river crossing merged into one town. In 509 BC, by Roman reckoning, its leading families drove out the last king and swore never to have another. The word king stayed poisonous for five centuries.</p>`,
    scenes: [{id: 'liver', title: 'Where did the lightning strike?', intro: 'Etruscan priests cut the sky into sixteen houses, each with its own god. The same map is engraved on a bronze sheep’s liver, used to train beginners. Pick a house, call down a bolt, and read it.'}],
    moments: [['900 BC', 'Iron Age villages in Etruria'], ['753 BC', 'Traditional founding of Rome'], ['616 BC', 'An Etruscan is king at Rome, by tradition'], ['509 BC', 'The last king is driven out'], ['396 BC', 'Rome takes the Etruscan city of Veii'], ['1877', 'A farmer’s plough turns up the bronze liver']],
    people: [['Tanaquil', 'In Livy’s story this Etruscan noblewoman read an eagle’s flight, persuaded her husband to try his luck in Rome, and made two kings.'], ['Tages', 'A child with an old man’s wisdom, said to have sprung from a ploughed furrow and dictated the rules of divination. Then he was gone.'], ['Lucius Junius Brutus', 'The legendary founder of the Republic. He played the fool to survive a tyrant, and later condemned his own sons for plotting to bring the kings back.']],
    voice: ['I wonder that a soothsayer doesn’t laugh when he sees another soothsayer.', 'Cato, as reported by Cicero, On Divination, book 2, translated by W. A. Falconer'],
    age: [['The great drain', 'The Cloaca Maxima began as an open channel that dried the marsh between Rome’s hills. The Forum exists because someone first solved a problem of plumbing.'], ['A science of signs', 'Etruscan experts kept manuals of thunder, entrails and birds. They sorted, compared and recorded with great care. The method was orderly. The link between sign and event was never tested.']],
    link: {then: 'Trained specialists found messages in noise, and generals waited for their word.', now: 'Pattern-finding software can also see meaning in noise. The cure is the one the Etruscans lacked: write down the prediction first, then count how often it fails.', next: 'A strange signal from space will tempt us the same way. Before anyone reads it as a message, someone must show that it is not simply weather.'},
    since: 'Durant took seriously the ancient claim that the Etruscans came by sea from Asia Minor. A 2021 study of DNA from 82 people points the other way: Etruscans shared the ancestry of their Italian neighbours, with no sign of a recent migration from the east. They were locals who kept an older language.',
    quiz: {q: 'Why is Etruscan still hard to understand?', o: ['Nobody can read its letters', 'The letters are clear, but the language has no close relative and most texts are short', 'The Romans destroyed every inscription'], a: 1, why: 'Reading aloud and understanding are different achievements. That matters for any message from strangers.'},
  },
  {
    id: 'republic', short: 'The Republic', title: 'A city afraid of kings',
    durant: 'Book I, chapter II', dates: '509 to 264 BC', field: '#8a1c2c', ink: '#fff',
    lead: 'Having thrown out one master, Rome designed a government in which nobody could become another. Two men shared each high office, either could stop the other, and both went home after a year.',
    body: `
      <h3>Power, cut into slices</h3>
      <p>Two consuls led the state and the army for twelve months. The Senate, a council of former magistrates, advised so firmly that its advice was usually obeyed. Assemblies of citizens passed laws and chose leaders. In an emergency one man could be named dictator, for one task and at most six months. Durant admires the design and keeps pointing to who was missing from the room.</p>
      <h3>The strike that worked</h3>
      <p>The common people, or plebeians, farmed, fought and fell into debt. Several times, says tradition, they simply walked out of the city and sat on a hill until the patricians bargained. They won their own officers, the tribunes, who could stop any act of government with one word: veto, I forbid.</p>
      <h3>Law on the wall</h3>
      <p>About 450 BC the plebeians also won a written code, the Twelve Tables. It was harsh, and a debtor could be sold. But it stood in the Forum where anyone could point to it. Roman schoolboys still chanted it four hundred years later.</p>
      <h3>How to swallow Italy</h3>
      <p>Rome lost many battles and few wars. Durant’s explanation is political. A beaten city was offered a treaty, a degree of citizenship and a share of the next victory, in return for soldiers. By 264 BC the whole peninsula south of the Po stood behind one town.</p>`,
    scenes: [{id: 'centuries', title: 'One person, how much vote?', intro: 'Consuls were elected in groups called centuries, and each group had one vote. The rich filled many small groups and voted first. Decide how each class votes, then open the poll.'}],
    moments: [['509 BC', 'Two consuls replace the king'], ['494 BC', 'The first walkout of the plebeians, by tradition'], ['450 BC', 'The Twelve Tables'], ['367 BC', 'Plebeians may be consul'], ['287 BC', 'Votes of the plebeians bind everyone'], ['275 BC', 'King Pyrrhus gives up on Italy']],
    people: [['Cincinnatus', 'Called from his plough to be dictator, he won the war in about two weeks and went back to the field. The story may be polished. Every later Roman knew it.'], ['Appius Claudius the Blind', 'Censor in 312 BC. He built Rome’s first great road and its first aqueduct, and both carried his name.'], ['Pyrrhus of Epirus', 'He beat the Romans twice and lost so many men that he is remembered for one remark: another such victory and we are lost.']],
    voice: ['No one could say for certain, not even a native, whether the constitution as a whole were an aristocracy or democracy or despotism.', 'Polybius, Histories, book 6, translated by Evelyn Shuckburgh'],
    age: [['The census', 'Every five years citizens declared their family and property under oath. The list decided what each man paid, what armour he brought and how much his vote would count. Rome ran on a database.'], ['Contracts with heaven', 'Roman prayer was exact. Name the right god, state the request, promise the payment, keep the bargain. Religion and law shared one habit of mind, and one set of priests guarded both.']],
    link: {then: 'Every power had an equal beside it with the right to say no.', now: 'Engineers who build AI systems ask for the same thing in other words: a second check, a limited term, and a stop button that somebody actually holds.', next: 'If humanity ever answers a signal, who votes on the reply? A Roman would warn us to look closely at the order in which people are asked.'},
    since: 'Historians now treat the first two centuries of the Republic with more doubt. Livy wrote four hundred years after the events, and rival families improved the record. The struggle over debt, land and office is widely accepted. Many names, speeches and dates are not.',
    quiz: {q: 'What could a tribune of the people do?', o: ['Command an army abroad', 'Stop an act of government by forbidding it', 'Rule alone for life'], a: 1, why: 'The veto gave the poor a brake. It never gave them the steering wheel.'},
  },
  {
    id: 'hannibal', short: 'Hannibal', title: 'The man who won every battle but the last',
    durant: 'Book I, chapter III', dates: '264 to 146 BC', field: '#1d4e6b', ink: '#fff',
    lead: 'Across the water stood Carthage, older, richer and better at sea. Its greatest general walked an army over the Alps, destroyed every force Rome sent against him, and still lost the war.',
    body: `
      <h3>A shopkeeper’s empire</h3>
      <p>Carthage was a Phoenician colony that had outgrown its mother. It traded in metals, cloth, purple dye and grain, and hired others to do its fighting. Durant tries to be fair to it, and says why that is difficult: almost everything we know was written by its enemies, after they had burned its libraries.</p>
      <h3>Farmers learn to sail</h3>
      <p>The first war lasted twenty-three years and was fought mostly at sea, where Rome had no skill. The Romans copied a stranded Carthaginian ship, added a boarding bridge with a spike, and turned sea battles into land battles. They lost whole fleets to storms and built new ones.</p>
      <h3>Hannibal in Italy</h3>
      <p>In 218 BC Hannibal marched from Spain over the Pyrenees, the Rhône and the Alps with cavalry, infantry and a few dozen elephants. At Cannae, two years later, he let the Roman centre push forward into a bag and drew it shut. It may be the worst single day in Rome’s history. Officers have studied it ever since.</p>
      <h3>Winning without winning</h3>
      <p>Hannibal expected the Italian allies to change sides, and most did not. Rome refused to discuss peace, armed teenagers and freed slaves, and shadowed him for thirteen years. Then the young Scipio took the war to Africa. Durant sees here the moment when Rome became too strong for its own constitution.</p>`,
    scenes: [{id: 'cannae', title: 'The trap at Cannae', intro: 'Hannibal had about 50,000 men, and the Romans perhaps 80,000. Step through one afternoon in August 216 BC, and watch the larger army lose the ability to move.'}],
    moments: [['264 BC', 'The first war with Carthage begins'], ['218 BC', 'Hannibal crosses the Alps'], ['216 BC', 'Cannae'], ['202 BC', 'Scipio beats Hannibal at Zama'], ['183 BC', 'Hannibal takes poison in exile, near this date'], ['146 BC', 'Rome destroys Carthage']],
    people: [['Hannibal Barca', 'Taken on campaign at nine, he swore never to be a friend of Rome. He led a mixed army of many languages for fifteen years in enemy country without a mutiny.'], ['Fabius the Delayer', 'He understood that the way to beat Hannibal was not to fight him. Romans mocked him, then lost at Cannae, then followed his advice.'], ['Scipio Africanus', 'A survivor of Cannae who learned from the man who had beaten him, and used his enemy’s methods against him at Zama.']],
    voice: ['You know how to win, Hannibal. You do not know how to use a victory.', 'Maharbal, his cavalry commander, in Livy, book 22, translated for this edition'],
    age: [['Copying a warship', 'Carthaginian shipwrights marked their timbers with letters for quick assembly, as a wreck off Marsala shows. Rome captured the design and the idea of mass production together.'], ['Vows in a panic', 'After Cannae the Romans consulted sacred books and buried four people alive in the cattle market. Livy calls the rite un-Roman. Fear found the old door quickly.']],
    link: {then: 'Hannibal had the best tactics of his age, and no plan for what victory was supposed to achieve.', now: 'Machines now win at every board game we have given them. Choosing which game is worth winning remains a separate skill, and it is still ours.', next: 'Two peoples who shared one sea could not find a way to share it. A meeting between worlds would start with far less in common, and we should want better habits before then.'},
    since: 'No ancient writer says that the Romans sowed Carthage with salt. That detail spread in modern times. In 2025 a large DNA study found that most people in Punic cities had little ancestry from Phoenicia itself. Carthage passed on its culture and language to many Mediterranean peoples far more than it sent settlers.',
    quiz: {q: 'Why did Hannibal lose the war after winning at Cannae?', o: ['His elephants died', 'Most of Rome’s allies stayed loyal, and Rome refused to make peace', 'He ran out of battles to fight'], a: 1, why: 'Rome’s real weapon was a web of alliances. It bent badly at Cannae and did not break.'},
  },
  {
    id: 'household', short: 'Stoic Rome', title: 'Stern fathers, borrowed gods',
    durant: 'Book I, chapters IV and V', dates: 'About 508 to 146 BC', field: '#6b651a', ink: '#fff',
    lead: 'Behind the legions stood a household. A Roman child learned obedience, thrift and the names of a great many small gods. Then Rome conquered Greece, and the Greek teacher moved in.',
    body: `
      <h3>The father’s house</h3>
      <p>In law the oldest living father owned everything his family owned, and could in theory sell a child or put one to death. Durant quotes the law and then watches the practice. Custom, public opinion and a council of relatives softened it, and wives, though legally dependent, ran the house and went freely into the street.</p>
      <h3>A god for every hinge</h3>
      <p>There were spirits for the door, the hinge and the threshold, for the first cry of a baby and the storing of grain. The hearth had its goddess, and her six priestesses kept the state’s fire. Durant sees a religion of duty, made to train citizens. It asked for correct behaviour and left the mind free.</p>
      <h3>Cato against the Greeks</h3>
      <p>Cato the Elder ploughed beside his slaves, wrote his son a history in big letters, and advised farmers to sell old slaves like worn tools. He warned that Greek doctors and philosophers would ruin Rome. In old age he learned Greek.</p>
      <h3>The conquered move in</h3>
      <p>In 146 BC Rome burned Corinth and shipped its statues home. Greek captives became tutors, doctors, cooks and accountants. Within three generations an educated Roman thought in two languages. Philosophy settled in too, and Stoicism fitted so well that Romans came to think they had invented it.</p>`,
    scenes: [{id: 'abacus', title: 'Do the household accounts', intro: 'Roman numerals are awkward for arithmetic, so nobody calculated with them. They used beads and wrote down the result. Slide the beads on this pocket abacus and watch the number change.'}],
    moments: [['186 BC', 'The Senate crushes the cult of Bacchus'], ['184 BC', 'Cato is censor and taxes luxury'], ['167 BC', 'A thousand Greek hostages reach Italy, Polybius among them'], ['161 BC', 'Philosophers are ordered out of Rome'], ['155 BC', 'Three Greek philosophers lecture, and the young fall in love with argument'], ['146 BC', 'Corinth is destroyed']],
    people: [['Cato the Elder', 'Farmer, soldier, censor and scold. He made frugality into a public performance, and ended his speeches by demanding the end of Carthage.'], ['Cornelia', 'Daughter of Scipio, mother of the Gracchi. She turned down a king, educated her sons herself, and her letters were read as models of prose.'], ['Polybius', 'A Greek hostage who became the friend of his captors, stood beside them as Carthage burned, and set out to explain to Greeks how Rome had done it.']],
    voice: ['Greece, conquered Greece, her conqueror subdued, and Rome grew polished, who till then was rude.', 'Horace, Epistles, book 2, translated by John Conington'],
    age: [['The pocket abacus', 'A bronze plate the size of a hand, with beads in slots for ones, tens, hundreds and up to millions. A few survive. The layout is close to the abacus still used in East Asia.'], ['Stoicism goes to work', 'Accept what you cannot change, do your duty in what you can, and remember that all people share one reason. It gave Rome a morality that could travel further than its local gods.']],
    link: {then: 'Rome won the war and the losers became its teachers.', now: 'Skills flow to whoever owns the tools, and then the tools teach their owners. It is worth asking what we are learning from the machines we train.', next: 'If we met an older civilization, the likeliest conquest would be of our curriculum. Greece suggests that the weaker side can still win the classroom.'},
    since: 'Durant relied on Roman moralists, who praised the past to scold the present. Later studies of ages at death suggest that a large share of Romans had already lost their father by the time they were grown, so the all-powerful old patriarch was a familiar idea more often than a daily fact.',
    quiz: {q: 'What did Horace mean by saying that Greece subdued her conqueror?', o: ['Greek armies later captured Rome', 'Greek art and learning took over Roman life', 'Greece paid Rome to leave'], a: 1, why: 'The army travelled one way and the culture travelled the other.'},
  },
  {
    id: 'gracchi', short: 'The Revolution', title: 'Masters of the world, without a field',
    durant: 'Book II, chapters VI and VII', dates: '145 to 60 BC', field: '#38692c', ink: '#fff',
    lead: 'Victory made Rome rich and many Romans poor. Two brothers tried to give land back to the men who had fought for it. Both were killed, and politics never fully put the knife away again.',
    body: `
      <h3>What the wars did at home</h3>
      <p>The legions were made of small farmers, called away for years at a time. While they were gone, debts grew, cheap grain and cheap slaves poured in, and wealthy neighbours bought or simply took the land. Durant tells it as an economic story first. The generals and speeches come after.</p>
      <h3>Two brothers</h3>
      <p>In 133 BC Tiberius Gracchus proposed to enforce an old limit on public land and give the rest to the landless. He pushed aside a fellow tribune’s veto to do it. Senators beat him to death with broken benches. Ten years later his brother Gaius tried a wider plan, with cheap grain, roads and colonies. He died the same way, with thousands of his supporters.</p>
      <h3>Private armies</h3>
      <p>Marius opened the legions to men with no property. It solved the shortage of recruits and changed what a soldier wanted. He now looked to his general, and not to the state, for land and pay. Sulla was the first to march such an army on Rome. He posted lists of citizens whom anyone could kill for a reward.</p>
      <h3>Slaves who fought back</h3>
      <p>In 73 BC some seventy gladiators broke out of a school at Capua with kitchen knives. Under Spartacus they became tens of thousands and beat several Roman armies. After the defeat, six thousand were crucified along the Appian Way. Durant lets the number speak.</p>`,
    scenes: [{id: 'plots', title: 'While you were away', intro: 'Each square is a farm. A soldier’s family falls into debt when he is away too long, and then a rich neighbour buys. Change the length of service and the law, and run fifty years.'}],
    moments: [['133 BC', 'Tiberius Gracchus is killed'], ['121 BC', 'Gaius Gracchus dies'], ['107 BC', 'Marius recruits the landless'], ['82 BC', 'Sulla’s death lists'], ['73 BC', 'Spartacus breaks out'], ['63 BC', 'Cicero stops Catiline’s plot']],
    people: [['Tiberius Gracchus', 'Heir to one of the best names in Rome. Travelling through Etruria, he saw estates worked by foreign slaves and wondered where the farmers had gone.'], ['Spartacus', 'A Thracian who had perhaps served in Rome’s own army. He divided plunder equally, and his body was never found.'], ['Sulla', 'He took unlimited power, killed his enemies, rebuilt the constitution to protect the Senate, then astonished everyone by retiring to the country.']],
    voice: ['They were styled the masters of the world, but in the meantime had not one foot of ground which they could call their own.', 'Tiberius Gracchus, in Plutarch, the translation called Dryden’s'],
    age: [['The slave estate', 'Large farms grew olives and wine for market with gangs of captives, some kept in chains underground at night. Agricultural manuals discuss them beside the oxen. It was efficient, and that was the horror of it.'], ['Prophets of the enslaved', 'The great slave risings in Sicily were led by a Syrian who breathed fire from a nutshell and spoke for a goddess. Those without a vote often reached for a vision.']],
    link: {then: 'Cheap labour from conquest enriched owners and pushed out the workers whose service had won it.', now: 'Automation can raise wealth and still hollow out the people it was built on. Rome’s failure lay in sharing the gain, and that remains a choice.', next: 'Suppose contact brought a sudden gift of knowledge. The Gracchi would ask at once who gets the first share.'},
    since: 'Survey archaeologists walking the Italian fields have found that small farms did not vanish, and in some districts did well. Many now think Tiberius saw a real problem in certain regions, and that population growth, along with land grabbing, made young men landless.',
    quiz: {q: 'What changed when Marius let men without property into the legions?', o: ['Rome no longer won wars', 'Soldiers looked to their general for land and pay', 'The army became smaller'], a: 1, why: 'An army loyal to one man is a political party with swords.'},
  },
  {
    id: 'caesar', short: 'Caesar', title: 'The die is cast',
    durant: 'Book II, chapters IX and X', dates: '100 to 30 BC', field: '#a51d2d', ink: '#fff',
    lead: 'He was a dandy, a debtor, a brilliant writer and the best general alive. In fourteen years he conquered Gaul, broke the Republic, repaired the calendar and died on the floor of the Senate.',
    body: `
      <h3>An alliance of three</h3>
      <p>Pompey had the glory, Crassus the money, and Caesar the nerve. In 60 BC they agreed in private to run the state between them. Durant enjoys Caesar’s charm and does not hide the price list: borrowed fortunes, bought votes and marriages arranged like treaties.</p>
      <h3>Gaul</h3>
      <p>In eight years Caesar brought everything from the Rhine to the Atlantic under Rome, and wrote the bulletins himself, in the third person and in perfect Latin. Plutarch reports a million dead and a million enslaved. The figures are rough. Even a fraction of them would be a catastrophe.</p>
      <h3>A small river</h3>
      <p>In January 49 BC the Senate ordered him to give up his army. The law forbade a general to bring troops out of his province, and the border was a stream called the Rubicon. He crossed it with one legion. Pompey fled to Egypt and was murdered on the beach. Caesar found there a queen, Cleopatra, and a better calendar.</p>
      <h3>The Ides of March</h3>
      <p>As dictator he pardoned enemies, resettled veterans, reduced debts and planned libraries. Durant thinks he saw what Rome needed and stopped pretending too soon. On 15 March 44 BC a group of senators stabbed him twenty-three times to save the Republic. They finished it. Thirteen years of civil war followed, ending with Antony and Cleopatra dead in Alexandria.</p>`,
    scenes: [
      {id: 'cipher', title: 'Write like Caesar', intro: 'Suetonius says that Caesar hid private messages by moving each letter three places along the alphabet. Turn the wheel, write a secret, and then see how long the secret lasts.'},
      {id: 'leapyear', title: 'Mend the calendar', intro: 'A year is about 365.2422 days long, which no whole number can match. Choose a rule for leap days and let the centuries run. Try to keep the spring festival in spring.'}],
    moments: [['60 BC', 'The alliance of three'], ['58 BC', 'War in Gaul begins'], ['49 BC', 'Caesar crosses the Rubicon'], ['46 BC', 'A year of 445 days'], ['44 BC', 'The Ides of March'], ['30 BC', 'Cleopatra dies, and Egypt becomes Roman']],
    people: [['Julius Caesar', 'He dictated letters on horseback, forgave too easily for a tyrant and killed too easily for a liberator. His name became the word for emperor in German and Russian.'], ['Cleopatra', 'The last ruler of Greek Egypt, and said to be the first of her family to learn Egyptian. She bargained with Rome’s two most powerful men for her country’s survival.'], ['Brutus', 'Caesar had spared his life. He joined the plot on principle, and had no plan for the following day.']],
    voice: ['We may still retreat; but if we pass this little bridge, nothing is left for us but to fight it out in arms.', 'Caesar at the Rubicon, in Suetonius, translated by Alexander Thomson'],
    age: [['The Julian calendar', 'Months had drifted a season out of place. On expert advice from Alexandria, Caesar stretched one year to 445 days and then began a year of 365 days with an extra one every fourth. We still use it, with one small repair.'], ['A god by vote', 'After his death a comet hung over Rome for a week, and the Senate declared him divine. Belief had become something the state could pass as a measure.']],
    link: {then: 'A gifted man took emergency powers and was never made to give them back.', now: 'Caesar’s cipher falls to a laptop instantly, and today’s stronger codes face future quantum machines. Every lock has a date on it, and so should every grant of power.', next: 'A calendar is a bargain between numbers and the sky. Another world would have a different year, and its number of days would tell us at once where its people live.'},
    since: 'Archaeologists have found traces of the conquest at Alésia and elsewhere, and in 2015 linked a field of weapons and bones in the Netherlands with a massacre that Caesar describes. Priests at first misread his leap-year rule and added a day every third year. Augustus had to skip several leap days to put it right.',
    quiz: {q: 'Why did Caesar make the year 46 BC last 445 days?', o: ['To stay in office longer', 'To bring the months back into line with the seasons', 'Because the astronomers made a mistake'], a: 1, why: 'The old calendar had slipped by about three months. Romans called it the last year of confusion.'},
  },
  {
    id: 'lucretius', short: 'Lucretius and Cicero', title: 'Atoms in a sunbeam',
    durant: 'Book II, chapter VIII', dates: '99 to 43 BC', field: '#3b3f94', ink: '#fff',
    lead: 'While the Republic tore itself apart, a poet we know almost nothing about explained that the world is made of atoms and empty space, and that this ought to make us calm.',
    body: `
      <h3>On the nature of things</h3>
      <p>Lucretius put the physics of Epicurus into six books of Latin verse. Everything is built from tiny seeds moving in a void. Worlds form and dissolve. The soul is a fine arrangement of atoms and ends with the body, so death is nothing to fear. Durant called him the greatest poet of his age and gave him pages of admiration.</p>
      <h3>The swerve</h3>
      <p>If atoms only fell, he says, they would never meet and nothing would ever happen. So now and then, at no fixed time or place, one swerves by the least possible amount. From that nudge come collisions, worlds and free will. It was a guess. It was also the right kind of question.</p>
      <h3>Love and hate</h3>
      <p>Catullus, dead at about thirty, wrote small poems about a sparrow, a dinner and a woman he called Lesbia, whom he loved and hated at once. Durant hears in him a new voice in Latin, private and unguarded, at the very moment when public life had turned to murder.</p>
      <h3>Cicero, who could not stop talking</h3>
      <p>Lawyer, consul, vain and brave by turns, Cicero left more than nine hundred letters, many never meant for us. In a few months of grief and forced leisure he put Greek philosophy into Latin and gave Europe words such as quality and morals. In 43 BC Antony’s men cut off his head and his hands.</p>`,
    scenes: [{id: 'motes', title: 'What makes a world?', intro: 'Lucretius told his readers to watch dust dancing in a ray of light and imagine atoms. Let them fall straight, and then add the smallest swerve.'}],
    moments: [['About 99 BC', 'Lucretius is born'], ['63 BC', 'Cicero is consul'], ['About 55 BC', 'On the Nature of Things is finished, or nearly'], ['45 BC', 'Cicero writes philosophy at speed'], ['43 BC', 'Cicero is murdered'], ['1417', 'A book hunter finds Lucretius in a monastery']],
    people: [['Lucretius', 'A name, a poem and one hostile rumour from a Christian writer four centuries later. Everything else about him is guesswork.'], ['Tiro', 'Cicero’s enslaved secretary, later freed. He kept the letters, and a system of shorthand is named after him.'], ['Clodia', 'Probably the Lesbia of Catullus. We hear about her only from a rejected poet and from a lawyer paid to destroy her name.']],
    voice: ['The nations wax, the nations wane away; in a brief space the generations pass, and like to runners hand the lamp of life one unto other.', 'Lucretius, On the Nature of Things, book 2, translated by William Ellery Leonard'],
    age: [['Shorthand and papyrus', 'Tiro’s signs could keep up with a speaker. With trained scribes copying to dictation, a speech given in the morning could be read across Italy within weeks.'], ['A universe without a manager', 'Lucretius did not deny the gods. He retired them to a quiet place between the worlds, where they do nothing. His target was fear, and those who live by selling it.']],
    link: {then: 'A poem argued that order can arise from simple parts, chance and enormous time.', now: 'Modern physics, evolution and machine learning all use some version of that idea. Small random changes, repeated and sorted, can build things that nobody designed step by step.', next: 'Lucretius was sure that other earths exist, with other peoples and other kinds of beasts. He reasoned that nature never makes just one of anything.'},
    since: 'In 1905 Einstein showed that the jitter of tiny grains in water comes from molecules striking them, which gave good evidence that atoms are real. The dust in a sunbeam moves mostly because of air currents, so Lucretius drew a true conclusion from the wrong grains.',
    quiz: {q: 'What does the swerve do in Lucretius?', o: ['It lets atoms meet, so that things can form', 'It shows that the gods are angry', 'It makes the Earth turn'], a: 0, why: 'Perfect order would have produced an endless, silent rain. A little freedom made everything else possible.'},
  },
  {
    id: 'augustus', short: 'Augustus', title: 'The emperor who said he wasn’t one',
    durant: 'Book III, chapters XI and XII', dates: '30 BC to AD 14', field: '#e6cf9c', ink: '#3a1c10', deep: '#7a3b12',
    lead: 'Caesar’s heir was eighteen, often ill and easy to underestimate. He ended a century of civil war by taking every power in the state, one at a time, and calling the result the Republic restored.',
    body: `
      <h3>A mask that fitted</h3>
      <p>The former Octavian had learned from his great-uncle’s murder. He refused the titles that Romans hated and quietly collected the powers behind them. He lived in a modest house and wore homespun. Senators debated, elections were held, and everyone knew. Durant judges him one of history’s ablest statesmen, and leaves the smell of the earlier death lists in the room.</p>
      <h3>What peace bought</h3>
      <p>The army became a paid, permanent force on the frontiers. Provinces got governors who could be called to account. Rome received a fire brigade, a grain supply, new aqueducts and a city centre in marble. People who had never known a quiet year were grateful, and gratitude did much of the governing.</p>
      <h3>Poets in the circle</h3>
      <p>Through his friend Maecenas, Augustus befriended the best writers alive. Horace praised the quiet life and the measured cup. Livy gave Rome its past in 142 books. Virgil gave it a destiny, and filled the poem with the grief of those whom destiny ran over. He asked for the Aeneid to be burned. Augustus refused.</p>
      <h3>The poet he sent away</h3>
      <p>Augustus wanted large families and passed laws against adultery. His own daughter broke them and was exiled. Ovid, who wrote the wittiest book on seduction in any language, was sent to the Black Sea for life. His Metamorphoses, in which everything turns into something else, outlived the laws.</p>`,
    scenes: [
      {id: 'offices', title: 'Collect the Republic', intro: 'No single office here is new, and none sounds alarming. Add them one by one and watch who can still say no.'},
      {id: 'daphne', title: 'Everything changes shape', intro: 'In Ovid’s poem the nymph Daphne runs from a god who will not leave her alone, and prays for help. Drag the slider, or press play, and see how the answer comes.'}],
    moments: [['31 BC', 'Victory at Actium'], ['27 BC', 'He becomes Augustus'], ['19 BC', 'Virgil dies, the Aeneid unfinished'], ['9 BC', 'The Altar of Peace is dedicated'], ['AD 8', 'Ovid is exiled'], ['AD 14', 'Augustus dies at seventy-five']],
    people: [['Augustus', 'By one account he asked his friends at the end whether he had played his part well in the comedy of life. It was a fair question.'], ['Livia', 'His wife for fifty-one years, his adviser and the manager of his image. Rumour blamed her for every convenient death.'], ['Virgil', 'A shy farmer’s son. He wrote the national epic of Rome in about eleven years, at a pace of a few finished lines a day.']],
    voice: ['I transferred the republic from my own control to the will of the senate and the Roman people.', 'Augustus, in his own record of his deeds, translated by F. W. Shipley'],
    age: [['A face on every coin', 'Statues, altars and coins repeated one calm, ageless face from Spain to Syria. He looked about thirty for forty years. It was the first image campaign to reach a whole continent.'], ['An age of gold, foretold', 'Virgil had written of a child whose birth would bring back the golden age. Christians later read it as a prophecy of Christ. A hopeful poem will wait for the event it needs.']],
    link: {then: 'All the old institutions kept working. They had simply stopped deciding anything.', now: 'Control can move without any announcement, from a person to a system, one convenient step at a time. Ask of each step whether anyone could still say no.', next: 'Augustus let every people keep its gods and customs and asked only for order. Would we accept that bargain from a visitor? Many did.'},
    since: 'In 2025 researchers at Google DeepMind and several universities released Aeneas, an AI model trained on about 176,000 Latin inscriptions. Asked to date the record of his deeds that Augustus had carved in bronze, it did not give one year. It gave two likely periods, which are the same two that scholars argue about.',
    quiz: {q: 'How did Augustus hold power for more than forty years?', o: ['He abolished the Senate', 'He held many traditional powers at once and kept the old forms', 'He was elected king'], a: 1, why: 'The names stayed the same, which is how the change went through.'},
  },
  {
    id: 'emperors', short: 'The Caesars', title: 'Who follows Caesar?',
    durant: 'Book III, chapters XIII and XIV', dates: 'AD 14 to 96', field: '#54205c', ink: '#fff',
    lead: 'Augustus had solved every problem except the one that would come up most often. Nobody had said how the next emperor was to be chosen, and the answers were adoption, poison, bribery and civil war.',
    body: `
      <h3>One family, five emperors</h3>
      <p>Tiberius was a capable, bitter man who ended in seclusion on Capri. Caligula was adored for some months and murdered in his fourth year. Claudius, mocked for his limp and stammer, turned out to be one of the best administrators of the century. Nero began under good teachers and finished as a warning.</p>
      <h3>Reading Tacitus carefully</h3>
      <p>Most of this comes from Tacitus and Suetonius, who wrote later and hated the thing they described. Durant relishes their stories and keeps a hand on his wallet. He notices that while the palace ran with scandal, the provinces were prosperous and well governed. The empire could survive a bad emperor for quite a long time.</p>
      <h3>The secret of empire</h3>
      <p>In AD 69 four men wore the purple in one year. Each was raised by an army. Tacitus says that a secret had come out: emperors could be made somewhere other than Rome. The winner, Vespasian, was a plain soldier with a sense of humour. He taxed the public toilets and built the Colosseum.</p>
      <h3>Seneca’s bargain</h3>
      <p>Seneca wrote beautifully on virtue and poverty, was one of the richest men alive, and tutored Nero. Durant does not excuse him, and likes him anyway. When Nero ordered him to die, he did it slowly and talked to his friends. He also wrote on earthquakes and comets, and predicted that people in later ages would know much that was hidden from him.</p>`,
    scenes: [{id: 'heirs', title: 'How emperors ended', intro: 'Eighteen rulers from Augustus to Commodus. Sort them by how each one came to power, or by how each one left it, and look for the safest road to the throne.'}],
    moments: [['AD 14', 'Tiberius succeeds'], ['AD 41', 'The guard kills Caligula and finds Claudius'], ['AD 64', 'Rome burns under Nero'], ['AD 69', 'Four emperors in one year'], ['AD 80', 'The Colosseum opens'], ['AD 96', 'Domitian is stabbed by his household']],
    people: [['Claudius', 'He wrote a history of the Etruscans, added three letters to the alphabet, invaded Britain, and was probably poisoned by his wife. The history is lost.'], ['Agrippina', 'Sister, wife and mother of emperors. She put her son Nero on the throne. After a collapsing boat failed to drown her, he sent soldiers.'], ['Tacitus', 'He served under Domitian, said nothing, and never quite forgave himself. His prose is what silence sounds like afterwards.']],
    voice: ['How few were left who had seen the republic!', 'Tacitus, Annals, book 1, translated by Church and Brodribb'],
    age: [['Glass that could be blown', 'Around the middle of the first century BC, workers in the Levant learned to blow glass. Within a century it had gone from a luxury to a cheap cup, and a window in the baths.'], ['The emperor as a god', 'Good emperors became divine when they died. Vespasian, feeling ill, is said to have joked that he must be turning into a god. In the provinces an altar to the emperor was also an oath of loyalty.']],
    link: {then: 'A system that depends on one person must gamble at every handover.', now: 'We worry about the values of the first powerful AI systems. Rome says to look just as hard at the second, the third, and whoever is allowed to choose them.', next: 'If we send a message across a hundred light years, our distant successors will receive the answer. We are making promises that somebody else must keep.'},
    since: 'A 2019 study treated the emperors as an engineer treats machines that fail. Of 69 rulers down to AD 395, 43 died by violence. The risk was highest in the first year, fell for about seven years, then rose again after about twelve, much like the failure curve of a manufactured part.',
    quiz: {q: 'What did the year AD 69 reveal?', o: ['That the Senate could remove an emperor', 'That armies in the provinces could make an emperor', 'That Rome had run out of gold'], a: 1, why: 'Once the soldiers knew it, every general had to wonder.'},
  },
  {
    id: 'roads', short: 'Roads and trade', title: 'All roads, and most of the sea',
    durant: 'Book III, chapter XV, and Book IV, chapters XXI and XXII', dates: '31 BC to AD 192', field: '#96591f', ink: '#fff',
    lead: 'For two centuries a traveller could go from Scotland to the Euphrates with one language, one coinage and a fair chance of arriving. Durant leaves the palace here and looks at how the empire earned its living.',
    body: `
      <h3>Built for boots</h3>
      <p>The great roads were dug deep, layered with stone and gravel, raised in the middle to shed water, and marked with a stone every mile. Soldiers built them to reach trouble quickly. Merchants, pilgrims and ideas used them afterwards. Relay stations let an official courier cover in a day what took a walker three.</p>
      <h3>The sea was cheaper</h3>
      <p>Durant explains why bread came from Egypt and not from the next valley. Carrying grain seventy or eighty miles by cart could add a large part of its price. A ship could bring it the length of the Mediterranean for less. Pompey had cleared out the pirates, and in winter everybody waited for spring.</p>
      <h3>Rome at work</h3>
      <p>He walks us through bakeries with donkey mills, brickyards that stamped their dates, silver mines worked by convicts, and potteries in Gaul that shipped identical red bowls to three continents. Large factories were few. With so many slaves, he suspects, owners felt little need to invent machines.</p>
      <h3>Making Romans</h3>
      <p>In the west Rome planted towns with a forum, a bath and a school, and let local chiefs run them. Gauls and Spaniards were soon writing the best Latin of the age. A Briton under Agricola, Tacitus says drily, called this civilization, when it was a part of his servitude.</p>`,
    scenes: [{id: 'journey', title: 'Send a message across the empire', intro: 'Choose a city, a season and a way to travel. The map shows the route from Rome, and the clock counts the days until your letter is opened.'}],
    moments: [['312 BC', 'The Via Appia is begun'], ['67 BC', 'Pompey clears the pirates'], ['20 BC', 'A golden milestone stands in the Forum'], ['AD 43', 'Rome invades Britain'], ['AD 117', 'The empire is at its widest'], ['AD 122', 'Hadrian’s Wall is begun']],
    people: [['Eurysaces the baker', 'A contractor, and probably a former slave, who grew rich on bread and built himself a tomb shaped like dough machines. It still stands beside a gate in Rome.'], ['Claudia Severa', 'Wife of an officer on the British frontier. About AD 100 she sent a friend a birthday invitation, with a line in her own hand. It is among the earliest Latin known to be written by a woman.'], ['Agricola', 'Governor of Britain and father-in-law of Tacitus. He built schools as well as forts, and his fleet sailed round the island.']],
    voice: ['The Romans had the best foresight in those matters which the Greeks made but little account of, such as the construction of roads and aqueducts, and of sewers.', 'Strabo, Geography, book 5, translated by H. L. Jones'],
    age: [['The road section', 'Drainage below, broken stone and gravel above, fitted slabs on the busiest stretches. Some modern roads still follow the line, because the surveyors had already found the best one.'], ['Mercury, god of traffic', 'He looked after merchants, travellers, thieves and the souls of the dead. Caesar noticed that the Gauls honoured a similar god, and simply called him Mercury. Gods were translated like words.']],
    link: {then: 'A network built for control became a network for trade, gossip and new religions.', now: 'The internet has the same history. Its builders wanted a reliable way to share computers, and could not have listed what would travel along it.', next: 'A letter to Alexandria took weeks. A message to the nearest star takes more than four years each way. Romans would understand that kind of patience better than we do.'},
    since: 'A digital map published in 2025 raised the known length of the Roman road network to about 299,000 kilometres, over half as much again as the previous count. Its authors add that fewer than three in every hundred kilometres are located with certainty. Arctic ice also keeps a record of the empire’s industry, as lead dust from smelting silver.',
    quiz: {q: 'Why did Rome’s bread come from Egypt?', o: ['Italian soil could not grow wheat', 'Moving grain by sea was far cheaper than hauling it by cart', 'The emperors preferred the taste'], a: 1, why: 'Cost, more than distance, decides what is near. That has been true of every network since.'},
  },
  {
    id: 'stone', short: 'Arch and concrete', title: 'How to hold up the sky',
    durant: 'Book III, chapter XVI', dates: '312 BC to AD 128', field: '#4a6577', ink: '#fff',
    lead: 'The Greeks laid beams across columns. The Romans bent the beam into a curve, poured artificial stone behind it, and discovered that a building could be mostly empty space.',
    body: `
      <h3>An old shape, used without shame</h3>
      <p>Mesopotamia had arches, and so did the Etruscans, but they were kept for drains and cellars. Rome put them on show and stacked them for miles. An arch turns weight into a sideways push that runs down into the ground. As long as every stone is squeezed, it stands without glue.</p>
      <h3>Rock that you can pour</h3>
      <p>Builders near Naples found that volcanic ash mixed with lime set hard, even under water. With this concrete, ordinary labourers could make vaults and domes that would have beaten the finest stonecutters. Durant, who loved Athens, admits that Rome here did something the Greeks had not.</p>
      <h3>Water, delivered</h3>
      <p>Eleven aqueducts fed the capital in the end. They ran mostly underground and fell so gently that the Pont du Gard drops only a couple of centimetres along its length. The water filled public basins, fountains, baths and the houses of those who paid, or who bribed the pipe man.</p>
      <h3>Borrowed beauty, honest faces</h3>
      <p>In sculpture Durant finds the Romans at their best when they stopped copying Greece. Their portraits keep the warts, the tired eyes and the loose skin of an old senator. The Column of Trajan tells a whole war in a spiral, with the engineers shown as busily as the fighters.</p>`,
    scenes: [
      {id: 'arch', title: 'Build an arch, then let go', intro: 'Set the stones on a wooden frame. The last one, at the top, is the keystone. Then take the frame away. Try it too early as well.'},
      {id: 'concrete', title: 'The wall that mends itself', intro: 'Roman harbour walls have stood in salt water for two thousand years. Crack a sample, let in the rain, and look closely at the white lumps that builders once blamed on careless mixing.'}],
    moments: [['312 BC', 'Rome’s first aqueduct, the Aqua Appia'], ['About 200 BC', 'Concrete comes into use'], ['About AD 50', 'The Pont du Gard carries water to Nîmes'], ['AD 80', 'The Colosseum opens'], ['AD 113', 'Trajan’s Column'], ['About AD 126', 'The Pantheon is finished']],
    people: [['Vitruvius', 'An army engineer who wrote the only book on architecture to survive from Rome. He asked for buildings that are solid, useful and beautiful, in that order.'], ['Apollodorus of Damascus', 'He bridged the Danube and built Trajan’s forum. A later writer says that he told Hadrian to go away and draw pumpkins, and paid for it with his life.'], ['Frontinus', 'Commissioner of Rome’s water in AD 97. He measured everything, found the pipes full of illegal taps, and wrote a report that is still a pleasure to read.']],
    voice: ['With such an array of indispensable structures carrying so many waters, compare, if you will, the idle Pyramids or the useless, though famous, works of the Greeks!', 'Frontinus, The Aqueducts of Rome, book 1, translated by Charles E. Bennett'],
    age: [['The treadwheel crane', 'Men walking inside a great wheel turned a rope over pulleys, so that a few of them could lift several tonnes. The same machine built the cathedrals a thousand years later.'], ['A temple under your shoes', 'Bridge and priest share a word. The chief priest of Rome was the pontifex, which seems to mean bridge-builder. Popes still carry the title.']],
    link: {then: 'Builders wrote down a recipe that worked, without knowing why it worked.', now: 'Many of our own most useful machines are in the same condition. We can build a large AI model and test it, and we are still learning to explain it.', next: 'If we find the works of another civilization, they will probably be ruins first. Stone and well-made concrete have a longer range than radio.'},
    since: 'In 2023 a team led from MIT showed that the white lumps in Roman concrete are a repair kit. Water entering a crack dissolves the lime, which hardens again and closes the gap. Their own samples healed within two weeks. In 2025 the team studied a building site at Pompeii, stopped by the eruption, where the dry mix for this hot method was still waiting in its pile.',
    quiz: {q: 'What keeps the stones of an arch in place?', o: ['Iron rods inside it', 'Their own weight, which squeezes them together', 'Very strong mortar'], a: 1, why: 'The load that seems ready to bring it down is what holds it up.'},
  },
  {
    id: 'pompeii', short: 'Pompeii', title: 'A town stopped at lunch',
    durant: 'Book III, chapter XVII, and Book IV, chapter XXI', dates: '30 BC to AD 96', field: '#bf3a19', ink: '#fff',
    lead: 'In a single day in AD 79 a mountain covered a seaside town of perhaps eleven thousand people. It kept their bread in the oven, their insults on the walls and the shape of their bodies in the ash.',
    body: `
      <h3>Epicurean Rome</h3>
      <p>Durant spends a long, cheerful chapter on how Romans enjoyed themselves. They had public holidays on a third or more of the days in some years, baths where emperor and porter might meet undressed, dinner parties, dice, novels and gossip. Women of rank owned property, divorced at will and ran businesses. Philosophers complained.</p>
      <h3>The games</h3>
      <p>He does not look away from the arena. Tens of thousands watched people kill animals, animals kill people, and trained men kill each other. Admission was free. A few, Seneca among them, were sickened by the crowd more than by the fight. The best builders in the world had designed the seating.</p>
      <h3>Voices on plaster</h3>
      <p>Pompeii gives us what literature leaves out. The walls carry election notices, prices, love poems, a list of what was eaten, and rude remarks about innkeepers. There were snack bars on many corners, with jars set in painted counters. Most families lived in a room or two above the shop.</p>
      <h3>The day</h3>
      <p>A cloud shaped like a pine tree rose from Vesuvius soon after midday. Pumice fell for hours and many people left in time. During the night and the next morning, waves of hot gas and ash rushed down and killed everyone who had stayed. The elder Pliny, admiral and encyclopedist, sailed towards it to look and to help, and did not return.</p>`,
    scenes: [{id: 'vesuvius', title: 'Twenty hours', intro: 'Drag the clock from the first explosion to the last wave. The section on the right shows how deep the street is buried. Notice how long there was time to leave.'}],
    moments: [['AD 62', 'An earthquake wrecks the town'], ['AD 79', 'Vesuvius erupts'], ['1709', 'A well digger strikes the theatre of Herculaneum'], ['1748', 'Digging begins at Pompeii'], ['1863', 'Plaster is poured into the hollows left by bodies'], ['2024', 'DNA corrects some famous stories about the victims']],
    people: [['Pliny the Elder', 'He put twenty thousand facts into one Natural History, slept little and thought any hour without study was lost. He died of curiosity and of rescue work, on the same beach.'], ['Pliny the Younger', 'Seventeen, and staying across the bay. He was invited to go along with his uncle and said that he would rather finish his homework.'], ['Julia Felix', 'She turned her big house into a business, and her advertisement survives: elegant baths, shops and upstairs rooms, to let for five years.']],
    voice: ['You might then have heard the shrieks of women, the moans of infants, and the outcries of men.', 'Pliny the Younger, Letters, book 6, in the 1751 edition by John, Earl of Orrery'],
    age: [['Warm floors', 'A furnace sent hot air under a raised floor and up through hollow walls. Rome’s baths were heated so well that Seneca grumbled about people being boiled. The method was lost in the west for centuries.'], ['Gods of the house', 'Nearly every home had a shrine, with a painted snake and two dancing spirits of the household. In one house the family also owned an ivory figure of an Indian goddess.']],
    link: {then: 'The people of Pompeii had felt the ground shake for days, and had no way to know what it meant.', now: 'Instruments now watch the mountain around the clock, with software that sorts the tremors. The harder task is still the old one, which is persuading people to go.', next: 'We find other worlds by the light they block, and may one day find another civilization by what it left lying about. Pompeii shows how much an ordinary street can say.'},
    since: 'A 2024 study of DNA from the plaster casts found that the adult with a golden bracelet and a child on the lap, long called a mother, was a man unrelated to the child. The date is also in dispute. Manuscripts of Pliny say 24 August. Autumn fruit, warm clothing and a scribbled date in charcoal have led many to prefer October.',
    quiz: {q: 'What killed most of those who stayed in Pompeii?', o: ['Slow lava', 'Fast waves of hot gas and ash', 'A tidal wave'], a: 1, why: 'For many hours the danger looked survivable. Then it changed its nature.'},
  },
  {
    id: 'law', short: 'Roman law', title: 'Who pays for the accident?',
    durant: 'Book III, chapter XVIII', dates: '451 BC to AD 228', field: '#245a52', ink: '#fff',
    lead: 'Durant thought law was the most characteristic and lasting thing Rome made. It began as a priestly secret. It became a method for getting strangers to agree on what is fair.',
    body: `
      <h3>From formula to reason</h3>
      <p>Early Roman law was magic with witnesses. Say one word wrong and you lost the case. Trade broke this open. A magistrate for foreigners had to settle quarrels between people who shared no custom, so he looked for principles that everyone accepted. Out of that came the idea of a law of nations.</p>
      <h3>Lawyers without power</h3>
      <p>The best minds were jurists, private citizens who gave opinions for free and argued by example. What if a slave is sold and is found to be ill? What if a wall falls on a borrowed mule? Durant enjoys this patient, practical reasoning, and prefers it to a good deal of philosophy.</p>
      <h3>Who counted as a person</h3>
      <p>Citizens had rights to contract, marry, appeal and own. Slaves were property that could speak. Over time, emperors punished owners who killed or cruelly abused them, and jurists wrote that slavery is contrary to nature. They wrote it, and the markets stayed open. In AD 212 almost all free people in the empire became citizens.</p>
      <h3>The long echo</h3>
      <p>Innocent until proved guilty, the right to face an accuser, a contract kept in good faith: Rome’s versions were limited and often ignored, and they kept coming back. Collected under Justinian in the sixth century, the jurists were read again in Bologna in the eleventh. Much of the world still argues in their categories.</p>`,
    scenes: [{id: 'barber', title: 'The barber and the ball', intro: 'This case is in Justinian’s Digest. A barber sets up his chair near a ball game. A ball flies in, strikes his hand, and a man is dead. Hear three jurists, and then try a modern version.'}],
    moments: [['451 BC', 'Work begins on the Twelve Tables'], ['242 BC', 'A magistrate for cases with foreigners'], ['About 130 AD', 'Hadrian fixes the magistrates’ edict'], ['About 160 AD', 'Gaius writes a textbook'], ['212 AD', 'Citizenship for nearly all free people'], ['533 AD', 'Justinian’s Digest']],
    people: [['Gaius', 'Author of the clearest law textbook of antiquity. We do not know his full name. The book was found in 1816 at Verona, scraped off and written over by a monk.'], ['Papinian', 'The jurist most admired by the others. Ordered to justify an emperor’s murder of his brother, he is said to have refused, and was executed.'], ['Ulpian', 'About a third of the Digest is his. He wrote that by nature all people are born free. His own guards killed him in the palace.']],
    voice: ['Justice is the constant and perpetual desire to give to every one that to which he is entitled.', 'Ulpian, in the Digest, book 1, translated by S. P. Scott'],
    age: [['The wax tablet', 'Contracts were scratched on wax inside a folded wooden pair, tied, sealed by witnesses and summarized on the outside. Anyone could check the text without breaking the seal. It is a tidy answer to the problem of tampering.'], ['A law above laws', 'Cicero and the Stoics spoke of a true law, the same at Rome and Athens, now and later, which no senate can cancel. Claims to human rights still lean on that thought.']],
    link: {then: 'Jurists took each new accident and asked who could have foreseen it, and who had been careless.', now: 'When a self-driving car or a medical program does harm, courts put the same questions to the maker, the owner and the user. The barber’s chair has moved, and that is all.', next: 'The jurists’ law of nations was built for people with nothing in common except the need to deal with one another. Lawyers have already begun to ask what it could mean among the stars.'},
    since: 'Durant followed a tradition that saw Roman law as reason written down. Historians now read it beside papyri and tablets from the provinces, where local custom, bribery and rank still shaped results. From the second century AD the law openly set harsher penalties for the poor than for the well-born.',
    quiz: {q: 'Why did Rome develop a law of nations?', o: ['To punish enemies after wars', 'Strangers with different customs needed fair ways to trade and settle quarrels', 'The Greeks demanded it'], a: 1, why: 'Dealing with outsiders forced Romans to find reasons that did not depend on being Roman.'},
  },
  {
    id: 'kings', short: 'The good emperors', title: 'A philosopher on the throne',
    durant: 'Book III, chapters XIX and XX', dates: 'AD 96 to 192', field: '#0f6a73', ink: '#fff',
    lead: 'Five emperors in a row were chosen for ability, and governed well. The last of them wrote a private notebook in a tent on the Danube, reminding himself to be patient with people before breakfast.',
    body: `
      <h3>Adopting a son who could do the job</h3>
      <p>Nerva, childless and frightened, adopted the best general he had. Trajan did the same with Hadrian, and Hadrian planned two steps ahead. Durant gives the period his warmest pages, and remembers Gibbon, who thought that mankind had never been happier or more prosperous. Then he asks which part of mankind.</p>
      <h3>Hadrian, always travelling</h3>
      <p>Trajan stretched the empire to its widest, and Hadrian let go of what he could not hold. He spent more than half his reign on the road, inspecting, building and asking questions. He put a wall across Britain and a dome over Rome. He also crushed a Jewish revolt with a violence that emptied much of Judea.</p>
      <h3>Marcus Aurelius</h3>
      <p>A boy who slept on the floor for the sake of philosophy grew up to spend most of his reign at war. Plague came back with his army from the east. He sold the palace treasures to avoid new taxes. The book we call the Meditations was addressed to himself: do the work in front of you, without anger, and expect no thanks.</p>
      <h3>Two maps of everything</h3>
      <p>In the same century Ptolemy, at Alexandria, gathered Greek astronomy into one system with the Earth at the centre, and Galen, doctor to Marcus, did the same for medicine. Both were superb. Both were believed for some fourteen hundred years, longer than was good for anyone.</p>`,
    scenes: [
      {id: 'oculus', title: 'A sundial you can stand inside', intro: 'The Pantheon has one window, a round hole at the top of the dome. Move the hour and the month, and follow the disc of sunlight across the wall.'},
      {id: 'above', title: 'The view from above', intro: 'Marcus Aurelius calmed himself by imagining the world from very high up. Slide outwards from his tent. The sizes are approximate, and each step is much larger than the last.'}],
    moments: [['AD 98', 'Trajan, from Spain, becomes emperor'], ['AD 122', 'Hadrian visits Britain'], ['AD 135', 'The Jewish revolt of Bar Kokhba is crushed'], ['About 150', 'Ptolemy’s great book on the heavens'], ['165', 'A deadly plague arrives'], ['180', 'Marcus dies, and his son Commodus succeeds']],
    people: [['Hadrian', 'Architect, poet, hunter, and the first emperor to keep a beard in the Greek fashion. He filled the empire with statues of Antinous, the young man he had lost to the Nile.'], ['Marcus Aurelius', 'He never meant his notebook to be read. It has been carried in the pockets of soldiers, presidents and prisoners.'], ['Galen', 'A former doctor to gladiators who proved by experiment that nerves control the voice. He wrote so much that his surviving works fill some twenty volumes.']],
    voice: ['Asia, Europe are corners of the universe: all the sea a drop in the universe.', 'Marcus Aurelius, Meditations, book 6, translated by George Long'],
    age: [['The dome', 'The Pantheon’s builders used heavy stone in the concrete at the bottom and light pumice near the top. After nineteen centuries it is still the largest dome ever made of concrete without steel reinforcement.'], ['Fate and kindness', 'For a Stoic, everything happens by reason, and all minds are sparks of one fire. The useful conclusion was plain. Other people are your relatives, including the tiresome ones.']],
    link: {then: 'Five good choices in a row looked like a system. The sixth was a son.', now: 'A run of good results can hide the lack of any safeguard. This is why engineers test for the case that has not happened yet.', next: 'Marcus looked down on the Earth in his mind. Astronauts who have really done it often describe the same feeling, that the borders are gone and everyone is on one side.'},
    since: 'The plague of 165 may have been an early relative of smallpox, though no ancient DNA has yet settled it, and estimates of the dead run from two million to more than ten. Historians also point out that four of the five emperors had no surviving son of their own to prefer. Adoption was a necessity before it was a principle.',
    quiz: {q: 'What ended the run of adopted emperors?', o: ['The Senate forbade adoption', 'Marcus Aurelius had a living son, and left the empire to him', 'There were no able generals left'], a: 1, why: 'Even a philosopher could not disinherit his own child. Perhaps he feared the war that would have followed.'},
  },
  {
    id: 'silk', short: 'Rome and China', title: 'Two empires that never met',
    durant: 'Book IV, chapters XXIII and XXIV', dates: '30 BC to AD 166', field: '#a92f63', ink: '#fff',
    lead: 'Around AD 100 two empires of similar size ruled the two ends of Asia. Each wore or used what the other sold. Each had heard strange rumours. In all that time, they hardly exchanged a word.',
    body: `
      <h3>The rich half</h3>
      <p>Durant’s tour of the provinces turns east, to the Greek-speaking half of the empire, where the old money and the big cities were. Antioch lit its streets at night. Palmyra grew wealthy on camels. Alexandria, says one visitor, had one god that everybody worshipped, and it was cash.</p>
      <h3>Riding the wind</h3>
      <p>Every summer the monsoon blows steadily towards India, and every winter it turns round. Once Greek sailors had learned the timetable, ships left the Red Sea by the score. They carried wine, coral, glass and silver, and came back with pepper, pearls and cotton. The customs duty of a quarter was among the state’s best incomes.</p>
      <h3>Silk and its rumours</h3>
      <p>Romans believed that silk was combed from leaves. The Chinese thought that Romans had a plant whose fruit was lambs. Between them sat Parthia, which bought and sold to both, and took care that they never compared prices.</p>
      <h3>The envoy who turned back</h3>
      <p>In AD 97 a Chinese officer named Gan Ying was sent to find Rome. He reached a western sea, and there Parthian sailors told him that the crossing might take two years and that men died of homesickness. He went home. In 166 travellers reached the Chinese court, claiming to come from a king called An-tun. It was probably Marcus Aurelius Antoninus, and they were probably merchants.</p>`,
    scenes: [{id: 'monsoon', title: 'Catch the wind to India', intro: 'Your ship lies at Berenice on the Red Sea with a full cargo. Choose the month to sail, and then the month to come home. The sea keeps a strict timetable.'}],
    moments: [['About 116 BC', 'A Greek captain is shown the way to India'], ['25 BC', 'Up to 120 ships sail from one Red Sea port in a year'], ['AD 97', 'Gan Ying turns back'], ['About AD 150', 'A contract is written for pepper from Muziris'], ['AD 166', 'Visitors from “An-tun” reach China'], ['2022', 'A Buddha is found in a temple at Berenice']],
    people: [['Gan Ying', 'He went further west than any Chinese envoy before him, and is remembered for the last step, which he did not take.'], ['The sailor of the Periplus', 'An anonymous Greek of the first century who wrote down harbours, tides, prices and which local kings were honest. It reads like advice from a friend.'], ['Zenobia', 'Queen of Palmyra. In about AD 270 she took Egypt and much of Asia Minor from Rome. She claimed descent from Cleopatra, and lost to Aurelian.']],
    voice: ['Their kings always desired to send embassies to China, but the An-hsi wished to carry on trade with them in Chinese silks.', 'Hou Hanshu, on the Roman empire, translated by Friedrich Hirth. The An-hsi are the Parthians'],
    age: [['The monsoon route', 'No invention was needed except knowledge of the winds. A crossing that hugged the coast for months became about forty days of open sea.'], ['Gods in the luggage', 'Isis of Egypt, Mithras with his bull and the Buddha of Berenice all travelled with sailors, soldiers and merchants. Religions moved along the trade routes, in both directions.']],
    link: {then: 'Two civilizations knew of each other for centuries, and the news passed through people who gained by keeping them apart.', now: 'When a system in the middle summarizes the world for us, it is worth asking what a Parthian would have left out.', next: 'This may be the closest model we have for contact. We might detect one another across a gulf, trade a few signals, get most of it wrong, and never meet at all.'},
    since: 'Excavations at Berenice and at Pattanam in Kerala have changed the scale of this story since Durant’s day. A papyrus published in 1985 lists one ship’s cargo from Muziris, usually valued at nearly seven million sesterces. In 2022 a Buddha carved in Mediterranean marble came out of an Egyptian temple of Isis.',
    quiz: {q: 'Why did Gan Ying never reach Rome?', o: ['He was captured by pirates', 'Sailors in the Parthian lands told him that the crossing was long and deadly', 'China recalled him'], a: 1, why: 'The middlemen may have been protecting their business. One discouraging conversation kept two worlds apart.'},
  },
  {
    id: 'jesus', short: 'Judea and Jesus', title: 'A teacher in Galilee',
    durant: 'Book IV, chapter XXV, and Book V, chapter XXVI', dates: '132 BC to AD 135', field: '#ecb94c', ink: '#3a2206', deep: '#7b4a0a',
    lead: 'In a small and troubled province, under a governor of no great distinction, a Jewish teacher from Nazareth spoke for perhaps two or three years and was executed. The calendar on your wall is counted from his birth.',
    body: `
      <h3>A province that would not settle</h3>
      <p>Judea had one God and would have no images. Rome could manage almost any religion except one that refused to be one among many. Durant describes Herod’s splendid temple, the taxes, the parties that disagreed about how to live under foreigners, and a widespread hope that God would soon act.</p>
      <h3>Did he exist?</h3>
      <p>Durant had once trained to be a priest and had lost his faith. He weighs the evidence like a historian, contradictions included, and answers yes. That a few simple men should have invented so powerful a personality in one generation would, he argues, be a harder miracle to believe than any in the Gospels.</p>
      <h3>What he taught</h3>
      <p>He spoke in stories about seeds, sheep, debts and lost sons. The kingdom of God was near, or already among them. Love your neighbour, and then your enemy. The last would be first. He ate with people whom respectable men avoided, and women were among his closest followers. Durant presents him as a Jew who wished to deepen the law of his people.</p>
      <h3>The cross</h3>
      <p>At Passover, probably in AD 30 or 33, he upset the traders in the Temple court. The authorities feared a riot, and the governor, Pontius Pilate, had him crucified, a Roman punishment for rebels and slaves. His friends scattered. Soon some of them said that they had seen him alive. Historians cannot settle that claim. They can say that everything afterwards began with it.</p>`,
    scenes: [{id: 'nearness', title: 'How close is the witness?', intro: 'Nobody took notes for us in Galilee. Place each source by the year it was written, and see how it compares with what we have for other famous lives of the time.'}],
    moments: [['63 BC', 'Pompey takes Jerusalem'], ['About 5 BC', 'Jesus is born, before the death of Herod'], ['About AD 30', 'The crucifixion'], ['AD 70', 'Rome destroys the Temple'], ['About AD 70 to 100', 'The Gospels take their form'], ['AD 135', 'A second great revolt ends in ruin']],
    people: [['Jesus of Nazareth', 'He wrote nothing that we have. His sayings come to us in Greek, from people who remembered them in Aramaic and could not agree on every word.'], ['Mary Magdalene', 'Named in all four Gospels as a witness at the tomb. A sixth-century pope confused her with a sinner, and the mistake lasted for more than a thousand years.'], ['Hillel', 'A rabbi of the generation before. Asked to teach the whole law while his questioner stood on one foot, he said: what is hateful to you, do not do to another. The rest is commentary.']],
    voice: ['Love your enemies, bless them that curse you, do good to them that hate you.', 'Jesus, in the Gospel of Matthew, chapter 5, King James Version'],
    age: [['The parable', 'A story that can be carried without writing, understood by a child and argued over by scholars. As a piece of information design, it has hardly been improved.'], ['The inward turn', 'Prophets before him had said that God prefers mercy to sacrifice. When the Temple fell, both Jews and Christians had to work out how to worship without it, by study, prayer and a shared table.']],
    link: {then: 'An execution on the edge of the empire was not news in Rome.', now: 'The system that records the most does not always notice what matters. It is worth asking which small thing our own flood of data is missing.', next: 'Who is my neighbour? was a question put to Jesus, and he answered with a story about a foreigner. Contact would put it to us again, with a wider meaning than ever.'},
    since: 'Nearly all historians of the period, whatever they believe, accept that Jesus lived, was baptized and was crucified under Pilate. An inscription naming Pilate was found at Caesarea in 1961, and the Dead Sea Scrolls, discovered three years after Durant’s book, show how varied Jewish hopes were at the time.',
    quiz: {q: 'What do almost all historians accept about Jesus, whatever their own beliefs?', o: ['That he wrote a Gospel himself', 'That he lived, was baptized, and was crucified under Pilate', 'That he visited Rome'], a: 1, why: 'Faith goes further than this, and doubt stops earlier. This is the ground they share.'},
  },
  {
    id: 'church', short: 'The first Christians', title: 'A network of small rooms',
    durant: 'Book V, chapters XXVII and XXVIII', dates: 'AD 30 to 305', field: '#2d5da8', ink: '#fff',
    lead: 'A few dozen frightened friends became, within three centuries, several million people in every province. They had no army, no temples and no permission.',
    body: `
      <h3>Paul on the road</h3>
      <p>Paul never met Jesus in life, and had persecuted his followers. After a vision near Damascus he carried the message to non-Jews, walked and sailed thousands of miles on Roman roads and Roman ships, and wrote letters to the groups he left behind. Durant gives Peter and Paul equal honour, and thinks that Paul shaped the theology for good and ill.</p>
      <h3>What a stranger would see</h3>
      <p>Christians met in houses to eat, sing and read. They kept a common fund for widows, orphans, prisoners and burials. They nursed the sick in epidemics when others fled. Master and slave shared a cup, although slavery itself was left alone. For many in a lonely city, it was the first group that had asked their name.</p>
      <h3>Why Rome was angry</h3>
      <p>Romans added gods easily, and could not understand people who refused all but one. Not to offer incense for the emperor looked like treason. Persecution was usually local and brief. At times, under Nero, Decius and Diocletian, it was savage. Those who died were called martyrs, which means witnesses.</p>
      <h3>From meal to institution</h3>
      <p>As the end of the world was delayed, the movement organized. Bishops, creeds and a list of approved books grew in answer to rivals who read the story differently. Durant sees Rome’s talent passing into the Church: its law, its order, its language and at last its capital.</p>`,
    scenes: [{id: 'growth', title: 'From a room to an empire', intro: 'A movement does not need miracles of growth to become enormous. It needs a steady rate and a long time. Set the rate, start with one thousand people in AD 40, and run the centuries.'}],
    moments: [['About AD 34', 'Paul’s vision near Damascus'], ['About AD 50', 'The oldest surviving letters of Paul'], ['AD 64', 'Nero blames Christians for the fire'], ['AD 112', 'Pliny asks Trajan what to do with them'], ['AD 249', 'Decius orders everyone to sacrifice'], ['AD 303', 'Diocletian’s great persecution begins']],
    people: [['Paul of Tarsus', 'Tentmaker, Roman citizen and tireless writer of letters. His are the earliest Christian writings we have, and he did not know that he was writing scripture.'], ['Perpetua', 'A young mother executed at Carthage in AD 203. Her prison diary survives, and is among the oldest texts by a Christian woman.'], ['Origen', 'A scholar of Alexandria who compared versions of the Bible in six columns, read scripture as allegory, and hoped that in the end everyone would be saved.']],
    voice: ['See, they say, how they love one another.', 'What outsiders said about Christians, reported by Tertullian, translated by S. Thelwall'],
    age: [['The book with pages', 'Christians took early to the codex, bound pages instead of a roll. It was cheap, held more, and let a reader turn quickly from one passage to another. You are using its descendant.'], ['Faith meets philosophy', 'What has Athens to do with Jerusalem? asked Tertullian, and meant: nothing. Clement and Origen answered: a great deal. That quarrel has never closed, and much of Western thought was born inside it.']],
    link: {then: 'Letters, copied and passed on, held together groups that had never met.', now: 'Ideas still spread most reliably from person to person, by trust. Our networks have changed the speed, and whether they have changed the trust is an open question.', next: 'Early Christians expected the sky to open within their lifetime, and had to learn to live well while waiting. Those who listen for signals from space know something about that.'},
    since: 'The sociologist Rodney Stark pointed out in 1996 that growth of about 40 per cent a decade, person to person, is enough to explain the numbers without mass conversions. The starting figures are guesses. Since 1945 texts found at Nag Hammadi in Egypt have also let the losing side of the early arguments speak for itself.',
    quiz: {q: 'What growth would turn a thousand Christians in AD 40 into about six million by AD 300?', o: ['Doubling every year', 'About 40 per cent every ten years', 'It could not happen without force'], a: 1, why: 'That is about 3.4 per cent a year. Slow, steady growth is the kind that people fail to notice.'},
  },
  {
    id: 'crisis', short: 'The crisis', title: 'Fifty years, and too many emperors',
    durant: 'Book V, chapter XXIX', dates: 'AD 193 to 305', field: '#5b5964', ink: '#fff',
    lead: 'In the third century everything went wrong at once. There was plague, invasion, civil war and money that turned to copper in the hand. The empire broke into three, and was nailed back together by hard men.',
    body: `
      <h3>The empire for sale</h3>
      <p>In 193 the palace guard murdered an emperor and auctioned his job. The winner lasted about two months. Septimius Severus, a soldier from Africa, took over, and is said to have told his sons to enrich the troops and scorn everyone else. Durant marks this as the moment when the army stopped being the empire’s servant and became its owner.</p>
      <h3>Soldier emperors</h3>
      <p>Between 235 and 284 at least twenty men were recognized as emperor, and few died in bed. Goths crossed the Danube. Persia captured Valerian alive. Gaul and Palmyra set up empires of their own. Another great plague passed through the cities at the same time.</p>
      <h3>Melting the money</h3>
      <p>Soldiers had to be paid, and there was no more silver. So the mint used less of it in every coin. Prices rose, taxes were demanded in grain and cloth, and careful people buried their good old silver, where metal detectors still find it.</p>
      <h3>Order at a price</h3>
      <p>Diocletian, a Dalmatian of humble birth, divided the work among four rulers, doubled the number of provinces and in 301 published a list of maximum prices with death as the penalty for overcharging. Goods vanished from the shops. Farmers were tied to the soil, and sons to their fathers’ trades. The state was saved, and the citizen became its tool. Then Diocletian did what almost no one had done, and retired to grow cabbages.</p>`,
    scenes: [{id: 'coin', title: 'Watch the silver disappear', intro: 'Each step takes one emperor’s silver coin and shows what it was made of. Then spend it. A soldier’s wage is fixed in coins, and the baker can count.'}],
    moments: [['193', 'The guard auctions the throne'], ['212', 'Caracalla’s grant of citizenship'], ['235', 'Fifty years of soldier emperors begin'], ['260', 'Persia captures the emperor Valerian'], ['274', 'Aurelian reunites the empire'], ['301', 'Diocletian’s edict on prices']],
    people: [['Julia Domna', 'Syrian wife of Septimius Severus. She gathered philosophers round her, answered the emperor’s mail, and saw one of her sons kill the other in her arms.'], ['Aurelian', 'He won back Gaul, Egypt and Syria in five years, and gave Rome the wall that still circles it. His officers killed him because of a forged list.'], ['Diocletian', 'Invited to take power again, he said that if they could see the cabbages he had planted at Split, they would not ask.']],
    voice: ['The world has now grown old, and does not abide in that strength in which it formerly stood.', 'Cyprian, bishop of Carthage, about AD 252, translated by Ernest Wallis'],
    age: [['A list of every price', 'The edict of 301 set limits for more than a thousand items, from a haircut to a lion. As an attempt to control an economy it failed. As a photograph of daily life it is priceless.'], ['Looking for a rescuer', 'Astrology, mystery cults, Mithras, the Unconquered Sun and the calm heights of Plotinus all gained followers. When the world was unsafe, more people went looking for another one.']],
    link: {then: 'Each emperor took a little silver out of the coin, and each step looked reasonable from inside.', now: 'Trust can be thinned in the same way. A feed with a little less truth in it every year still looks like news, until the day when nobody will accept it.', next: 'Civilizations may be most fragile just when their problems start to feed each other. If the galaxy is quiet, some scientists wonder whether this is why. It is only a guess.'},
    since: 'Ice cores, tree rings and pollen now suggest that the climate became less stable in the third century, after a long mild spell. Some historians give disease and climate a leading part in Rome’s decline. Others answer that the evidence is patchy, and that politics decided who could recover.',
    quiz: {q: 'Why did prices rise in the third century?', o: ['Merchants became greedier', 'Coins held less and less silver, so people wanted more of them', 'The harvest failed every year'], a: 1, why: 'The number on the coin stayed the same. The promise behind it did not.'},
  },
  {
    id: 'constantine', short: 'Constantine', title: 'The emperor and the bishop',
    durant: 'Book V, chapter XXX, and the epilogue', dates: 'AD 306 to 337', field: '#682a8a', ink: '#fff',
    lead: 'A general who worshipped the sun won a battle under a Christian sign. Within a lifetime the hunted faith was sitting beside the throne, and Durant could close his book with a question. Why did Rome fall?',
    body: `
      <h3>The bridge</h3>
      <p>In 312, outside Rome, Constantine beat his rival at the Milvian Bridge. His biographer says that he had seen a cross of light in the sky. The next year he and his colleague Licinius agreed that everyone might follow the religion he preferred. Durant asks whether it was faith or policy, and suspects a good politician who came to believe.</p>
      <h3>One creed, one city</h3>
      <p>Bishops quarrelled over how exactly the Son was related to the Father. Constantine wanted unity, and in 325 he called them together at Nicaea, paid their travel costs and pressed for an agreement. Then he moved the capital to Byzantium, a harbour between two continents, and it carried his name for sixteen centuries.</p>
      <h3>Christ and Caesar</h3>
      <p>Durant had built his volume towards this meeting. Caesar hoped to change people by changing institutions, he says, and Christ to change institutions by changing people. Each won something from the other. The Church received Rome’s law, roads and dignity, and also its taste for power.</p>
      <h3>Why it fell</h3>
      <p>In the epilogue he weighs the reasons. Population declined, the soil was tired, trade failed, taxes crushed the towns, the army became foreign and the rich stopped serving. He rejects the idea that Christianity did it. His conclusion is that Rome had decayed from within long before anyone broke in from outside, and that its fall was a slow change into something else.</p>`,
    scenes: [{id: 'causes', title: 'Why did Rome fall?', intro: 'A German scholar once counted two hundred and ten explanations. Here are ten serious ones. Choose up to four and press on the bridge. See what your choice can explain, and who would argue with you.'}],
    moments: [['312', 'The Milvian Bridge'], ['313', 'Freedom of worship is agreed at Milan'], ['325', 'The council of Nicaea'], ['330', 'Constantinople is dedicated'], ['337', 'Constantine is baptized and dies'], ['476', 'The last emperor in the west is dismissed']],
    people: [['Constantine', 'He ended the persecutions and had his own wife and son killed. He put off his baptism until he was dying, perhaps because he knew what there was to wash.'], ['Helena', 'An innkeeper’s daughter, it was said, who became empress and, near eighty, a pilgrim to Jerusalem.'], ['Arius', 'A priest of Alexandria who taught that the Son had a beginning, and set the idea to popular tunes. Nicaea condemned him. The argument went on for generations.']],
    voice: ['The Christians and all others should have liberty to follow that mode of religion which to each of them appeared best.', 'The agreement of Milan, AD 313, in Lactantius, translated by William Fletcher'],
    age: [['The new capital', 'Walls, cisterns, a harbour chain and a library: Constantinople was a machine for keeping things. It kept Roman law and Greek books for a thousand years after Rome lost them.'], ['Power and conscience', 'A faith that had asked the state only for tolerance now had the state’s ear. Before the century was out, other religions were being forbidden. Those who ask for freedom need to remember it later.']],
    link: {then: 'An empire took up a set of values it had once punished, and each of them changed the other.', now: 'People speak of giving human values to powerful machines. Rome’s experience is a caution, for the values are also altered by the power they are joined to.', next: 'The council of Nicaea argued about one Greek word. If a message ever comes, expect humanity to divide over its meaning before it has finished translating it.'},
    since: 'Since the 1970s many scholars have preferred to speak of a transformation of the Roman world. Others, working from pottery, house sizes and cattle bones, answer that in much of the west ordinary comfort really did collapse. In 2025 churches marked 1,700 years since Nicaea, where the number of bishops is still debated, with estimates from about 200 to 318.',
    quiz: {q: 'What did Durant conclude about the fall of Rome?', o: ['Barbarians destroyed a healthy empire', 'Christianity was to blame', 'It had weakened from within before it was broken from outside'], a: 2, why: 'He thought that the invasions were a result as much as a cause. Later scholars still argue about the balance.'},
  },
  {
    id: 'beyond', short: 'Servants with power', title: 'Lend me the state for six months',
    durant: '', beyond: 'Our own continuation. Durant did not write this chapter.', dates: 'Rome, 2026 and after', field: '#1a1147', ink: '#fff',
    lead: 'Rome knew that some jobs are too urgent for a committee. It also learned what happens when the emergency never ends. Now that we are building servants stronger than any dictator, its paperwork is worth another look.',
    body: `
      <h3>A power with an end date</h3>
      <p>The Roman dictator was named for one task. His term was six months at most, or until the job was done. For about three centuries every holder gave the power back. Then Sulla took it with no limit, Caesar took it for life, and the office was abolished too late to matter. The rules had not failed. They had been waived.</p>
      <h3>Who guards the guards?</h3>
      <p>Juvenal asked it as a joke about locking up a wife. It has become the serious question of every system of control. As of December 2026 superintelligence has not been built. AI agents that plan, write software and use tools for hours are in daily use, and their makers disagree about how fast they will improve. Rome’s answers are dull and good: a narrow task, a time limit, a colleague with a veto, and an audit when it is over.</p>
      <h3>A trip to the Moon</h3>
      <p>In the second century Lucian of Samosata wrote a voyage to the Moon to make fun of writers who invent things and call them true. His sailors are lifted by a whirlwind, and find people who drink air and keep their eyes in a pocket. There is a mirror over a well that shows every city on Earth. He warns his readers that all of it is a lie. Few machines that write are so polite.</p>
      <h3>What the ruins say</h3>
      <p>Rome lasted because it could absorb strangers, repair its walls and admit new citizens. It declined when it could no longer hand over power peacefully or tell the truth about its money. Those are not predictions about us. They are questions, and we are early enough to answer them.</p>`,
    scenes: [
      {id: 'grant', title: 'Write the terms of power', intro: 'Before the crisis starts, decide the limits. Then choose who receives the power, and let events run. The Roman cases follow the historical accounts. The AI case is an imagined example.'},
      {id: 'moon', title: 'Lucian’s voyage to the Moon', intro: 'Sail off the edge of the map with the first space travellers in fiction. Afterwards, sort what a satirist invented from what telescopes and probes have found.'}],
    moments: [['458 BC', 'Cincinnatus gives power back'], ['44 BC', 'Caesar is made dictator for life'], ['About AD 165', 'Lucian sends a ship to the Moon'], ['1969', 'People walk on the Moon'], ['1995', 'A planet is found around a star like the Sun'], ['2026', 'AI agents work for hours with little supervision']],
    people: [['Lucian of Samosata', 'A Syrian who learned Greek at school and used it better than the Greeks. He trusted laughter to do what preaching could not.'], ['Juvenal', 'Rome’s angriest poet. Bread and circuses is his phrase, and so is a healthy mind in a healthy body.'], ['Cincinnatus, again', 'George Washington was compared with him for going home. The city of Cincinnati carries the name of a man who is famous for leaving office.']],
    voice: ['I now make the only true statement you are to expect, that I am a liar.', 'Lucian, A True Story, translated by H. W. and F. G. Fowler'],
    age: [['The audit', 'A Roman governor could be put on trial when his term ended. The law came first and the courage to use it came less often. Records, an end date and a judge make a complete tool only when all three are present.'], ['Wonder without credulity', 'Seneca studied comets and expected later ages to understand them. Lucian laughed at every tall tale. A good listener to the sky needs both of them in the room.']],
    link: {then: 'Rome gave great powers to people it trusted, and wrote down when they must end.', now: 'We can still write the terms before the handover. Narrow, timed, watched and reversible: four plain words that Rome paid for.', next: 'Any civilization that travels between the stars has survived its own Caesars. If we ever meet one, the most useful thing to ask may be how.'},
    quiz: {q: 'Which limits did the early Roman dictatorship have?', o: ['None at all', 'One task, and at most six months', 'The approval of the Greek cities'], a: 1, why: 'For three hundred years it worked. It stopped working when an exception was made for someone impressive.'},
  },
  ],
  sources: [
    ['Will Durant, Caesar and Christ, chapter list', 'https://erenow.org/ancient/durantromecaesar/'],
    ['Posth and others, The origin and legacy of the Etruscans, Science Advances 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8462907'],
    ['The Liver of Piacenza', 'https://en.wikipedia.org/wiki/Liver_of_Piacenza'],
    ['Cicero, On Divination, Loeb edition of 1923', 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cicero/de_Divinatione/home.html'],
    ['Polybius, Histories, translated by Evelyn Shuckburgh, 1889', 'https://www.columbia.edu/itc/religion/f2001/edit/docs/polybius.htm'],
    ['The centuriate assembly and its voting groups', 'https://en.wikipedia.org/wiki/Centuriate_assembly'],
    ['The battle of Cannae', 'https://www.worldhistory.org/battle-of-cannae/'],
    ['Ringbauer and others, Punic people were genetically diverse, Nature 2025', 'https://pubmed.ncbi.nlm.nih.gov/40269169/'],
    ['Plutarch, Tiberius Gracchus, the Dryden translation', 'https://classics.mit.edu/Plutarch/tiberius.html'],
    ['Suetonius, Lives of the Twelve Caesars, translated by Alexander Thomson', 'https://gutenberg.org/cache/epub/6386/pg6386-images.html'],
    ['The Roman calendar and the year of 445 days', 'https://penelope.uchicago.edu/~grout/encyclopaedia_Romana/calendar/romancalendar.html'],
    ['Lucretius, On the Nature of Things, translated by William Ellery Leonard', 'https://www.gutenberg.org/cache/epub/785/pg785-images.html'],
    ['The Deeds of the Divine Augustus, translated by F. W. Shipley', 'https://lexundria.com/aug_anc/34/ship'],
    ['Google DeepMind, Aeneas and the Latin inscriptions, 2025', 'https://deepmind.google/discover/blog/aeneas-transforms-how-historians-connect-the-past/'],
    ['Tacitus, Annals, translated by Church and Brodribb', 'https://classics.mit.edu/Tacitus/annals.mb.txt'],
    ['Saleh, Statistical reliability analysis for a most dangerous occupation: Roman emperor, 2019', 'https://www.nature.com/articles/s41599-019-0366-y'],
    ['De Soto and others, Itiner-e, a dataset of roads of the Roman Empire, 2025', 'https://www.sci.news/archaeology/roman-empire-road-system-map-14337.html'],
    ['Travel times by land and sea in antiquity', 'https://www.csun.edu/~hcfll004/travel2.html'],
    ['Lead pollution in Arctic ice and the Roman empire, 2025', 'https://www.eurekalert.org/news-releases/1069309'],
    ['MIT, Why was Roman concrete so durable? 2023', 'https://news.mit.edu/2023/roman-concrete-durability-lime-casts-0106'],
    ['MIT, A building site at Pompeii and Roman concrete, 2025', 'https://www.eurekalert.org/news-releases/1108725'],
    ['Frontinus, The Aqueducts of Rome, translated by Charles E. Bennett', 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Frontinus/De_Aquis/home.html'],
    ['The eruption of Vesuvius in AD 79', 'https://en.wikipedia.org/wiki/Vesuvius_eruption'],
    ['Pilli and others, Ancient DNA from the Pompeii casts, Current Biology 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11627482/'],
    ['The Digest of Justinian, translated by S. P. Scott', 'https://droitromain.univ-grenoble-alpes.fr/Anglica/D9_Scott.htm'],
    ['The Pantheon as a sundial', 'https://www.history.com/articles/pantheon-sundial'],
    ['Trade between Rome and India', 'https://en.wikipedia.org/wiki/Indo-Roman_trade'],
    ['Chinese accounts of Rome, including Hirth’s translations', 'https://jasoncolavito.com/chinese-accounts-of-rome.html'],
    ['Sources for the historicity of Jesus', 'https://en.wikipedia.org/wiki/Sources_for_the_historicity_of_Jesus'],
    ['Bart Ehrman on the rate of Christian growth', 'https://ehrmanblog.org/the-rate-of-christian-growth/'],
    ['The fineness of Roman silver coins', 'https://klio.uoregon.edu/maps/re/debasement2.htm'],
    ['Cyprian, Address to Demetrianus, translated by Ernest Wallis', 'https://ccel.org/ccel/schaff/anf05/anf05.iv.v.v.html'],
    ['Lactantius, On the Deaths of the Persecutors, translated by William Fletcher', 'https://bkv.unifr.ch/works/cpl-91/versions/of-the-manner-in-which-the-persecutors-died/divisions/49/'],
    ['How many bishops were at Nicaea?', 'https://aleteia.org/2025/05/20/how-many-bishops-were-at-the-council-of-nicaea/'],
    ['Lucian, A True Story, translated by H. W. and F. G. Fowler', 'https://fgh.perseids.org/read/greekLit/tlg0062/tlg012/perseus-eng4/1.1-1.20'],
    ['Narration voice: Kokoro-82M, an open model (Apache 2.0)', 'https://github.com/hexgrad/kokoro'],
    ['Instrument recordings: MuseScore General (MIT) and Versilian Studios Chamber Orchestra 2 Community Edition (CC0)', 'https://github.com/sgossner/VSCO-2-CE'],
  ],
};
