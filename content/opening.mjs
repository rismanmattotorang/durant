// The days before the library opens, and the letter that opens with it.
// Each night: [date, question, a few lines to think about, link, link text]. A night shows its question from that date on.
export const nights = [
  ['2026-12-29', 'If the library burned, which one book would you carry out?', 'Most of what the Greeks wrote is gone. We can read what somebody, in some cold room, thought worth copying once more.', 'book-2/#heritage', 'How Greece survived'],
  ['2026-12-30', 'Who carried the water?', 'In the finest hour of Athens most of the people in the city could not vote. Look at any great age, and ask who is missing from the picture.', 'book-2/#pericles', 'The people rule, or some of them'],
  ['2026-12-31', 'What will you carry over midnight, and what will you leave behind?', 'France once started the calendar again at the year one. It lasted about twelve years. People went on having birthdays.', 'book-11/#yearone', 'Start the clock again'],
];
// `open` and `rest` are filled in by the build, for example “Twelve” and “Three”.
export const letter = (open, rest) => [
  'Dear reader,',
  'Five thousand years ago somebody in Sumer pressed a reed into wet clay, so that a count of sheep would outlast a conversation. You are reading this by the same trick.',
  'We have walked a long way since then. There were walls that no army could break, and children play on them now. There were truths that people were burned for, and we teach them at school. Nothing good came down to us by itself. Somebody copied it, somebody taught it, and somebody argued for it when that was dangerous.',
  'We count this as the first morning of a new era. Everything behind it is the story, and you can read it here. Historians will decide whether we were right about the date.',
  'Now we are making something that reads and writes as well. We do not know what it will become. The people at Rainhill did not know either, when the kettle outran the horse. So be curious, and be kind. Ask who pays. Check the source. And when you have learned something, hand it on.',
  rest ? `${open} books are open. ${rest} are still being written, and the last of them ends with us.` : 'All fifteen books are open, and the last of them ends with us.',
  'Happy New Year.',
];
