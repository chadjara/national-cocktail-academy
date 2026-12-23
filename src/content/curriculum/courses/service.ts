import { ask, points, situation, steps, text, tip, warning } from "../helpers";
import type { CourseInput } from "../schema";

export const service: CourseInput = {
  id: "service",
  group: "deeper",
  title: "Service & Responsibility",
  summary:
    "Taking orders and speaking the guest's language, opening and closing the station, beer and wine, a clean bar, checking ID and serving alcohol responsibly.",
  icon: { kind: "glass", glass: "rocks" },
  lessons: [
    {
      id: "taking-orders",
      title: "Taking orders and working a ticket",
      summary: "How to greet, take an order, and make several drinks in the right order.",
      blocks: [
        text(
          "Hospitality is half the job. Guests remember being noticed quickly more than they remember the drink. Acknowledge every guest within moments, even if it's only eye contact and 'I'll be right with you.'",
        ),
        steps("Making a round of drinks", [
          "Set out all the glasses first, so you can see the whole order.",
          "Make the drinks that hold up longest first: still wine, then stirred drinks.",
          "Make shaken drinks next, then anything with soda, sparkling wine or draft beer, so it reaches the guest fizzy.",
          "Anything frozen or blended goes last of all.",
          "Garnish everything together and serve the round at once.",
        ]),
        tip(
          "Ask one more question",
          "When a guest orders a Martini, ask: gin or vodka, and olive or twist? A quick question saves a remake and shows you know the drink.",
        ),
        situation(
          "In a round with a Martini, a Daiquiri and a French 75, which do you finish last?",
          "The French 75",
          ["The Martini", "The Daiquiri", "Whichever was ordered last"],
          "Drinks topped with sparkling wine lose their fizz fastest, so they're finished last.",
        ),
        situation(
          "You're halfway through a round for one guest when three more sit down at the bar. What do you do?",
          "Acknowledge each of them now with eye contact or a word, then finish the round",
          [
            "Finish the round, then greet them in the order they arrived",
            "Stop the round and take the new orders first",
            "Wait for them to wave you over",
          ],
          "A few seconds of acknowledgment buys you the time to finish. Abandoning a half-made round wastes it, and ignoring new guests is how they decide nobody is coming.",
        ),
      ],
    },
    {
      id: "ordering-lingo",
      title: "Ordering lingo",
      summary: "How guests order, and what every term on a ticket means.",
      blocks: [
        text(
          "Guests order in shorthand, and every word changes the drink. Learn the terms so you never have to guess, and when an order could mean two things, ask. A ten-second question is faster than a remake.",
        ),
        points(
          [
            "Neat: the spirit poured straight into a glass, no ice, not chilled.",
            "Up: chilled by shaking or stirring with ice, then strained into a stemmed glass with no ice.",
            "On the rocks: over ice in a rocks glass.",
            "With a twist: a citrus peel expressed over the drink. Usually lemon, unless the drink calls for orange.",
            "A back: a separate glass of something alongside, like a water back or a beer back.",
          ],
          "How it's served",
        ),
        points(
          [
            "Dry Martini: less vermouth. Extra dry or bone dry: very little, or a rinse.",
            "Wet Martini: more vermouth than the house spec.",
            "Dirty: some olive brine added. Extra dirty: more brine.",
            "Perfect: the vermouth split equally between sweet and dry, as in a Perfect Manhattan.",
          ],
          "Martini and Manhattan terms",
        ),
        points(
          [
            "A double: twice the house pour of the spirit, charged accordingly.",
            "Tall: the same spirit in a taller glass with more mixer.",
            "Short: a smaller glass with less mixer, so it tastes stronger.",
            "Call and well: a call drink names the brand; a well drink gets the house bottle from the speed rail.",
          ],
          "Size and spirit",
        ),
        tip(
          "Repeat it back",
          "Read every order back as you write it: 'Two vodka sodas, one tall; a bourbon Manhattan, up.' It catches mistakes before they're poured.",
        ),
        situation(
          'A guest orders "a bourbon, neat, with a water back". What do you serve?',
          "Bourbon in a glass with no ice, and a separate glass of water",
          [
            "Bourbon over ice with a splash of water",
            "Bourbon stirred with ice and strained into a stemmed glass, with water",
            "Bourbon and water mixed in a tall glass",
          ],
          "Neat means no ice and no chilling. A water back comes in its own glass, so the guest decides how much to add.",
        ),
        situation(
          'A guest orders "a vodka Martini, up, extra dirty". What are you making?',
          "A vodka Martini with extra olive brine, served without ice",
          [
            "A vodka Martini on the rocks with extra olives",
            "A vodka Martini with extra olives and no brine, served without ice",
            "A vodka Martini with extra vermouth, served without ice",
          ],
          "Dirty means olive brine in the drink, extra dirty means more of it, and up means chilled and served without ice.",
        ),
        ask(
          "What's in a Perfect Manhattan?",
          "Whiskey with the vermouth split between sweet and dry, plus bitters",
          [
            "A Manhattan made with the best whiskey on the shelf",
            "Whiskey and dry vermouth only",
            "A Manhattan with extra bitters and two cherries",
          ],
          "Perfect means the vermouth is split equally between sweet and dry.",
        ),
        situation(
          'A guest asks for their gin and tonic "tall". What changes?',
          "A taller glass and more tonic, with the same pour of gin",
          [
            "A double pour of gin in the usual glass",
            "More gin and more tonic in a taller glass",
            "Extra ice in the usual glass",
          ],
          "Tall means a longer drink, not a stronger one. If a guest wants more spirit, that's a double, and it's charged as one.",
        ),
      ],
    },
    {
      id: "clean-bar",
      title: "A clean bar",
      summary: "Cleaning as you go, and the hygiene habits health inspectors look for.",
      blocks: [
        points([
          "Clean as you go: wipe the bar top and rinse tins and tools between drinks.",
          "Wash your hands often, and always after handling money, trash or your face.",
          "Never touch the rim of a glass or the inside of a garnish tray.",
          "Keep the ice well for ice only: no bottles, fruit or glasses chilling in it.",
          "Label and date every prepped juice, syrup and garnish.",
        ]),
        points(
          [
            "Tree nuts: orgeat is almond syrup, many falernums contain almond, and amaretto and other nut liqueurs carry nut flavors.",
            "Dairy and egg: cream drinks, egg-white sours and flips.",
            "Fish: most Worcestershire sauce contains anchovies, so a Bloody Mary isn't safe for a fish allergy, or vegetarian.",
            "Gluten: beer is made from barley or wheat unless it's labeled gluten-free. Most distilled spirits are generally considered gluten-free, but flavored spirits and liqueurs vary.",
            "Rinse shakers, spoons and strainers between drinks, so an egg white or cream drink doesn't carry into the next.",
            "When a guest mentions an allergy, tell them what's in the drink, check the label when you're not sure, and never guess.",
          ],
          "Allergens behind the bar",
        ),
        tip(
          "Close like you'll open",
          "At the end of the night, leave the station the way you'd want to find it: stocked, wiped down, and with prep lists written for the next shift.",
        ),
        ask(
          "What can be stored in the ice well?",
          "Only ice",
          ["Bottles of white wine to chill", "Cut citrus to keep cold", "Clean glasses to frost"],
          "The ice well holds ice that goes straight into drinks. Anything else can contaminate it.",
        ),
        situation(
          "A guest with a nut allergy orders a Mai Tai. What do you do?",
          "Tell them it has orgeat, an almond syrup, and suggest another",
          [
            "Make it with less orgeat so there's only a trace",
            "Make it; orgeat is only a sweet sugar syrup",
            "Swap the orgeat for the same amount of amaretto",
          ],
          "Orgeat is made from almonds. Even a trace can be dangerous to someone with a nut allergy, and a Mai Tai without its orgeat isn't the drink they ordered. Tell them and help them choose.",
        ),
        situation(
          "A guest with celiac disease asks which drinks are safe for them. What do you do?",
          "Suggest unflavored spirits, wine or gluten-free beer, and check labels on anything flavored",
          [
            "Tell them every drink on the menu is gluten-free",
            "Tell them to avoid every spirit made from grain, whatever the label says",
            "Recommend any beer, since brewing removes the gluten",
          ],
          "Regular beer contains gluten. Distilled spirits are generally considered gluten-free, but flavored spirits and liqueurs vary, so check the label and don't promise what you can't check.",
        ),
        situation(
          "You've just handled cash at the register, and a drink needs garnishing. What do you do first?",
          "Wash your hands",
          [
            "Wipe your hands on a bar towel",
            "Nothing, if you use tongs for the garnish",
            "Use hand sanitizer and carry on",
          ],
          "Money is one of the dirtiest things behind a bar. Wash your hands before you touch tools, glasses or garnishes; sanitizer isn't a substitute for washing.",
        ),
      ],
    },
    {
      id: "opening-and-closing",
      title: "Opening and closing the station",
      summary: "Stocking to par, checklists, and the basics of cash and tabs.",
      blocks: [
        text(
          "A shift is won or lost before the doors open. An opening checklist makes sure the station is stocked to par: the amount of each item you need to get through a typical shift. A closing checklist leaves it clean, restocked and ready for the next person.",
        ),
        steps("Opening", [
          "Check the closing notes and prep list from the last shift.",
          "Stock to par: bottles, mixers, glassware, napkins, straws and garnishes.",
          "Make and label the day's juices and syrups.",
          "Set up the well, the ice, and your tools in their homes.",
          "Count your cash bank and check the register is ready.",
        ]),
        steps("Closing", [
          "Wrap or throw out cut garnishes and juice as your bar's prep guide says.",
          "Restock to par for the next shift, and write down anything that ran out or ran low.",
          "Clean and sanitize tools, tins, mats and the bar top; empty and clean the ice well.",
          "Refrigerate vermouth, opened wine and dairy. Cap speed pourers.",
          "Close out every open tab and count your cash before you hand it in.",
        ]),
        points(
          [
            "Start a tab only the way your bar allows, usually with a card kept securely or pre-authorized.",
            "Ring every drink in before or as you serve it, never after.",
            "Count change back to the guest, and keep the drawer closed between transactions.",
            "If a guest leaves without paying, tell your manager. Never chase them outside.",
          ],
          "Cash and tabs",
        ),
        warning(
          "House rules come first",
          "Cash handling, tab and comp policies differ from bar to bar, and some are legal requirements. Learn your bar's written procedures and follow them exactly.",
        ),
        ask(
          "What is a par level?",
          "The amount of an item to stock for a typical shift",
          [
            "The least you can run on before you must reorder",
            "The house pour for each spirit",
            "The price of a drink before tax and tip",
          ],
          "Par is the target you restock to, so you never run out mid-shift and never overstock things that spoil.",
        ),
        situation(
          "At close, the par for limes is 30 and you have 8 left. What do you do?",
          "Note it on the prep or order list so the opener has enough",
          [
            "Nothing; the opener will notice",
            "Juice the 8 limes now so they're ready tomorrow",
            "Cut the 8 limes into wedges for tomorrow",
          ],
          "Whatever ran low gets written down for the next shift. Juicing or cutting tonight doesn't fix the shortfall, and whole fruit keeps far better than cut fruit or juice.",
        ),
        situation(
          "A guest walks out without closing their tab. What do you do?",
          "Tell your manager right away",
          [
            "Run after them to the parking lot",
            "Void the tab so the register balances",
            "Pay it from your tips and say nothing",
          ],
          "Your manager knows the bar's procedure, and chasing a guest outside can get someone hurt.",
        ),
      ],
    },
    {
      id: "beer-and-wine",
      title: "Beer and wine service",
      summary: "Pouring draft, opening still wine, and measured by-the-glass pours.",
      blocks: [
        text(
          "Many guests at a cocktail bar order beer or wine, and they notice when it's done carelessly. A flat beer or a short wine pour costs the bar a regular as surely as a bad Martini.",
        ),
        steps("Pouring a draft beer", [
          "Use a clean, room-temperature or chilled glass. Never a frozen one, and never one with a film or lipstick.",
          "Hold the glass at a 45-degree angle just below the faucet, without letting the faucet touch the glass or the beer.",
          "Open the faucet fully in one motion and let the beer run down the side.",
          "As it fills, tilt the glass upright and pour down the middle to build about an inch of foam.",
          "Close the faucet fully and serve.",
        ]),
        steps("Opening still wine", [
          "Present the bottle label-first to the guest who ordered it.",
          "Cut the foil below the lip of the bottle with the knife on your wine key, and remove it.",
          "Set the tip of the screw just off center, twist it straight down, leaving one turn showing.",
          "Lever the cork out slowly and quietly, then wipe the lip of the bottle.",
          "Pour a taste for the guest who ordered, then serve the table.",
        ]),
        points(
          [
            "By the glass, pour your bar's measured house pour every time, usually 5 or 6 oz. Use a measure or a marked glass.",
            "One US standard drink is 5 oz of 12% wine or 12 oz of 5% beer.",
            "Re-cork opened still wine, date it, and refrigerate it. Follow your bar's limit for how long it's poured.",
          ],
          "By the glass",
        ),
        situation(
          "Your draft pours are coming out almost all foam. What do you check first?",
          "That you open the faucet fully and pour down the side of a clean glass",
          [
            "That you open the faucet halfway so it pours more slowly",
            "That the glass comes straight from the freezer, ice cold",
            "That the faucet sits in the beer as it fills, to calm it",
          ],
          "A half-open faucet churns the beer into foam, frozen glasses make it foam, and a faucet in the beer is unsanitary. If good technique doesn't fix it, tell your manager: the line's temperature or pressure may be off.",
        ),
        ask(
          "About how much foam should a draft beer have when it's served?",
          "About an inch",
          ["None at all", "A thin film", "Half the glass"],
          "Around an inch of foam carries the beer's aroma. No head usually means a dirty glass or a flat pour.",
        ),
        situation(
          "A guest asks why their glass of wine looks smaller than their friend's. What should already be true?",
          "Every glass is poured to the same measured house pour",
          [
            "Regulars get a bigger pour",
            "The bartender judges each pour by eye",
            "The last glass in a bottle is poured bigger to finish it",
          ],
          "A measured pour is fair to every guest, keeps costs right, and lets you count how much a guest has had.",
        ),
      ],
    },
    {
      id: "responsible-service",
      title: "Responsible service",
      summary: "Checking ID, recognizing intoxication, and refusing service with care.",
      blocks: [
        text(
          "In the US, it's illegal to serve alcohol to anyone under 21, with narrow exceptions in a few states. In most states it's also illegal to serve anyone who is visibly intoxicated. Bartenders and their employers can be held responsible for what happens after a guest leaves. Laws vary by state, and many states require a certified responsible-service course. This lesson is an introduction, not a certification.",
        ),
        steps("Checking ID", [
          "Check ID for anyone who looks under your bar's policy age, often 30 or 40.",
          "Accept only valid, unexpired, government-issued photo ID, like a driver's license or passport.",
          "Compare the photo and description to the person in front of you.",
          "Check the date of birth. If you're in any doubt, don't serve.",
        ]),
        points(
          [
            "Changes in behavior: louder, more argumentative, or overly friendly.",
            "Impaired judgment: careless with money, drinking faster.",
            "Slowed reactions: slurred speech, losing their train of thought.",
            "Loss of coordination: stumbling, spilling drinks.",
          ],
          "Signs of intoxication",
        ),
        warning(
          "Cutting someone off",
          "Be calm, private and firm. Don't argue, and don't make it public. Offer water, food or a non-alcoholic drink, help arrange a safe ride home, and tell your manager.",
        ),
        ask(
          "In the US, how much alcohol is in one standard drink?",
          "About 14 grams: 1½ oz of 80-proof spirit",
          [
            "About 28 grams: a double shot of spirit",
            "Whatever is in one cocktail or glass",
            "About 7 grams: half a shot of spirit",
          ],
          "One US standard drink is about 14 g of pure alcohol: 12 oz of 5% beer, 5 oz of 12% wine, or 1½ oz of 80-proof spirit. Many cocktails contain more than one.",
        ),
        situation(
          "A guest is slurring and has spilled their drink. They ask for another. What's best?",
          "Calmly refuse, offer water or food, and help with a safe ride",
          [
            "Serve a weaker drink",
            "Serve one more and then cut them off",
            "Slow down and serve them in twenty minutes",
          ],
          "In most states it's illegal to serve a visibly intoxicated guest, and it's never safe. Refuse kindly and help them get home.",
        ),
        situation(
          "A guest hands you an out-of-state license you've never seen before. What do you do?",
          "Check it against your bar's ID guide or scanner before serving",
          [
            "Serve them; nobody can know every state's license",
            "Serve them if the photo looks right",
            "Accept it if their friends vouch for them",
          ],
          "Unfamiliar doesn't mean invalid, but you still have to verify it. An ID guide or scanner shows what each state's license should look like.",
        ),
      ],
    },
    {
      id: "scenarios-checking-id",
      title: "Scenarios: checking ID",
      summary:
        "An expired license, an ID that doesn't look right, and a round ordered for a table with someone under 21.",
      blocks: [
        text(
          "Work through each situation as if you're behind the bar. Every response is explained. Choose an unsafe one and you'll replay the scenario, the way you'd want to practice before it happens for real.",
        ),
        { kind: "scenario", scenarioId: "expired-license" },
        { kind: "scenario", scenarioId: "the-borrowed-id" },
        { kind: "scenario", scenarioId: "round-for-the-table" },
      ],
    },
    {
      id: "scenarios-cutting-off",
      title: "Scenarios: cutting someone off",
      summary:
        "A regular who's had too much, a guest who argues, a drink bought for an intoxicated friend, and a double at last call.",
      blocks: [
        text(
          "Refusing service is a skill. These scenarios practice saying no kindly, privately and firmly, and getting your manager involved.",
        ),
        { kind: "scenario", scenarioId: "one-more-round" },
        { kind: "scenario", scenarioId: "the-guest-who-argues" },
        { kind: "scenario", scenarioId: "buying-for-a-friend" },
        { kind: "scenario", scenarioId: "a-double-to-finish" },
      ],
    },
    {
      id: "scenarios-safe-ride",
      title: "Scenarios: getting guests home safely",
      summary: "An intoxicated guest who plans to drive.",
      blocks: [
        text(
          "Keeping an impaired guest from driving is one of the most important things you'll do behind a bar. Procedures vary by bar and state; the steps below are what they share.",
        ),
        { kind: "scenario", scenarioId: "keys-on-the-bar" },
        situation(
          "An intoxicated guest's friend offers to drive them home, but the friend has had several drinks too. What do you do?",
          "Suggest a taxi or rideshare for both of them, and tell your manager",
          [
            "Let the friend drive; it's their decision",
            "Give the friend a coffee first, then let them drive",
            "Ask the friend how many drinks they've had and decide from that",
          ],
          "Coffee doesn't sober anyone up, and a driver who's been drinking is no safer as a designated driver. Make a ride easy to say yes to, and bring your manager in.",
        ),
      ],
    },
  ],
};
