# Rigged

[![Kalo Adder and his snake at a desk in a shady back room, with five countries pinned to a board](docs/rigged.png)](https://yaqzans.github.io/rigged/)

**[Play it here](https://yaqzans.github.io/rigged/)**, on a phone or a computer. Nothing to install.

You are Kalo Adder. You fix elections, and people say you're a snake. Your client, Bolo Grist, wants to be president, and nobody likes him. You have seven weeks to get him elected. Buy votes, scare people off, move a border, buy a TV station. Winning is easy. The hard part comes after, when the investigators ask how he did it.

![The map in the middle of a campaign](docs/campaign.png)

- **Five countries.** Each one counts votes in its own way: by district, by total votes, by points, with graduates counting three times, or with everybody forced to vote. What works in one gets you caught in the next.
- **Nell Quill.** She's a reporter, she visits a new district every week, and cheating in front of her counts double.
- **Switch sides.** Work for Nell and find out how somebody else rigged an election.
- **Send it to a friend.** When you get away with it, copy a link. Your friend gets your election and has to work out what you did.
- **Daily challenge.** One new map a day, the same for everyone, so you can compare with friends.

All people, countries and ducks are made up.

## How it's made

Plain HTML, CSS and JavaScript, with no build step. Open `index.html` and it runs.

An election is a starting number and a list of moves, so a whole one fits in a link and plays back exactly the same.

The balance is tested with bots instead of guesses:

```
node check/bots.js      # how often different strategies win
node check/hunt.js scholia   # searches for a strategy that beats the game
node check/cases.js     # can the investigator's cases be solved?
```

On normal, the best strategy I could find wins 6 or 7 times out of 10, no single trick wins alone, and random clicking almost never does.
