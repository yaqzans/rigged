<p align="center"><img src="icon.svg" width="96" alt="Rigged icon: a ballot with a red cross going into a box"></p>

<h1 align="center">Rigged</h1>

<p align="center">Get a terrible man elected without getting caught.<br>
A dark comedy about winning elections the wrong way.</p>

<p align="center"><a href="https://yaqzans.github.io/rigged/"><b>Play it in your browser</b></a><br>
Free, on a phone or a computer. Nothing to install, no account.</p>

<p align="center"><a href="https://yaqzans.github.io/rigged/"><img src="docs/demo.webp" width="860" alt="Demo: choosing a country in the back room, buying votes, the weekly newspaper, election night, and getting past the investigators"></a></p>

## What it is

You are **Adder**. You fix elections and make the dirty deals, so other people's hands stay clean. Your client is **Bolo
Grist**, who wants to be president. Nobody likes him, and his rival **Ada Lind** is good at everything.

You have seven weeks. Buying votes, moving borders and blaming people makes winning easy. Then the investigators ask how he
did it, and if there is too much doubt, the result is thrown out. So the best win is a small, boring, believable one.

<p align="center">
<img src="docs/shots/map.png" width="49%" alt="Dividing the country: blame a made-up minority, accuse Lind of what you did, or start a culture war, while the UN is concerned">
<img src="docs/shots/offer.png" width="49%" alt="Murkovia offers money, because it loves democracy and would like to buy one">
<img src="docs/shots/riot.png" width="49%" alt="A riot, and three ways to answer it: blame Lind, blame the Hummers, or ask for calm">
<img src="docs/shots/pagetwo.png" width="49%" alt="Page 2 of the Daily Lantern: Government to fix potholes by renaming them">
<img src="docs/shots/local.png" width="49%" alt="Adder and Magda Volt, who owns all the electricity">
<img src="docs/shots/caught.png" width="49%" alt="Caught, and about to tell the investigator who was on the island">
<img src="docs/shots/end.png" width="49%" alt="Elected, with the new laws the people's president promised to others">
<img src="docs/shots/case.png" width="49%" alt="Working for Nell: a district where the result jumped far above the polls">
</p>

## How to play

1. **Pick a district** on the map, or something for the whole country. You get three moves a week.
2. **Choose a trick.** The button says what it wins you, what it costs, and how much doubt and anger it adds.
3. **Watch Nell Quill.** She's a reporter. She goes where the evidence is, and she follows the money. Three pages in her
   notebook make a front page.
4. **Make the deals.** Grist handles the problems in daylight, like the cow he insulted. You handle the ones at night, like the
   man with the bag. Pay, refuse, or haggle and risk it.
5. **Call in favours.** Anybody you paid in full owes you one.
6. **Count the votes.** On election night you can still stuff a ballot box or lose a van.
7. **Face the investigators.** If the doubt stays under 100, he's in. The less doubt, the more stars.
8. **Or get caught.** You still choose how it ends. Say nothing, sell your story, run for president, or tell them everything
   about your friends abroad. None of it saves you.

## What you can do

- **Media.** Buy a TV station, hire a troll farm, invent a scandal, and reframe the news when it's about you.
- **Divide.** Blame a minority that doesn't exist, start a war about soup, and accuse Lind of exactly what you just did. It
  works. It also makes the country angry, riots start around 50, and at 100 there is nothing left to win.
- **Money.** Sell caps, sell dinners, sell a law. That's legal. The coin and the charity aren't.
- **Friends abroad.** Murkovia would love to help. Say yes and you do what they ask. Say no, and somebody invites Grist to
  a private island with very good cameras. You decide if he goes.
- **The paper.** The Daily Lantern has a page 2, with real problems, terrible opinions and small adverts.
- **Everybody else.** Voters have something to say, the ticker never stops, and there's a duck. Poke things.
- **The UN** is watching.

## Five countries, five voting laws

Win one to open the next. What works in one country gets you caught in another, and in each one there's somebody worth knowing.

| Country | How to win | The catch | Who to know |
|---|---|---|---|
| **Brovenia** | 7 of the 12 districts | Big wins in the wrong places are wasted | Granny Pim, 94, counts every vote by hand |
| **Pellaria** | More than half of all votes | Districts don't matter, so big cities count most | Otto Brakes, Head of Trains |
| **Voltania** | 13 of 24 points | A city is worth 3 points, a town 2, a farm 1 | Magda Volt, owns all the electricity |
| **Scholia** | More than half, but graduates count 3 times | Graduates don't like Grist | Professor Quibble, sells degrees |
| **Obligia** | 7 of the 12 districts, and everybody must vote | Missing or extra voters stand out | Officer Must, makes sure you're free |

## More ways to play

- **Work for Nell.** Somebody else rigged an election. Compare the results with the polls and the turnout, ask around, and
  accuse them before you run out of days.
- **Send it to a friend.** When you get away with it, copy a link. Your friend gets your exact election and has to work
  out what you did.
- **Daily challenge.** One new map a day, the same for everyone, so you can compare with friends.
- **Rumours.** Nobody knows who Adder is. There are 19 stories about him, and each one starts with something you pulled off.
- **13 ways to end it**, for when you're caught, or when Lind simply wins. And one more, for winning all five countries.
- **Easy, Normal and Hard**, with up to three stars for each country.

It works on phones and in full screen, and your progress is saved in your browser.

<p align="center">
<img src="docs/shots/phone-home.png" width="200" alt="The back room on a phone">
<img src="docs/shots/phone-map.png" width="200" alt="The map on a phone, with anger and Nell's notebook above it">
<img src="docs/shots/phone-offer.png" width="200" alt="Murkovia's offer on a phone">
<img src="docs/shots/phone-caught.png" width="200" alt="Being questioned, on a phone">
</p>

## Run it yourself

Plain HTML, CSS and JavaScript, with no build step and nothing to install. Download the code and open `index.html`.

| | |
|---|---|
| `js/engine.js` | The rules: countries, tricks, polls, doubt, anger, deals and links |
| `js/bot.js` | A bot that rigs elections well. It makes Nell's cases and tests the balance |
| `js/detective.js` | The rules for working for Nell |
| `js/words.js` | Every headline, dilemma and remark |
| `js/art.js`, `js/room.js` | The faces, the maps, the back room and every scene, all drawn in code |
| `js/parts.js` | Saving, sound and other shared pieces |
| `js/campaign.js`, `js/investigator.js`, `js/menu.js` | The screens |
| `check/` | The balance tests below, and `check/browser/`, which plays the game in a real browser |
| `trailer/` | [The trailer](https://yaqzans.github.io/rigged/trailer/trailer.mp4), drawn with the game's own art, and the code that makes it |

An election is a starting number and a list of moves, so a whole one fits in a link of about 100 letters and plays back
exactly the same.

## How it's balanced

Bots play hundreds of elections, so the numbers aren't guesses. With [Node](https://nodejs.org):

```
node check/bots.js              how often each strategy wins, in every country
node check/hunt.js scholia      searches for a strategy that beats the game
node check/cases.js             can Nell's cases be solved?
node check/fuzz.js              random moves, looking for anything that breaks
node check/browser/all.mjs      taps, keyboard, saves and links in a hidden Edge window (Windows)
```

On Normal, the best strategies found win about half the time, and 6 or 7 times out of 10 at most. An honest campaign nearly
always loses, and random clicking almost never wins. If you find something that always works, please
[open an issue](https://github.com/yaqzans/rigged/issues).

## Licence

[MIT](LICENSE). All people, countries, minorities and ducks are made up. The hypocrisy isn't.
