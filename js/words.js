// Everything people read. {p} is the district, {q} a second one, {c} the country.

const TITLES = {
  rally: "Hold a rally", buy: "Buy votes", scare: "Scare off Lind's voters", redraw: "Redraw the border", hush: "Clean up the evidence",
  tv: "Buy a TV station", poll: "Publish a fake poll", smear: "Smear Ada Lind", judge: "Befriend an investigator",
  stuff: "Stuff the ballot boxes", van: "Lose the ballot van",
  bots: "Hire a troll farm", scandal: "Invent a scandal", frame: "Reframe the news",
  scapegoat: "Blame {g}", accuse: "Accuse Lind of it", split: "Start a culture war",
  merch: "Sell caps", dinner: "Dinner for rich people", law: "Sell a law", coin: "Launch GristCoin", charity: "Open a charity",
  cake: "Bake Granny Pim a cake", trains: "Reroute the trains", blackout: "Turn off the cities", diplomas: "Buy everyone a degree", fines: "Fine the wrong people"
};

const COUNTRY = {
  brovenia: { law: "Win 7 of the 12 districts", twist: "The classic. Small wins in the right places beat big wins in the wrong ones.",
    win: "President Grist moves the capital to his garden.", lose: "Brovenia gets good schools and has to live with it." },
  pellaria: { law: "Win more than half of all votes", twist: "Districts don't matter here. A vote is a vote, so big cities count most.",
    win: "Grist thanks 'both of my voters' and declares a holiday named after himself.", lose: "Pellaria gets trains that arrive. People miss complaining." },
  voltania: { law: "Win 13 of 24 points", twist: "Cities are worth 3 points, towns 2 and farms 1. Even if nobody lives there.",
    win: "Grist abolishes points, as he cannot count them.", lose: "Voltania fixes the power grid. It turns out it was unplugged." },
  scholia: { law: "Win more than half, and graduates count 3 times", twist: "Graduates don't like Grist. Bought votes are cheap here because they hardly count.",
    win: "Grist awards himself nine degrees, one in swimming.", lose: "Scholia celebrates quietly, with footnotes." },
  obligia: { law: "Win 7 of the 12 districts, and everybody must vote", twist: "Turnout is always about 93%. Extra or missing voters stand out.",
    win: "Voting for Grist is now also compulsory.", lose: "Everyone in Obligia is legally required to be happy about it." }
};

const HEADLINES = {
  start: ["'I'm not a politician,' says man asking to be a politician", "Voters demand change, plan to vote the same way as last time", "Country that can't agree on pizza asked to choose a leader", "Rich man enters race to stand up to the rich"],
  rally: ["Grist defends free speech in {p}, takes no questions", "Grist promises {p} the past, but with better phones", "Grist kisses baby in {p}, votes to close baby's school", "'I'm just like you,' Grist tells {p}, and leaves by helicopter", "Crowd in {p} chants for freedom until told to stop", "Grist speaks in {p} for two hours, mostly about ducks"],
  buy: ["Grist condemns handouts, hands out toasters in {p}", "{p} voters say toasters won't influence them, hold toasters tighter", "'It's not a bribe, it's a thank you in advance,' {p} told", "{p} man finds money in his own letterbox, again", "Economists cannot explain {p}"],
  scare: ["'Everyone should vote,' says Grist. {p} asked not to", "{p} voters now need ID, two witnesses and a good reason", "{p} polling station moved for your convenience, to the sea", "Large men in {p} deny being large", "Polling station in {p} now shares a building with a bear"],
  redraw: ["{p} redrawn for historical reasons that began on Tuesday", "New {p} border follows the garden of one very loyal man", "New border in {p} looks like 'a sort of angry crab'", "Half a street in {p} wakes up in {q}"],
  hush: ["Grist promises transparency. {p} town hall removes its windows", "Witness in {p} wins a very long holiday", "Nobody in {p} remembers anything, says everybody in {p}", "Shredder sales up in {p}"],
  tv: ["New station promises both sides: Grist, and people who like Grist", "Channel 5 fires fact-checker for checking a fact", "Channel 5 replaces the news with 'Good Morning, Grist'", "'We only ask questions,' says channel that never waits for the answer"],
  poll: ["9 in 10 people agree with whoever holds the clipboard", "Grist trails in every poll, leads in the one he drew", "New survey asks: 'Grist, or are you wrong?'", "Pollster admits calling one house four hundred times"],
  smear: ["Lind changed her mind after learning something. Voters furious", "Lind accused of returning library books LATE", "Anonymous leaflet claims Lind is 'three owls'", "Lind has a plan. 'What is she hiding?' asks man without one"],
  judge: ["Judge says his friendship with Grist won't affect the verdict, which is already printed", "Chief investigator buys surprisingly nice yacht"],
  stuff: ["Dead voters in {p} turn out for Grist. 'They've nothing to lose,' says expert", "{p} runs out of voters, keeps voting", "Late ballots arrive in {p}, still warm"],
  van: ["Ballot van from {p} takes scenic route into lake", "Every vote counts, except the ones in the {p} van"],
  bots: ["Ordinary mum of three posts 900 times a day, in four languages", "'I'm a real local,' says account called RealLocal84712", "Trending: Grist. Also trending: Grist. Also: Grist"],
  scandal: ["Lind ate soup with a fork. Nation in shock", "Channel 5 gives nine hours to Lind's shoes, four seconds to the flood", "Lind refuses to deny thing we just made up"],
  frame: ["Report on Grist's money replaced by dog on skateboard", "Grist didn't lie, says Channel 5. He 'offered another option'", "Was it theft? Two people shout about it, and now nobody knows"],
  scapegoat: ["Grist blames {g} for rent, rain and his haircut", "{G} are taking our jobs, says man who has never had one", "Worried voters told to fear {g}. There are eleven of them", "'I have nothing against {g},' says man, for forty minutes"],
  accuse: { witnesses: "Grist, holding eleven toasters, accuses Lind of buying votes", videos: "'Scaring voters is wrong,' says Grist, through a very large man", map: "Grist outraged that somebody moved the border he moved", papers: "'She's owned by the rich,' says rich man who owns a TV station" },
  split: ["Is soup a drink? Country splits, rent goes up unnoticed", "Families torn apart over which way up a sandwich goes", "Both sides agree: the other side should be more open-minded"],
  merch: ["'Proudly made here' caps made somewhere else", "Grist sells freedom flags. No returns", "Man buys cap to show nobody tells him what to do"],
  dinner: ["Grist dines with nine owners of everything, to discuss the little guy", "Tickets to hear about poverty sell out at 5k each"],
  law: ["New law written by the company it was meant to stop", "It isn't bribery, it's lobbying. There's a form", "Rain now belongs to a company. Please pay before getting wet"],
  coin: ["GristCoin up 900%. Founder says it's about freedom", "GristCoin backed by something called 'vibes'"],
  charity: ["Children's charity has no children, lovely pool", "Grist gives generously to charity called Grist"],
  cake: ["Vote counter receives cake, finds it 'very persuasive'"], trains: ["City train to polling station now goes to the beach. Driver: 'It's nice there'"],
  blackout: ["Cities go dark during Lind's speech. Power company blames 'the dark'"], diplomas: ["Four thousand new doctors in one afternoon. None available for your knee"],
  fines: ["Freedom day: officers fine 2,000 for not being free enough"],
  crash: ["GristCoin now worth one button. Buyers blame each other", "GristCoin crashes. Founder unavailable, on boat"],
  riot: ["{p} riots. Channel 5 films one broken window for nine hours", "Police bring tank to {p} to help people relax", "Peaceful protest in {p} so peaceful nobody covers it, until a bin falls over"],
  caught: ["Reporter was standing right there in {p}", "'I can see you,' reporter tells Grist team in {p}", "Our reporter in {p} offered a toaster by mistake"],
  story: ["What is going on in {p}?", "{p} locals told not to talk, talk", "Our reporter opened a cupboard in {p}. Oh dear"],
  money: ["Our reporter was sent a bank statement. It has a lot of zeros", "Somebody paid for all this, and kept the receipt", "Lantern follows the money. The money starts walking faster"],
  front: ["WHO PAID FOR ALL THIS?", "WE COUNTED THE TOASTERS", "HE SAID HE DIDN'T. HERE HE IS DOING IT", "THREE PAGES OF THINGS THAT ARE NOT ALLOWED"],
  visit: ["Lind explains her plan in {p} and {q}. Voters ask for a shorter one with a villain", "Lind answers a question in {p}. Experts call it risky", "Lind tells the truth in {p} and {q}, apologises", "Lind visits {p} and {q}, fixes a bus. 'Boring,' says Channel 5", "Lind remembers everyone's name in {p}, then does it again in {q}"],
  home: ["Lind stays in to prove she is not three owls", "Lind loses week to argument about soup"],
  quiet: ["Rich man explains poverty to poor people, for 5k a ticket", "Local man has strong opinion on thing he heard about four minutes ago", "Woman who read the whole report asked to debate man who saw the cover", "Study finds people only believe studies they agree with. Critics don't believe it", "Office worker saves company millions, receives pizza", "Landlord wins award for house he has never been inside", "Homeless man moved out of park, so park can host dinner about homelessness", "Town bans book, then reads it to find out which parts", "Government report on wasted paper runs to 4,000 pages", "Private jet lands just in time for climate meeting", "'Nobody wants to work any more,' says man whose father gave him the company", "Tax is theft, says man driving on road", "Man who wants small government asks it to check what his neighbour is doing", "We must all save, says minister with two kitchens", "Phone company sorry for selling your secrets, sells the apology", "Politician visits flood, stands in deepest part for photo, leaves", "'We must respect the result,' says winner. 'We must check the result,' says loser. They'll swap next time", "Turnout low among people who were at work", "Country ranks first in being proud of its ranking", "'I'm voting for change,' says man, for the ninth time", "Rocket of richest man passes over hospital with no roof", "Bank that lost everything given more, because it needs the practice", "Army buys plane that can't fly, orders two hundred", "Prisons are full, reports prison company happily", "Account called TruePatriot1 turns out to be man in another country", "Child asks why. Room full of adults changes the subject", "Minister resigns in disgrace, starts better job on Monday", "Inquiry into why nothing was done enters its sixth year", "Goose elected to town council. Attendance is up", "Man reads terms and conditions, never seen again", "Man who hates politics posts about it for nine hours", "Parliament votes to raise its own pay, calls it 'listening'", "Freedom of speech rally removes man who spoke", "Local man against free healthcare raises money for his leg", "Experts warn of danger. Country asks for different experts", "Company shows it cares by changing its logo. Pay stays the same", "Thoughts and prayers run out. New delivery on Thursday", "Poor neighbourhood gets statue of rich man", "Study: people who say 'do your own research' didn't", "Democracy is when everyone gets a say, explains man with the microphone", "Village with one voter and a goose reports record turnout", "Nobody has ever been to Benjamin Island, say 400 people with the same towel", "Benjamin Island guest list published at last. Every name is a black line", "Man on guest list promises to find out who was on guest list", "Local duck wins award", "Weather: some", "Channel 5 asks why people are so angry, after the break and the shouting", "Country with 400 flags on one street wonders where its money went", "Senator against the internet deletes his search history", "Man says he was silenced, on his third TV show this week"],
  night: ["The polls have closed. The counting begins, and so does the arguing"],
  win: ["{p} goes to Grist", "{p} chooses Grist, on purpose or otherwise", "Grist takes {p}, and three spoons"],
  lose: ["{p} goes to Lind", "{p} picks Lind", "Lind takes {p}. Grist calls {p} 'not real'"]
};

// people who don't exist, so they're easy to blame. The joke is never on them
const GROUP = {
  brovenia: { name: "the Hummers", about: "people who hum", say: "Good morning! There are eleven of us. We hum. That's the whole thing." },
  pellaria: { name: "the Backwalkers", about: "people who walk backwards on Sundays", say: "We only want to see where we've been. It's quite peaceful." },
  voltania: { name: "the Umbrella People", about: "people who carry umbrellas in the sun", say: "It might rain. It has rained before. That's all we believe." },
  scholia: { name: "the Diagonals", about: "people who cut sandwiches diagonally", say: "We've lived here for nine hundred years. We brought the sandwiches." },
  obligia: { name: "the Tuesday People", about: "people who celebrate Tuesday", say: "You're all invited. There's cake. It's every Tuesday." }
};

// everybody knows somebody. One in each country
const LOCAL = {
  brovenia: { name: "Granny Pim", job: "94, counts every vote by hand", hi: "I've counted every vote since 1961, dear. Never bribed. Nobody ever brought cake.", text: "Stuffed ballot boxes leave far less trace", won: "Seven districts, dear. I counted twice. The second time I'd had cake.", lost: "I'm old, dear, not blind.", ask: "I brought cake. No reason.", yes: "Oh, you shouldn't have, dear. My eyes get so tired after cake.", bye: "Leave the cake" },
  pellaria: { name: "Otto Brakes", job: "Head of Trains", hi: "My trains are always on time. It's the stations that are late.", text: "Lind's two best cities can't get to the polls", won: "Congratulations! All trains now stop at your house.", lost: "The train to power was replaced by a bus.", ask: "Could the city train go somewhere nicer on Sunday?", yes: "The beach is nice. Nobody votes at the beach.", bye: "All aboard" },
  voltania: { name: "Magda Volt", job: "Owns all the electricity", hi: "I don't do politics. I do on and off.", text: "Lind's speech goes dark, and the cities blame her", won: "I'll leave a light on for you. One.", lost: "It got dark for you in the end. Funny.", ask: "What happens if somebody trips over the big plug?", yes: "Darkness. And people always blame whoever is talking.", bye: "Lights out" },
  scholia: { name: "Professor Quibble", job: "Dean of the Very Real University", hi: "Education can't be bought. It's 10k.", text: "More of the graduates are suddenly yours", won: "You are now a Doctor of Winning. Please don't touch anyone.", lost: "You failed. That will be another 10k.", ask: "I need four thousand graduates by Friday.", yes: "Friday! That's nearly a whole week of studying.", bye: "Congratulations, everyone" },
  obligia: { name: "Officer Must", job: "Makes sure you're free", hi: "Voting is your right. If you don't use your right, I fine you.", text: "People are fined for not enjoying freedom enough", won: "Celebrating is compulsory. I'm watching the smiles.", lost: "You are free to go. That's an order.", ask: "Some people aren't enjoying their freedom enough.", yes: "I'll fine them until they do.", bye: "Freedom for all" }
};

// the United Nations, on the case
const UN = ["The UN is watching.", "The UN is still watching.", "The UN has leaned forward slightly.", "The UN is concerned.", "The UN is deeply concerned. That's worse than concerned.", "The UN has strengthened its wording.", "The UN sent a man. He is also watching.", "The UN voted on whether to do something. One country said no, so everyone went to lunch.", "The UN has written a report about its report.", "The UN would like you to know that it saw that."];

// ---------- page 2 ----------

const ARTICLES = [
  ["Man wins argument online, nothing changes", "Otto Plim, 44, defeated a stranger last night after only six hours. Both men are now more sure of what they already thought.", "'I destroyed him,' said Mr Plim, alone in a kitchen. The stranger is eleven, and has gone to bed."],
  ["Government to fix potholes by renaming them", "From Monday, holes in the road will be called 'surprise features'. The minister says complaints have already fallen, because the form no longer has a box for holes.", "One man has lived in a surprise feature since March. He says the view is getting better."],
  ["Nurse thanked so much she can nearly pay rent", "Berta Quist, 38, has received four medals, a song and a wave from a helicopter. 'I tried to buy bread with the song,' she said.", "Parliament is deeply moved. It has moved the pay talks to next year."],
  ["Voters shocked to learn man who always lies was lying", "'He looked right at us,' said one supporter, who also believed him the last nine times. 'I feel betrayed, and I will be voting for him again.'", "Asked what it would take to change her mind, she asked us to leave."],
  ["Company asks workers what they want, decides against it", "After a survey, a workshop and a day in the woods, the answer was 'more money'. The company has bought a table football.", "It's locked during working hours. It's also locked after working hours."],
  ["School has no books, excellent new flag", "The flag is eleven metres wide and can be seen from the hospital, which closed. Children salute it each morning, and then share a pencil.", "'You can't teach pride,' said the mayor, cancelling teaching."],
  ["Family stops speaking over election, forgets who was running", "The Hobbs family has eaten in two separate rooms since spring. 'He knows what he said,' said the mother. He doesn't. Nor does she.", "The dog, who visits both rooms, is leading in the polls."],
  ["Experts: we did say", "Eleven scientists stood in a flooded car park yesterday and held up a report from 1987. 'It's on page one,' said one of them, from a boat.", "The minister thanked them for their opinion, and asked for a second one from his brother."],
  ["Poor man defends billionaire who will never know his name", "Emil Drost, 52, spent his lunch break explaining why the owner of nine islands shouldn't pay tax. 'That could be me one day,' said Mr Drost, who shares a sandwich with himself over two days.", "The billionaire was unavailable, but his lawyers would like to know why we asked."],
  ["Country builds wall, forgets which side it's on", "The wall is nine metres high and has no door. 'That's how you know it works,' shouted the builder, from one of the sides.", "It cost more than the hospital, the school and the bridge it goes through."],
  ["Town meeting on free speech ends early after somebody spoke", "The organisers had asked for an open and honest discussion. 'Not like that,' they explained later.", "Next week's meeting will be held without people, and is expected to go well."],
  ["Man gives 1% of his money away, gets 100% of the building named after him", "The new wing will treat people who got ill in his factory. He cut the ribbon himself, and kept the ribbon.", "Forty thousand people paid for the other 99%. Their names are on the tax bill."],
  ["'I'm being silenced,' says man on every channel", "He has said it on television, on the radio, in his column, and in both of his books. The third book is called 'They Won't Let Me Say This', and is in every shop.", "People who really are being silenced couldn't be reached."],
  ["Bridge collapses under weight of posters saying it's safe", "Nobody was hurt, as the bridge had been closed since the last poster. 'We did everything we could, except the bridge,' said the council.", "A new poster will go up on Friday."]
];
const VOICES = [
  ["Will you vote?", "Of course. People died for my right to complain.", "No. And then I'll be furious about the result.", "I already have. Four times."],
  ["Do you trust the news?", "Only the parts I agree with.", "I get mine from my cousin. He gets his from me.", "I don't believe anything, except this one video."],
  ["Are {g} a problem?", "I've never met one. That's how sneaky they are.", "My doctor is one. He's fine. It's the others.", "I am one. I came to fix your boiler."],
  ["How is the economy?", "The numbers are up. My fridge is empty. Well done to the numbers.", "I own four houses. It's very hard work, sitting in them.", "I have three jobs, so the jobs part is going well."],
  ["Should the rich pay more tax?", "No. I might be rich one day. I'm 71.", "Yes. By rich I mean anyone with more than me.", "We'd leave! We already live abroad, but we'd leave more."],
  ["Is the country divided?", "No. Only the other half says that.", "Yes, and it's my brother's fault.", "We're very united, against each other."],
  ["What do you like about Grist?", "He says what he thinks. He doesn't think, so it's quick.", "He hates the people I hate.", "He gave me a toaster. Nobody else gave me a toaster."],
  ["What's wrong with Lind?", "She answers the question. It feels rude.", "She has a plan. That's how it starts.", "I just don't like her. No, I can't explain it. No, it's not that."],
  ["Should we help other people?", "We should help our own first. No, not those ones.", "I did. I clicked a heart.", "Which ones have oil?"],
  ["What is freedom?", "Doing what I want, and stopping them from doing what they want.", "Being wrong, loudly.", "I'd have to ask my manager."],
  ["Was it better before?", "Yes. I was nine, and somebody else paid for everything.", "Yes. We had less, and we were allowed to hit people.", "No. I was there."],
  ["Who's to blame?", "Not me.", "Him. He said it wasn't him.", "The last lot. And before them, the lot before that. We keep voting for lots."]
];
const CORRECTIONS = ["Yesterday we called Mr Grist honest. This was a spelling mistake.", "{G} did not steal the moon. It was behind a cloud.", "Our photo of a big crowd was a different crowd, in a different year, at a different event, about bread.", "We printed 'democrazy'. We've decided to leave it.", "We said both sides have a point. We've checked.", "Mr Grist's charity helps no children. We left out the 'no'.", "We called it a riot. The mayor prefers 'sudden parade'.", "The minister isn't corrupt. He's 'generously advised'.", "We said nobody saw it coming. Eleven people wrote to say that they saw it coming, and told us, twice.", "Last week's correction was correct."];
const ADVERTS = ["Tired of thinking? Watch Channel 5.", "TOASTERS. Nearly new. One previous election.", "Learn to debate in one lesson: 'So you HATE farms?'", "For sale: moral high ground. Never used.", "Rent a crowd. Cheering included, crying costs extra.", "Lost: one conscience. Answers to 'later'. Please ring B. Grist.", "End of the world shelter. Sea view, for now.", "Very Real University. Your degree is already in the post.", "Freedom caps. Wash separately from the facts.", "Therapist needed for a whole country. Must bring own chair."];
const VOTERS = ["I vote the way my father did. He was wrong too.", "I'm not political. I just hate everything the others do.", "I did my own research. It was one video.", "Both sides are the same, except the one I hate.", "I want less government, and a new bridge.", "I'd vote, but it always ends with a politician.", "My vote doesn't count. That's why I've sold it twice.", "I'm open-minded, and nobody can change that.", "Somebody should do something. No, not that.", "I believe in free speech. He should lose his job for what he said.", "The news lies. I heard it on the news.", "I'm fine with {g}. I just don't want to see them, hear them or know about them.", "Things were better before. I was nine.", "I support the workers. Where's my delivery?", "He's a liar, but he's our liar.", "I'd vote for a woman. Just never the one who's running.", "Nobody ever gave me anything. My father can confirm that, it's his company.", "If you don't like it here, leave! My son left. I miss him.", "I care about the planet. I flew here to say so.", "I'm not angry! WHO SAYS I'M ANGRY?", "I read the headline. What else is there?", "The system is broken. I'll be voting for it again.", "I've got nothing to hide. Why are you asking?", "I love this country. It's the people I can't stand.", "I don't trust politicians. This one told me not to.", "My cousin lost his job to a machine. He blames {g}.", "We need a strong leader. I can't even choose lunch.", "I'll decide on the day. I decided nine years ago.", "They're all corrupt. Mine is just better at it.", "I'm silent about my views. I have a flag, a cap, a mug and a song.", "Who's Grist? Is he the one with the plan, or the one with the toasters?", "I'd protest, but parking is terrible.", "I pay my taxes. Not all of them.", "The government should stay out of my life, and fix it."];

// what people say right after you did it
const REACT = {
  rally: [["grist", "They cheered, Adder! Some of them for free!"], ["grist", "I told them I'm one of them, Adder. Then I had to ask what they do."]],
  buy: [["grist", "I didn't buy anyone, Adder. I rented them until Sunday."], ["nell", "Funny. The whole street got the same toaster."]],
  scare: [["grist", "I love voters, Adder. I love them most at home."], ["nell", "Those are very large men for a book club, Adder."]],
  redraw: [["grist", "I've always lived here, Adder. Since the line moved."], ["lind", "My house is now in three districts, Adder. My kitchen votes for you."]],
  hush: [["grist", "I'm a very open man, Adder. There's just nothing left to open."]],
  tv: [["grist", "Finally some fair news, Adder. It agrees with me all day."]],
  poll: [["grist", "I'm ahead, Adder! I knew it as soon as we wrote it down."]],
  smear: [["lind", "I returned the book, Adder. I also returned yours. It was from 1994."]],
  judge: [["grist", "Justice is blind, Adder. But she loves boats."]],
  bots: [["grist", "A thousand new fans, Adder! They all have the same birthday."]],
  scandal: [["lind", "It was a spoon, Adder. There's a photo of the spoon."]],
  frame: [["nell", "You changed my headline, Adder. Apparently I'm a dog on a skateboard."]],
  scapegoat: [["grist", "I've nothing against them, Adder. I've never met one. That's how I know."], ["lind", "There are eleven of them, Adder. One of them is a baby."]],
  accuse: [["lind", "You're accusing me of toasters, Adder? You're holding one."]],
  split: [["grist", "Is soup a drink, Adder? Don't answer. I've already lost two brothers."]],
  merch: [["grist", "The cap says they can't be bought, Adder. They bought nine."]],
  dinner: [["grist", "We all agreed that poor people should try harder, Adder. The lobster was cold."]],
  law: [["grist", "I haven't read it, Adder. It's long, so it must be good."]],
  coin: [["grist", "It's not money, Adder. It's the future of money. I kept the money."]],
  charity: [["grist", "I gave until it hurt, Adder. It hurt somebody else."]]
};

// people mutter. Short things, for little bubbles over the map
const CHATTER = {
  any: ["Is it Tuesday?", "Who's Grist?", "My feet hurt.", "Is this the queue?", "I liked the last one.", "Soup is a drink.", "Soup is NOT a drink.", "Has anyone seen my goose?", "I'm voting for the tall one.", "Nobody asked me.", "I read half of it.", "It's always been like this.", "It was never like this.", "Do we get lunch?", "I'd like to speak to democracy's manager.", "Honk.", "I'm not shouting, this is my voice.", "Who paid for that sign?", "They closed the library again.", "Is it over yet?", "I only came for the balloon.", "Don't tell my wife who I voted for.", "Don't tell my husband either.", "I've got a leaflet. About leaflets.", "You can't say anything any more. Anyway, listen:"],
  city: ["Rent went up while I said this.", "Third coffee.", "I live in a cupboard. It's a nice cupboard.", "The bus is a rumour."],
  town: ["The roundabout has its own fans.", "New statue. Old horse.", "Everybody here knows everybody. That's the problem.", "We had a cinema."],
  farm: ["Moo.", "The cow is undecided.", "City people think milk is a colour.", "Nice day. Too dry. Too wet."],
  bought: ["I got a toaster!", "I got TWO toasters.", "It only does one side."],
  scared: ["I'll stay in today.", "Those are very big men.", "I've decided I don't like voting."],
  riot: ["I don't know why I'm angry, but look at him!", "That was my window.", "Why is it always the bins?"],
  angry: ["I unfriended my mother.", "He started it.", "I don't talk to that street."]
};
const TICKER = ["BREAKING: something happened, more on why it's Lind's fault after this", "GRIST: 'I NEVER SAID THAT', SAYS GRIST, SAYING IT AGAIN", "EXPERT WHO AGREES WITH US SAYS WE'RE RIGHT", "CRIME IS UP. CRIME IS DOWN. ARE YOU SCARED EITHER WAY?", "WEATHER: SUNNY IN PLACES THAT VOTED WELL", "COMING UP: TWO PEOPLE SHOUT, NOBODY LEARNS ANYTHING", "POLL: 100% OF THIS ROOM LOVES GRIST", "LIND SEEN READING. WHAT ELSE IS SHE HIDING?", "THIS PROGRAMME IS PAID FOR BY RAIN(TM). RAIN: NOW YOU HAVE TO", "DUCK WATCH: DUCK STILL THERE", "SOUP: DRINK OR NOT? WE ASK A CHAIR", "APOLOGY: WE TOLD THE TRUTH AT 4:15 PM. IT WON'T HAPPEN AGAIN", "TONIGHT: IS THE NEWS TOO NEGATIVE? A DISASTER SPECIAL"];

// things in the background, and what happens when you poke them
const POKE = {
  duck: ["Quack. It's the most honest thing anyone has said all week.", "The duck is leading in two districts.", "The duck has no comment, and no offshore account."],
  boat: ["He's fishing. He's been out there since the last election, on purpose.", "'Did we win?' he asks. You ask who 'we' is. He starts the engine.", "He caught a boot. It has a cap in it that says FREEDOM."],
  blimp: ["The blimp costs more than the hospital. It's also bigger than the hospital.", "It's full of the same thing as his speeches.", "'Look, there's me!' says Grist, waving at himself."],
  periscope: ["It's a tourist submarine, says Murkovia.", "The periscope blinks.", "The periscope is wearing a small hat. Now nobody will notice."],
  ufo: ["They looked for intelligent life, and left a bad review."],
  bottle: ["There's a note inside. 'Please send help, or at least a second candidate.'", "There's a note inside. It's a parking fine."],
  clock: ["It's later than you think. It's always later than you think.", "The clock is right. That makes it unusual in this building."],
  fish: ["That's Senator. He remembers nothing, so he went far.", "Senator swims in circles and calls it progress.", "Senator has been in that bowl for thirty years. He just got re-elected."],
  cash: ["That's not a bribe. A bribe has already happened. This is still money.", "It's for a good cause. Mine."],
  toaster: ["Pop. That's one vote.", "It has two slots, for balance.", "A toaster in every home. That's a real policy. It's our only policy."],
  mouse: ["That's not a mouse. That's a lobbyist.", "It took a piece of cheese and left a business card."],
  un: UN
};

// one year later. The first word is what you must have done
const LATER = {
  scapegoat: "{G} have left the country. The rent, the rain and Grist's haircut stayed exactly the same.",
  puppet: "{c} and Murkovia are best friends. {c} isn't allowed to have other friends.",
  law: "The company that owns the rain raises its prices. Voters ask Grist to stop it. Grist owns the company.",
  riots: "The burned shops are replaced by large photos of shops.",
  coin: "The GristCoin museum opens. Entry costs one button.",
  tv: "The evening news is four minutes long. It's 'Everything is fine', and then the weather, which is also fine.",
  merch: "Everybody has a cap. Nobody has a dentist.",
  scare: "Turnout falls to a record low. Grist calls it 'record trust'.",
  buy: "A man returns his toaster and asks for his vote back. He's told to keep the receipt.",
  redraw: "The new map wins a prize for modern art.",
  honest: "Grist won fairly, and has no idea what to do next."
};
const ANYWAY = ["Everyone who voted for him says they didn't.", "Lind opens a library. People like it, so it's closed.", "Grist declares war on problems. The problems are winning.", "People wanted change, and they got it. The coins are smaller.", "Grist promises to listen, and buys headphones."];
const LINDLATER = ["Lind fixes the trains. People miss having something to shout about.", "Taxes go down and schools get better. Channel 5 asks: 'But at what cost?'", "Grist starts a podcast about being silenced. It's very loud.", "Everybody says they voted for her.", "Lind's plan worked. Voters say it was boring, and would like a villain next time."];

// ---------- how it ends for you. None of these save you ----------
// if: what has to be true. say: what you tell them. they: who answers, and what
const CAUGHT = {
  quiet: { pick: "Say nothing", hint: "You only came about the toaster", say: "I only came about the toaster.", they: ["inspector", "For eleven hours?"], end: "Nine years",
    text: ["You say nothing for eleven hours. The investigators are so impressed that they give you nine years.", "Grist visits once, by mistake. He was looking for the golf course."] },
  grist: { pick: "Tell them it was Grist", hint: "It's even true", say: "It was Grist. All of it. He can't spell it, but it was him.", they: ["grist", "Adder? Never met him. Who's that next to me in all the photos? That's a lamp."], end: "Adder who?",
    text: ["The photos are checked. In every single one, you've been replaced by a lamp.", "Grist is so hurt by your betrayal that he goes up nine points."] },
  nell: { pick: "Give everything to Nell", hint: "The truth always comes out", say: "Every receipt, every toaster, every name. Print it.", they: ["nell", "This is the biggest story of my life, Adder."], end: "Page nine",
    text: ["Nell writes all of it down. That night Channel 5 buys the newspaper, and moves the story to page nine, under the crossword.", "Four people read it. Two of them think it is the crossword."] },
  book: { pick: "Sell your story", hint: "Everybody loves a criminal who can write", say: "I'd like a pen, a lawyer and a man who does covers.", they: ["inspector", "Could you sign it? It's for my wife."], end: "Based on a true story",
    text: ["The book sells a million copies. Everybody owns it, and nobody gets past the photos.", "In the film you're played by a taller man, and you go free at the end. You watch it from prison, on a Tuesday."] },
  office: { pick: "Run for president yourself", hint: "How hard can it be?", say: "I've seen how it works. How hard can it be?", they: ["inspector", "Legally? We checked. It's fine. It's really strange, but it's fine."], end: "Candidate 4471",
    text: ["You campaign from your cell with the slogan 'At least you know'. You win by a mile.", "Then somebody asks how you did it. The investigators still have their chairs out."] },
  run: { pick: "Run for it", hint: "The window is open", say: "Is that a duck?", they: ["inspector", "Where?"], end: "Out at sea",
    text: ["You leave through the window and take the fisherman's boat. He's delighted. He has been waiting years for somebody to talk to about elections.", "He talks about them for thirty-one years."] },
  group: { if: s => s.used.scapegoat, pick: "Blame {g}", hint: "It worked before", say: "It was {g}. All eleven of them.", they: ["inspector", "I knew it! My cousin always said so."], end: "They believed you",
    text: ["Everybody believes you. {G} are arrested for something that needed four hundred people.", "You go to prison anyway, in the cell next to theirs. They bring you soup. That's the worst part."] },
  abroad: { if: s => s.abroad > 0, pick: "Tell them about Murkovia", hint: "You have names, dates and their cheese", say: "I have names. I have dates. I have their cheese.", they: ["inspector", "This changes everything. We'll talk in the morning. You'll be safe here."], end: "No morning", dead: true,
    text: ["There is no morning. Both guards fell asleep, the camera was being cleaned, and the report was finished before it happened. It says you did it yourself.", "Murkovia sends flowers. The card has yesterday's date on it."], after: "Adder? I never knew the man. Very sad. Lovely handwriting, for somebody who never wrote that letter." },
  island: { if: s => s.went, pick: "Tell them who was on the island", hint: "It's a long list, and they're on it", say: "I have the guest list. It's a long one. You're on page two.", they: ["inspector", "Let me just close this door."], end: "Nobody was there", dead: true,
    text: ["At nine o'clock the guest list has four hundred names. At midnight it has none. At one o'clock, there's no you either. The report says you did it yourself, and that the door was locked from the outside.", "Everybody on the list is shocked, and asks for an investigation. It will be led by somebody on the list."], after: "What island? I've never even seen the sea. And who's Adder?" }
};
// and when Lind simply wins
const BEATEN = {
  stolen: { pick: "Say it was stolen", hint: "You would know", end: "Stop the counting", text: ["You're sure it was stolen, because you were there, stealing it. You just didn't steal enough.", "Half the country believes you, and buys a flag about it."] },
  recount: { pick: "Ask for a recount", hint: "Granny Pim has all day", end: "Minus one", text: ["They count again. You lose by one more. You ask again. You lose by two more.", "By Friday Grist has fewer than zero votes, which is a record."] },
  congratulate: { pick: "Congratulate her", hint: "Nobody has ever tried it", end: "Is he ill?", text: ["Grist shakes her hand and says that the better candidate won. A doctor is called.", "People say it's the best thing he has ever done, and ask why he didn't do it before the vote."] },
  channel: { pick: "Start a TV channel where he won", hint: "The truth, at nine", end: "Always Thursday", text: ["If the news won't say he won, he'll make news that does. On his channel he's the president, and it's always the day before the election.", "Nine million people move in."] }
};

// how the country is feeling, from polite to on fire
const FEELING = [[0, "People still say good morning"], [15, "People are grumpy online"], [30, "Cousins have stopped speaking"], [45, "Somebody threw a chair"], [60, "Everybody threw a chair"], [80, "Parts of it are on fire"]];

// Murkovia only wants to help
const ORDERS = [
  ["We'd like our cousin to be your Minister of Bridges. He's afraid of bridges.", "Minister of Bridges: a man who's afraid of bridges"],
  ["Please pass a law that says Murkovian cheese is a vegetable. For the children.", "Murkovian cheese is a vegetable"],
  ["Your phone lines need waiting music. Our anthem is eleven minutes long.", "All phone calls start with eleven minutes of the Murkovian anthem"],
  ["We'd like one professor who says that maps are only opinions.", "Maps are only opinions"],
  ["Our ducks feel left out. Please let them vote.", "Murkovian ducks can vote"]
];
const OFFICES = [
  ["This is Igor. Igor will be your Minister of Money. Igor keeps the money at his house.", "The country's money lives at Igor's house"],
  ["You need a chief judge. Ours has never read a law, so he's completely neutral.", "The chief judge has never read a law"],
  ["Your army could use a rest. We'll look after the keys.", "Murkovia looks after the keys to the army"],
  ["We'd like to own the news. Only the parts with words.", "Murkovia owns the news, but only the words"],
  ["You'll need a second president, in case the first one has an idea.", "There's a second president, in case Grist has an idea"]
];
const SOLDLAWS = ["Toasters are legally people", "Rain belongs to a company", "Looking at a bank in a sad way is a crime"];

const DILEMMA = {
  cow: ["Grist insults a cow", "On live radio, Grist called a prize cow 'furniture'. Farmers are furious.", "Buy the cow a present", "Refuse to apologise to a cow"],
  donor: ["A man with a bag", "A man who won't say his name wants to give Grist a bag of money.", "Take the bag", "Say no, loudly, near a camera"],
  aide: ["Your assistant knows too much", "She has written a book. It is called 'Everything They Did, With Dates'.", "Buy every copy", "Let her publish it"],
  debate: ["The big debate", "Lind has agreed to debate Grist on live TV. Last time, he lost to an empty chair.", "Send Grist anyway", "Send a cardboard Grist"],
  boat: ["Nell's editor likes boats", "The Lantern's editor has been looking at boats he can't afford.", "Lend him a boat, so Nell gets the week off", "Leave him alone"],
  buses: ["Bus strike in the cities", "Nobody can get to work. They want somebody to do something.", "Pay for free buses", "Tell them walking is patriotic"],
  storm: ["Storm hits the farms", "Roofs are missing. So are several sheep.", "Turn up with blankets", "Send a strongly worded letter to the wind"],
  photo: ["An old photo", "Somebody has a picture of young Grist wearing a 'Vote Lind' hat.", "Buy the photo", "Say it's his twin"],
  singer: ["Glitter Dave drops by", "Pop star Glitter Dave will endorse anybody for the right price.", "Pay Glitter Dave", "Show him out"],
  teenager: ["A teenager with a laptop", "He says he can make the polling websites 'say whatever'. He is fourteen.", "Give him pocket money", "Tell his mother"],
  wedding: ["Grist's brother is getting married", "It's this week, and Grist is best man. He has prepared a speech.", "Let him go", "Make him miss it"],
  lost: ["Volunteers turn up", "Forty people came to help. They think this is the Lind campaign.", "Put them to work before they notice", "Charge them for parking"],
  un: ["The UN has arrived", "One observer, one folding chair, one pair of binoculars.", "Wave at him", "Rig something while he watches"],
  pac: ["A committee of friends", "Toasters for Freedom can take money from anybody, as long as nobody asks who.", "Set it up", "Say money has no place in politics"],
  podcast: ["Three hours with Chad Mumble", "Millions of listeners, no questions, one lamp.", "Send Grist", "Tell him the internet is closed"],
  golf: ["Grist wants to play golf", "The course belongs to Grist, so the country pays Grist for Grist to play.", "Let him play and send the bill", "Make him work"],
  minority: ["{G} would like a word", "All eleven of them came, with a dog.", "Say sorry", "Say the dog is their leader"],
  offer: ["A friend from abroad", "Murkovia is a small, cold country with a lot of money and no hobbies.", "Take the money", "Say our elections are not for sale"],
  island: ["An invitation to Benjamin Island", "A private island for important people. Everybody has been. Nobody remembers going.", "Let Grist go", "He's busy that day. And every other day"],
  tape: ["There is a video", "Benjamin Island. White powder, a hot tub, and half of parliament, who all say they were never there.", "Do what they say, for nothing", "Say it's a film, and Grist is acting"],
  order: ["Murkovia has a small request", "They call it friendship.", "Of course, friends", "Say no"],
  office: ["Murkovia has one more request", "It's not a request.", "Of course, friends", "Say no"],
  nell: ["Nell has questions", "She has two pages already, and a pen.", "No comment", "Give her a story about somebody else"],
  riot: ["There's a riot in {p}", "Everybody agrees that somebody should do something, and that it's the others.", "Blame Lind", "Blame {g}", "Ask everyone to calm down"],
  river: ["The river is on fire", "Nobody knows how a river burns. The factory next to it says it was always like that.", "Promise a committee", "Make the factory pay"],
  nurses: ["Nurses would like to be paid", "They saved everybody last year. Everybody remembers, and nobody has any change.", "Clap for them", "Pay them"],
  book: ["A dangerous book", "Parents want it banned. None of them have read it. It's about a rabbit.", "Ban the rabbit", "Read it out loud"],
  statue: ["The statue in the square", "He did terrible things, but he had a very good horse.", "Keep it, for history", "Take him down, keep the horse"],
  bank: ["The bank lost everybody's money", "It would like some more, so that it can feel safe again.", "Save the bank", "Save the people"],
  machine: ["A machine can write the speeches", "It's faster, it's cheaper, and it has never met a person.", "Let it write", "Keep the old writer"],
  rent: ["Nobody can afford a house", "Grist owns sixty, so he understands the problem from above.", "Build a thousand homes", "Build a picture of a thousand homes"],
  video: ["An old video of Grist", "In it he says the exact opposite of what he says now. Word for word.", "Say sorry", "Deny it while it's playing"]
};

// Grist never makes these deals himself. Adder does: what they say, what you say, how to haggle, and how it can end
const MEETING = {
  pac: ["Money is speech, my friend. I'd like to speak very loudly.", "I've never heard you so clearly.", "", ""],
  offer: ["We love democracy. We'd like to buy one.", "We're only renting it out this month.", "Say another country pays more", "They paid extra. Now they'll want extra."],
  island: ["Just a small gathering. Judges, kings, both sides of parliament. No photos.", "Then why does the palm tree have a lens?", "Send him with a bag over his head", "Nobody recognised him. He had a lovely time in the bag."],
  tape: ["Such a lovely island. Such good cameras.", "He told me he was at a museum.", "Steal the tape back", "The tape is in the toaster now. For four minutes."],
  order: ["", "Friends do each other favours. You never do me any.", "", ""],
  office: ["", "You already picked him, didn't you?", "", ""],
  nell: ["Two pages, Adder. Want to help me with the third?", "I'm only here about the toaster.", "Lie to her face", "She crossed out both pages. She even said sorry."],
  donor: ["You never saw me, and you never saw this bag.", "What bag? I see a very generous cloud.", "Ask what's in the other bag", "There was a second bag. There's always a second bag."],
  aide: ["My book is finished. It has dates in it.", "I love a book with dates. How many copies are there?", "Offer her a happier ending", "Half price, and I'm only in the footnotes now."],
  boat: ["Lovely boat, Adder. Shame I only edit a newspaper.", "Shame your best reporter never gets a holiday.", "Offer him a smaller boat", "He took the small one. He thinks it's a big one."],
  photo: ["I'd hate for this to end up in a newspaper.", "Everybody looks bad in that hat. How much?", "Say the light is terrible", "He's ashamed of the lighting. So it was cheap."],
  singer: ["I believe in Grist. From the moment the money lands.", "That's already more loyalty than I get from Grist.", "Offer half, and a cape", "He'd have done it for just the cape."],
  teenager: ["I can make the polls say anything. I have to be home by nine.", "At your age I only stole exam papers.", "Offer him a bicycle", "A bicycle. For the whole internet. I love children."]
};
// Grist in public. He waves, you decide
const PUBLIC = {
  river: ["smug", "Rivers do that sometimes, Adder. My friend owns the factory, and he told me."],
  nurses: ["win", "I can clap for a whole hour, Adder. Paying them takes a minute, but I'd feel it."],
  book: ["worry", "I've read every word of the cover, Adder. It has ears!"],
  statue: ["smug", "We can't change history, Adder. That's why nobody is allowed to look it up."],
  bank: ["worry", "If we give the money to people, they'll only spend it, Adder. On food."],
  machine: ["win", "It says I'm wonderful, Adder, and that two and two is nine. I trust it."],
  rent: ["smug", "They should buy a small one first, Adder. That's what my father bought me."],
  video: ["worry", "That's not me, Adder. That man believes in things."],
  un: ["win", "He's got binoculars, Adder! What does he do? Oh. That's it? That's all he does?"],
  podcast: ["win", "He says he's open to all ideas, Adder. Then he told me both of them."],
  golf: ["win", "I work very hard, Adder. This is hole nine of hard work."],
  minority: ["worry", "They're very polite, Adder. It's making this difficult."],
  riot: ["worry", "They're burning things, Adder! Should I look sad, or strong? I practised strong."],
  cow: ["smug", "I only said what everybody was thinking, Adder. It's a very square cow."],
  debate: ["win", "She's got facts, Adder. A whole folder of them. Is that allowed?"],
  buses: ["worry", "They all want to get to work, Adder, and they're looking at me. Do I drive the bus?"],
  storm: ["worry", "There's a sheep in a tree, Adder. What does a president say to a sheep in a tree?"],
  wedding: ["win", "I've written forty pages for my brother's wedding, Adder. Thirty are about me."],
  lost: ["win", "These lovely people think I'm Lind, Adder. Should I tell them?"]
};

// people you paid in full owe you a favour: who, what you get, and why it may be no use yet
const FAVOUR = {
  donor: ["The man with the bag", "Another 8k, and no questions", ""],
  aide: ["Grist's assistant", "She loses a folder. Less trouble with paperwork", "There's no paperwork to lose yet"],
  boat: ["The Lantern's editor", "One front page about you is forgotten", "No front pages about you yet"],
  photo: ["The photographer", "Half the videos of scared voters get deleted", "Nobody has filmed anything yet"],
  singer: ["Glitter Dave", "A free concert. Up half a point everywhere", ""],
  teenager: ["The teenager", "The tip line crashes, and witnesses give up", "No witnesses yet"]
};

// nobody knows who Adder is. That's what makes the stories so good
const RUMOURS = [
  { id: "first", hint: "Win an election", text: "Adder once made Bolo Grist president of somewhere. Nobody can explain how." },
  { id: "perfect", hint: "Win with three stars", text: "There was an election without a single fingerprint. The investigators framed the empty folder." },
  { id: "close", hint: "Win with 95 doubt or more", text: "The investigators stopped counting at 99 and went to lunch. Adder paid for the lunch." },
  { id: "honest", hint: "Win using nothing but rallies and deals", text: "Adder won one honestly, for a bet. He still won't talk about it." },
  { id: "seen", hint: "Win after cheating right in front of Nell", text: "Nell Quill was standing next to Adder when it happened. She described him as \"some man\"." },
  { id: "haggle", hint: "Haggle successfully twice in one campaign", text: "Adder bought a pop star for half price, and got change." },
  { id: "favours", hint: "Win after calling in two favours", text: "Everybody owes Adder something. That's why nobody remembers him." },
  { id: "hard", hint: "Win on Hard", text: "They sent the good investigators once. They work for Adder now." },
  { id: "daily", hint: "Win a daily challenge", text: "Adder reads the paper every morning, to see what he did." },
  { id: "hunter", hint: "Solve five cases for Nell", text: "Somebody keeps sending Nell the names of other fixers. Beautiful handwriting." },
  { id: "puppet", hint: "Win while working for Murkovia", text: "Adder works for a foreign power. The foreign power thinks he works for them." },
  { id: "island", hint: "Win after turning down Murkovia and the island", text: "Adder turned down two fortunes in two weeks. Nobody believes that one." },
  { id: "tape", hint: "Steal back the tape", text: "There was a video once. Now there's a very crunchy toaster." },
  { id: "rich", hint: "Finish an election with 60k", text: "Adder ended an election with more money than the country." },
  { id: "ruined", hint: "Burn down a whole country", text: "Adder once divided a country so well that there was nothing left to divide." },
  { id: "poker", hint: "Poke nine different things that aren't your business", text: "Adder once stopped in the middle of a coup to say hello to a duck." },
  { id: "endings", hint: "See eight different endings", text: "There are at least eight stories about how Adder ended. He wrote most of them." },
  { id: "five", hint: "Win all five countries", text: "Five countries have the same president, and not one of them voted for him." },
  { id: "interview", hint: "Meet Nell, after winning all five countries", text: "One man says he met Adder. His description matches a duck." }
];

// the ending: Nell asks about Adder, and you make it all up from the things in her office
const THINGNAME = { calendar: "Duck calendar", poster: "Holiday poster", boat: "Picture of a boat", kettle: "Kettle", mug: "Mug", plant: "Plant" };
const INTERVIEW = [
  { ask: "So you met Adder. What's his real name?", calendar: "Drake. Something Drake. Cold eyes, but a very good swimmer.", poster: "Sock. His friends called him Lost.", boat: "Skipper. Just Skipper. He never explained it.", kettle: "Mr Steam. He had a bit of a temper.", mug: "Tick. T, I, C, K. It's foreign.", plant: "Fern. Which is unusual for a man." },
  { ask: "Where did you meet him?", calendar: "By a pond, in December. I remember, because it said December.", poster: "On a beach. One palm tree, very bright sun. It never moved.", boat: "At sea. Lovely day. There was a frame around the whole thing.", kettle: "In a kitchen. There was so much steam that I never saw his face.", mug: "At a breakfast. He hardly said a word. He was very full.", plant: "In a garden centre, behind the big leaves." },
  { ask: "What does he look like?", calendar: "Orange. Small beak. I mean nose. Small nose.", poster: "Tanned. A bit faded. Peeling at one corner.", boat: "Tall, thin, big white shirt. Leans when it's windy.", kettle: "Short, round, silver hair. Whistles when he's angry.", mug: "Yellow jacket. One ear. It sticks out.", plant: "Green around the edges. Somebody should give him some water." },
  { ask: "And where is he now?", calendar: "Gone south for the winter. They all do.", poster: "Lost Sock. It's half price until March.", boat: "Out at sea, Miss Quill. You'll never catch him.", kettle: "Cooling down somewhere.", mug: "In a cupboard, I expect.", plant: "Near a window. He'd want the light." }
];
const AFTER = { yes: "Pleasure. This meeting never happened.", no: "Then we never met. I'm very good at that.", lied: "That was a very bad lie, Adder. I wrote it down.", refused: "Then we wait. Important men always get invited somewhere.", stayed: "Shame. The investigators are coming. And the investigators of the investigators.", filmed: "What a funny bag! We all took pictures.", home: "He'll be at home, with a book. Somebody else's book.", bag: "It's a very common bag.", gone: "He'll be back on Monday. Hopefully with his shoes.", stolen: "You are very bad at stealing. Now you are ours, and it's free.", free: "What a shame. We had such plans for you.", walked: "Cheap! People are going to hear about this, Adder.", calm: "I'm counting on it. Nobody ever believes the people who talk." };

const FINDING = {
  polls: ["Results that beat the polls", "Grist did far better than any poll said he would.", "Pollsters are always wrong"],
  turnout: ["Strange turnout", "Too many voters in some places, far too few in others.", "People are unpredictable"],
  witnesses: ["People who were paid", "They kept the toasters. They also kept the receipts.", "Everyone needs a toaster"],
  videos: ["People who were scared off", "Somebody filmed the large men.", "They were dancers"],
  boxes: ["Trouble with the ballots", "Several were filled in with the same purple crayon.", "It is a popular crayon"],
  papers: ["The paperwork", "Who owns Channel 5, and who paid for all this.", "Grist cannot read, so he cannot sign"],
  map: ["The new map", "One district can only be reached by boat.", "Maps are art"],
  abroad: ["Friends from abroad", "The campaign's biggest fan lives in Murkovia, and has the receipts.", "Grist can't find Murkovia on a map"],
  stories: ["The Lantern's front pages", "Nell Quill brought a folder. It has tabs.", "Nobody reads the Lantern"]
};

const BLOCKED = {
  tvs: "You own every station there is", fakes: "Nobody will print another one", smears: "Nobody believes you any more", quiet: "She is already staying home",
  judges: "One friend is enough", early: "Too soon. Try from week 4", late: "Too close to the election to move borders", redraws: "The map can't take any more",
  neighbours: "All its neighbours like Grist more", buys: "Everyone here has enough toasters", scares: "They are already hiding", clean: "Nothing to clean up here",
  nell: "Not while Nell is here", hushed: "Once a week", stuffs: "You are out of spare ballots", vans: "You are out of vans", moves: "No moves left this week",
  used: "You've done that enough", station: "You need a TV station first", nothing: "Nell has nothing on you yet", innocent: "You'd have to do something bad first",
  money: "Not enough money", counted: "Already counted", sunk: "That van is already in the lake", phase: "Read the Lantern first"
};

// What Adder mutters in the back room. That's you.
const ADDER = {
  first: "Meet Bolo Grist. He wants to be president. He also wanted to be a lighthouse, so don't ask why.",
  again: ["Back again? I was just shredding something unrelated.", "Grist has written his own speech. I've eaten it.", "Honest work is always there if this fails. So let's not fail.", "I promised Grist he'd win. I promised the police something else.", "A good plan has no witnesses. Ours has Grist."],
  done: "Five countries. One idiot. All mine. Shall we do it again, but cleaner?",
  land: {
    brovenia: "Twelve districts, and seven will do. A child could rig it. One did.",
    pellaria: "Every vote counts here. How tiresome. We'll need rather a lot of them.",
    voltania: "Win a city, collect three points. It's a loyalty card with riots.",
    scholia: "Clever people count three times here. Grist counts on his fingers.",
    obligia: "Everybody has to vote, even the sensible ones. Watch the turnout."
  },
  shut: "Patience. Win {p} first. Or fail there three times, and I'll pretend you didn't.",
  daily: "One new map a day, the same for everybody. So you can lose to your friends in person.",
  hunt: "Work for the reporter? Two-faced, sneaky, disloyal. I'm so proud of you.",
  nell: "Nell wants a chat with somebody who once met Adder. I'll leave my cap at home.",
  how: "You'd like instructions? For crime? Adorable.",
  rumours: "A terrible likeness. I'm very pleased with it.",
  mute: "Music covers the sound of shredding.",
  level: { easy: "Easy. For those who fear prison.", normal: "Normal. The usual amount of lawyers.", hard: "Hard. I'll pack a bag, just in case." }
};

// What the others say to you during a campaign: who is talking, then the line
const TALK = {
  start: ["grist", "The pale ones nearly like me, Adder! Start there. I've drawn hearts on them."],
  doubt: ["grist", "Adder, two men in suits asked me how many toasters I own. Maybe we should stop?"],
  ahead: ["grist", "We're winning, Adder! Should I give a speech? No? That's what everybody says."],
  broke: ["grist", "The money's gone, Adder. Could people like me for free?"],
  nell: ["nell", "Lovely place, {p}. Somebody left a lot of envelopes here. Yours, Adder?"],
  late: ["grist", "Nearly there, Adder. Don't do anything silly now. That's my job."],
  usual: ["grist", "Why can't I win everywhere, Adder? Oh. Because it would look funny."],
  won: ["nell", "Congratulations, Adder. I'll be reading every single receipt."],
  perfect: ["nell", "I can't prove a thing, Adder. Not one thing. I'll be watching you."],
  thrown: ["nell", "Front page tomorrow, Adder. I've kept you a copy."],
  lost: ["grist", "We lost, Adder? But I voted twice!"],
  angry: ["grist", "Everybody's shouting, Adder. I told them it's the other people's fault. All the other people."],
  puppet: ["envoy", "We are so proud of you both. Mostly of ourselves."],
  notes: ["nell", "One more page and you're on the front, Adder. Smile."],
  ruined: ["grist", "I won, Adder! I'm president of the ashes!"]
};

const ACCUSE = { buy: "Bought votes", scare: "Scared off voters", redraw: "Moved the border to win it", stuff: "Stuffed the boxes", van: "Lost the ballot van", tv: "Bought a TV station", poll: "Faked the polls", smear: "Smeared Lind", judge: "Bribed an investigator", bots: "Ran a troll farm", scandal: "Invented a scandal", coin: "Ran the GristCoin scam", charity: "Ran a fake charity", abroad: "Worked for Murkovia", cake: "Bribed the vote counter with cake", diplomas: "Handed out fake degrees", blackout: "Turned off the cities" };
