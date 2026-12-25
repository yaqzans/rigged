// Everything people read. {p} is the district, {q} a second one, {c} the country.

const TITLES = {
  rally: "Hold a rally", buy: "Buy votes", scare: "Scare off Lind's voters", redraw: "Redraw the border", hush: "Clean up the evidence",
  tv: "Buy a TV station", poll: "Publish a fake poll", smear: "Smear Ada Lind", judge: "Befriend an investigator",
  stuff: "Stuff the ballot boxes", van: "Lose the ballot van"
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
  start: ["Grist announces he is running. Party asks him not to", "Bolo Grist enters race, wrong building", "Grist: 'I will do for {c} what I did for my boat'"],
  rally: ["Grist speaks in {p} for two hours, mostly about ducks", "Grist kisses a baby in {p}. Baby files complaint", "Honest campaigning spotted in {p}. Experts baffled", "Crowd in {p} was waiting for a bus", "Grist promises {p} a beach. {p} is a hill"],
  buy: ["Every voter in {p} suddenly owns a new toaster", "{p} residents report 'very lucky week' at bingo", "Envelope shortage hits {p}", "{p} man finds money in his own letterbox, again", "Economists cannot explain {p}"],
  scare: ["Large men offer free walks in {p}, away from the polls", "Lind voters in {p} told to 'stay in and enjoy the quiet'", "Polling station in {p} now shares a building with a bear", "Rumour in {p}: voting causes baldness", "Road to {p} polling station replaced by a pond"],
  redraw: ["New border in {p} looks like 'a sort of angry crab'", "Half a street in {p} wakes up in {q}", "Mapmaker sneezes, {p} gains four villages", "{p} couple now sleeps in two districts"],
  hush: ["Small fire in {p} destroys one filing cabinet", "Witness in {p} wins a very long holiday", "Shredder sales up in {p}", "Nobody in {p} remembers anything, says everybody in {p}"],
  tv: ["Channel 5 replaces the news with 'Good Morning, Grist'", "Weather forecast now blames Lind for rain", "Popular soap opera kills off character who looked like Lind"],
  poll: ["Poll by Grist's cousin finds Grist popular", "New survey asks: 'Grist, or are you wrong?'", "Pollster admits calling one house four hundred times", "Polling firm shares address with fish shop"],
  smear: ["Lind accused of returning library books LATE", "Anonymous leaflet claims Lind is 'three owls'", "Lind denies hating puppies, which sounds suspicious"],
  judge: ["Chief investigator buys surprisingly nice yacht", "Investigator and Grist 'just old friends' since Tuesday"],
  stuff: ["{p} runs out of voters, keeps voting", "Late ballots arrive in {p}, still warm", "Entire cemetery in {p} turns out for Grist"],
  van: ["Ballot van from {p} takes scenic route into lake", "Van full of {p} votes last seen boarding a ferry"],
  caught: ["Reporter was standing right there in {p}", "'I can see you,' reporter tells Grist team in {p}", "Our reporter in {p} offered a toaster by mistake"],
  story: ["What is going on in {p}?", "{p} locals told not to talk, talk", "Quill finds the envelopes in {p}", "Our reporter opened a cupboard in {p}. Oh dear"],
  visit: ["Lind visits {p} and {q}, fixes a bus", "Lind listens to people in {p} and {q}. They like it", "Lind explains her plan in {p} and {q}. It has page numbers", "Lind remembers everyone's name in {p}, then does it again in {q}"],
  home: ["Lind stays in to prove she is not three owls", "Lind cancels visits, returns library book on camera"],
  quiet: ["Village with one voter and a goose reports record turnout", "Grist campaign has 'quiet week'. Nobody believes it", "Local duck wins award", "Correction: Mr Grist did not invent soup", "Weather: some", "Crossword: seven letters, 'not honest'. Five attempts so far"],
  night: ["The polls have closed. The counting begins"],
  win: ["{p} goes to Grist", "{p} chooses Grist, on purpose or otherwise", "Grist takes {p}"],
  lose: ["{p} goes to Lind", "{p} picks Lind", "Lind takes {p}"]
};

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
  lost: ["Volunteers turn up", "Forty people came to help. They think this is the Lind campaign.", "Put them to work before they notice", "Charge them for parking"]
};

// Grist never makes these deals himself. Adder does: what they say, what you say, how to haggle, and how it can end
const MEETING = {
  donor: ["You never saw me, and you never saw this bag.", "What bag? I see a very generous cloud.", "Ask what's in the other bag", "There was a second bag. There's always a second bag."],
  aide: ["My book is finished. It has dates in it.", "I love a book with dates. How many copies are there?", "Offer her a happier ending", "Half price, and I'm only in the footnotes now."],
  boat: ["Lovely boat, Adder. Shame I only edit a newspaper.", "Shame your best reporter never gets a holiday.", "Offer him a smaller boat", "He took the small one. He thinks it's a big one."],
  photo: ["I'd hate for this to end up in a newspaper.", "Everybody looks bad in that hat. How much?", "Say the light is terrible", "He's ashamed of the lighting. So it was cheap."],
  singer: ["I believe in Grist. From the moment the money lands.", "That's already more loyalty than I get from Grist.", "Offer half, and a cape", "He'd have done it for just the cape."],
  teenager: ["I can make the polls say anything. I have to be home by nine.", "At your age I only stole exam papers.", "Offer him a bicycle", "A bicycle. For the whole internet. I love children."]
};
// Grist in public. He waves, you decide
const PUBLIC = {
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
const AFTER = { yes: "Pleasure. This meeting never happened.", no: "Then we never met. I'm very good at that.", walked: "Cheap! People are going to hear about this, Adder.", calm: "I'm counting on it. Nobody ever believes the people who talk." };

const FINDING = {
  polls: ["Results that beat the polls", "Grist did far better than any poll said he would.", "Pollsters are always wrong"],
  turnout: ["Strange turnout", "Too many voters in some places, far too few in others.", "People are unpredictable"],
  witnesses: ["People who were paid", "They kept the toasters. They also kept the receipts.", "Everyone needs a toaster"],
  videos: ["People who were scared off", "Somebody filmed the large men.", "They were dancers"],
  boxes: ["Trouble with the ballots", "Several were filled in with the same purple crayon.", "It is a popular crayon"],
  papers: ["The paperwork", "Who owns Channel 5, and who paid for all this.", "Grist cannot read, so he cannot sign"],
  map: ["The new map", "One district can only be reached by boat.", "Maps are art"],
  stories: ["The Lantern's front pages", "Nell Quill brought a folder. It has tabs.", "Nobody reads the Lantern"]
};

const BLOCKED = {
  tvs: "You own every station there is", fakes: "Nobody will print another one", smears: "Nobody believes you any more", quiet: "She is already staying home",
  judges: "One friend is enough", early: "Too soon. Try from week 4", late: "Too close to the election to move borders", redraws: "The map can't take any more",
  neighbours: "All its neighbours like Grist more", buys: "Everyone here has enough toasters", scares: "They are already hiding", clean: "Nothing to clean up here",
  nell: "Not while Nell is here", hushed: "Once a week", stuffs: "You are out of spare ballots", vans: "You are out of vans", moves: "No moves left this week",
  money: "Not enough money", counted: "Already counted", phase: "Read the Lantern first"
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
  lost: ["grist", "We lost, Adder? But I voted twice!"]
};

const ACCUSE = { buy: "Bought votes", scare: "Scared off voters", redraw: "Moved the border to win it", stuff: "Stuffed the boxes", van: "Lost the ballot van", tv: "Bought a TV station", poll: "Faked the polls", smear: "Smeared Lind", judge: "Bribed an investigator" };
