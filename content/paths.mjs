// Ideas that run through several books. Each stop is [book, chapter id, what happens to the idea there].
// Stops in books that are not open yet are left out by the build, so future stops can be added early.
export const paths = [
  {id: 'rules', title: 'Who makes the rules?', intro: 'From a king’s stone to rules for machines.', stops: [
    [1, 'babylon', 'Hammurabi writes the law down, and prices people by rank.'],
    [1, 'persia', 'Inspectors check the governors of an empire.'],
    [2, 'athens', 'A lottery fills the courts, so nobody can buy them.'],
    [2, 'pericles', 'The people rule. Most people are not counted.'],
    [3, 'republic', 'Two consuls can stop each other, for one year at a time.'],
    [3, 'law', 'Jurists argue one case until a rule comes out.'],
    [1, 'ai', 'We ask who may inspect a decision made by software.']]},
  {id: 'words', title: 'How words outlive us', intro: 'Every new way to store a sentence changed who held power.', stops: [
    [1, 'sumer', 'Marks for sheep and barley turn into writing.'],
    [1, 'alphabet', 'Two dozen signs replace hundreds.'],
    [2, 'homer', 'Rhythm carries a long poem without any writing.'],
    [2, 'alexandria', 'One city tries to own every book.'],
    [3, 'caesar', 'A general hides his words by moving every letter three places.'],
    [3, 'church', 'Letters and bound pages hold a scattered movement together.'],
    [2, 'heritage', 'Copyists decide what we can still read.']]},
  {id: 'sky', title: 'Reading the sky', intro: 'The same lights, read as gods, then numbers, then neighbours.', stops: [
    [1, 'egypt', 'A calendar grows out of the river and the stars.'],
    [1, 'babylon', 'Priests turn omens into tables.'],
    [2, 'ionia', 'Someone explains the sky without a god.'],
    [2, 'alexandria', 'A shadow gives the size of the Earth.'],
    [3, 'lucretius', 'A poet sees worlds without number, made of falling atoms.'],
    [3, 'beyond', 'A satirist sends a ship to the Moon.'],
    [1, 'contact', 'We listen for somebody else.']]},
  {id: 'belief', title: 'What is worth believing', intro: 'Prophets, sages and doubters, and where science and spirit parted.', stops: [
    [1, 'judea', 'Prophets tell kings that justice matters more than sacrifice.'],
    [1, 'india', 'The Buddha looks inward for the cause of suffering.'],
    [2, 'gods', 'Gods with human tempers unite a quarrelsome people.'],
    [2, 'socrates', 'One man asks what the words mean, and dies for it.'],
    [3, 'jesus', 'A teacher in Galilee tells people to love their enemies.'],
    [3, 'constantine', 'A hunted faith sits down beside the throne.'],
    [1, 'spirit', 'Two ways of knowing split, and still talk.']]},
  {id: 'machines', title: 'Servants of bronze and silicon', intro: 'People imagined thinking machines long before they could build one.', stops: [
    [1, 'tools', 'Twelve tools, what they gave and what they cost.'],
    [2, 'alexandria', 'Bronze gears work out the moon.'],
    [2, 'beyond', 'Talos guards Crete. Who guards Talos?'],
    [3, 'stone', 'Concrete and arches put water and crowds where Rome wants them.'],
    [3, 'beyond', 'Power is lent for one task, with an end date.'],
    [1, 'ai', 'The question stops being a myth.']]},
  {id: 'empires', title: 'When strangers meet', intro: 'Conquest, trade and curiosity, as practice for a larger meeting.', stops: [
    [1, 'persia', 'Roads and riders hold dozens of peoples together.'],
    [2, 'freedom', 'Small cities refuse an empire.'],
    [2, 'alexander', 'Conquest spreads a language further than an army.'],
    [3, 'silk', 'Rome and China trade for centuries and never meet.'],
    [1, 'japan', 'A country borrows what it likes and stays itself.'],
    [1, 'contact', 'Agree on what to say before anyone calls.']]},
];
