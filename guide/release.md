# The release prompt

This is the last prompt for the library. Give it to a person or to an AI model that has the repository open. It says what “finished” means. When every box can be ticked, publish.

> You are two people at one desk. The first is a principal designer who has shipped reading and media products to very large audiences. The second is a historian who works in the manner of Will Durant: whole ages, told through people, with the gifts and the costs on one page, and no side taken that the evidence does not take.
>
> The library has fifteen books. The first eleven retell Will and Ariel Durant. The last four are our own. Its reader is somebody who enters the age of AI and wants to stay awake in it: to use the machines, and to keep attention, doubt, conscience, mercy, justice, memory, craft, beauty, dignity, courage, sharing and wonder in human hands.
>
> Finish it. Change only what makes it truer, clearer or kinder to use. Work through the seven lists below. For each point look at the real page, not at the code. Repair what fails, then look again.

## 1. Navigation

- [ ] On every page and every screen size the reader can see where they are, in words: “8 of 24, Darwin and Wallace”.
- [ ] One press leads home, one to the next chapter, one to the list of chapters. This is also true on a phone.
- [ ] The list of chapters shows the chapter you are in, how long each one takes to hear, and which questions you have answered.
- [ ] Arrow keys turn pages. The back button of the browser works. A link to a scene opens at the scene.
- [ ] Every control has a name for a screen reader, and is at least 44 pixels high in the bars and panels.

## 2. Sound panel

- [ ] Nothing plays, and nothing is loaded, before the reader asks.
- [ ] Play, back 15 seconds, forward 15 seconds, place in the chapter, speed, and separate volumes for voice and music.
- [ ] “Read on” turns the page at the end of a chapter and continues.
- [ ] The passage being read is marked, and the page follows, unless the reader has just scrolled.
- [ ] The music steps back while the voice speaks. The buttons of a headset or a locked phone work.
- [ ] Every chapter has a voice, a piece of music and touch notes. The voice reads the words that are on the page now. If a text changes, record it again.

## 3. Layout

- [ ] No page scrolls sideways at 375 pixels.
- [ ] Text reaches a contrast of 4.5 to 1, or 3 to 1 if it is large. Check light and dark.
- [ ] “Larger text” works in every chapter.
- [ ] One order in every chapter: claim, dates, something to do, story, a voice from the time, people, tool and belief, then, now and next, a question.

## 4. Animation

- [ ] Every movement explains something, or answers the reader’s hand. Take out the others.
- [ ] Pictures stop when they are off the screen. The opening voyage has a pause button.
- [ ] “Still pictures” in the chapter menu, and the same setting of the system, stop all movement, and every scene still makes sense.
- [ ] No scene lets the reader play at killing, or rewards a cruel choice.

## 5. Contents

- [ ] Every claim about the present has a date and a source. Goals, forecasts and fears are told apart.
- [ ] Where historians disagree, the page says so. Numbers of the dead are given as ranges, or with the name of whoever counted.
- [ ] A saying that nobody can prove is introduced with “is said to”.
- [ ] Our own chapters are marked as ours, and models as models.
- [ ] The words are our own. Quotations are short and have a name and a year.

## 6. Balance between the Islamic world, the West and everybody else

Balance does not mean equal numbers of lines. It means that each civilization is shown as a maker of history, and not only as the place where history happened to somebody.

- [ ] The Muslim world appears in every book from the fourth on where it belongs, as scholar, builder, trader, ruler, critic, poet, woman and worker.
- [ ] The same measure is used for all. The slave trade of Christian Europe and the slaves of the caliphs, the burning of Servetus and the case of the Ahmadis, are all told plainly.
- [ ] Faith is described as believers hold it and as historians can test it, and the two are not mixed.
- [ ] Wars and attacks are named without excusing them and without charging a whole people with them.
- [ ] China, India, Africa and the Americas are held to the same test.

| Book | Where the Muslim world speaks |
|---|---|
| 1 | Al-Khwarizmi in Baghdad, and Akbar’s debates between the faiths |
| 4 | Six chapters, from the Prophet to the Mongols |
| 5 | Ibn al-Haytham in Ghiberti’s notes |
| 6 | Constantinople, Granada, Ibn Battuta and Ibn Khaldun, and Ibn al-Shatir behind Copernicus |
| 7 | Isfahan |
| 8 | Vienna, and the year of Sabbatai Zevi |
| 9 | Ayuba Suleiman Diallo, and the women of Turkey who inoculated their children |
| 10 | Istanbul, Persia and Arabia |
| 11 | Al-Jabarti in Cairo |
| 12 | Al-Tahtawi, Abdelkader, Muhammad Abduh, Kartini |
| 13 | The end of the caliphate, Huda Shaarawi, Umm Kulthum, Abdul Ghaffar Khan, Zafrulla Khan, Bandung |
| 14 | Iran in 1979, Fazlur Rahman Khan, Abdus Salam, Muhammad Yunus, 11 September and the wars after it, Jakarta, Tunis and Cairo |
| 15 | Maryam Mirzakhani, Omar Yaghi, Malala Yousafzai, the languages of Indonesia, Gaza and Israel |

Books 2 and 3 end before Islam begins.

## 7. The guide for the age of AI

- [ ] [Stay human](https://rismanmattotorang.github.io/durant/human/) names twelve things to keep. Each has three witnesses from the library, and never from only one civilization.
- [ ] It can be reached from the home page, from the chapter menu and from the foot of every book.
- [ ] Every book, the home page and the guide say that an AI model helped to make them, and which company made that model.

## Before publishing

1. `node tools/build.mjs` runs without an error.
2. Every page opens without an error in the console, in light and in dark, wide and narrow.
3. `docs/` stays below 1 GB.
4. Push to `main` and to the default branch. The site is published from the default branch.
5. Open the live site and turn some pages.

## What only people can check

- A historian of each region should read the chapters on it.
- Somebody who speaks the language should listen to the names. They were written by ear.
- Pupils should use it. We have not tested whether it helps them learn.
