<p align="center"><img src="icon.svg" width="96" alt="Rigged icon: a ballot with a red cross going into a box"></p>

<h1 align="center">Rigged</h1>

<p align="center">Get a terrible man elected without getting caught.<br>
A dark comedy about winning elections the wrong way.</p>

<p align="center"><a href="https://yaqzans.github.io/rigged/"><b>Play it in your browser</b></a><br>
Free, on a phone or a computer. Nothing to install, no account.</p>

<p align="center"><a href="https://yaqzans.github.io/rigged/"><img src="docs/demo.webp" width="860" alt="Demo: choosing a country in the back room, buying votes, the weekly newspaper, election night, and getting past the investigators"></a></p>

## What it is

You are **Adder**. You fix elections and make the dirty deals, so other people's hands stay clean. Your client is **Bolo Grist**, who wants to be
president. Nobody likes him, and his rival **Ada Lind** is good at everything.

You have seven weeks. Buying votes and moving borders makes winning easy. Then the investigators ask how he did it, and
if there is too much doubt, the result is thrown out. So the best win is a small, boring, believable one.

<p align="center">
<img src="docs/shots/map.png" width="49%" alt="The map in week 2, with one border already moved and the tricks you can use in a district">
<img src="docs/shots/public.png" width="49%" alt="Grist in public, next to a cow he has insulted">
<img src="docs/shots/deal.png" width="49%" alt="Adder across the table from a pop star who believes in Grist from the moment the money lands">
<img src="docs/shots/verdict.png" width="49%" alt="The investigators read out what they found, and Adder has an excuse for it">
<img src="docs/shots/end.png" width="49%" alt="Elected, with new rumours about Adder">
<img src="docs/shots/case.png" width="49%" alt="Working for Nell: a district where the result jumped far above the polls">
</p>

## How to play

1. **Pick a district** on the map. You get two moves a week, and the palest districts are the closest.
2. **Choose a trick.** The button says what it wins you, what it costs and how much doubt it adds.
3. **Watch Nell Quill.** She's a reporter, she visits a new district every week, and cheating in front of her counts double.
4. **Make the deals.** Most weeks bring a problem. Grist handles the ones in daylight, like the cow he insulted. You handle
   the ones at night, like the man with the bag. Pay, refuse, or haggle and risk them walking out and talking.
5. **Call in favours.** Anybody you paid in full owes you one. Use it when it hurts least.
6. **Count the votes.** On election night you can still stuff a ballot box or lose a van.
7. **Face the investigators.** If the doubt stays under 100, he's in. The less doubt, the more stars.

## Five countries, five voting laws

Win one to open the next. What works in one country gets you caught in another.

| Country | How to win | The catch |
|---|---|---|
| **Brovenia** | 7 of the 12 districts | Big wins in the wrong places are wasted |
| **Pellaria** | More than half of all votes | Districts don't matter, so big cities count most |
| **Voltania** | 13 of 24 points | A city is worth 3 points, a town 2, a farm 1 |
| **Scholia** | More than half, but graduates count 3 times | Graduates don't like Grist |
| **Obligia** | 7 of the 12 districts, and everybody must vote | Missing or extra voters stand out |

## More ways to play

- **Work for Nell.** Somebody else rigged an election. Compare the results with the polls and the turnout, ask around, and
  accuse them before you run out of days.
- **Send it to a friend.** When you get away with it, copy a link. Your friend gets your exact election and has to work
  out what you did.
- **Daily challenge.** One new map a day, the same for everyone.
- **Rumours.** Nobody knows who Adder is. There are 12 stories about him, and each one starts with something you pulled off.
- **An ending.** Win all five countries and somebody finally asks about you.
- **Easy, Normal and Hard**, with up to three stars for each country.

It works on phones too, and your progress is saved in your browser.

<p align="center">
<img src="docs/shots/phone-home.png" width="200" alt="The back room on a phone">
<img src="docs/shots/phone-map.png" width="200" alt="Choosing a trick on a phone">
<img src="docs/shots/phone-public.png" width="200" alt="Grist and the cow on a phone">
<img src="docs/shots/phone-deal.png" width="200" alt="A meeting with a man and his bag, on a phone">
</p>

## Run it yourself

Plain HTML, CSS and JavaScript, with no build step and nothing to install. Download the code and open `index.html`.

| | |
|---|---|
| `js/engine.js` | The rules: countries, tricks, polls, doubt, deals, favours and links |
| `js/bot.js` | A bot that rigs elections well. It makes Nell's cases and tests the balance |
| `js/detective.js` | The rules for working for Nell |
| `js/words.js` | Every headline, dilemma and remark |
| `js/art.js`, `js/room.js` | The faces, the maps, the back room and every scene, all drawn in code |
| `js/parts.js` | Saving, sound and other shared pieces |
| `js/campaign.js`, `js/investigator.js`, `js/menu.js` | The screens |
| `check/` | The balance tests below |

An election is a starting number and a list of moves, so a whole one fits in a link of about 75 letters and plays back
exactly the same.

## How it's balanced

Bots play hundreds of elections, so the numbers aren't guesses. With [Node](https://nodejs.org):

```
node check/bots.js              how often each strategy wins, in every country
node check/hunt.js scholia      searches for a strategy that beats the game
node check/cases.js             can Nell's cases be solved?
```

On Normal, the best strategies found win 6 or 7 times out of 10. No single trick is enough on its own, an honest campaign
nearly always loses, and random clicking almost never wins. If you find something that always works, please
[open an issue](https://github.com/yaqzans/rigged/issues).

## Licence

[MIT](LICENSE). All people, countries and ducks are made up.
