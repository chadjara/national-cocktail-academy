import { ask, critical, points, situation, standard, steps, text, tip, warning } from "../helpers";
import type { CourseInput } from "../schema";

/**
 * What a new bartender needs before their first drink, in twelve short
 * lessons. Condensed from the full courses in Go Deeper, which it must never
 * contradict: techniques come from the shared standards, and which full
 * lessons each of these covers is recorded in ../moves.ts.
 */
export const essentials: CourseInput = {
  id: "essentials",
  group: "essentials",
  title: "Essentials",
  summary:
    "What you need before your first drink: the tools, the bottles, the moves, and serving people safely.",
  icon: { kind: "tool", tool: "boston-shaker" },
  lessons: [
    {
      id: "station-and-tools",
      title: "Your station and tools",
      summary: "Where everything lives, and what each tool is for.",
      blocks: [
        text(
          "You work from a well: an ice bin in the middle, the most-poured bottles in a rail in front of it, and your tools within one step.",
          "Speed comes from never searching. Every tool and bottle has one home, and it goes back there the moment you're done with it.",
        ),
        {
          kind: "tools",
          tools: ["jigger", "boston-shaker", "hawthorne-strainer", "fine-strainer"],
        },
        { kind: "tools", tools: ["mixing-glass", "barspoon", "julep-strainer", "muddler"] },
        steps("Before every shift", [
          "Fill the ice well and put the scoop in its holder.",
          "Set out your tools in the same order every time.",
          "Juice citrus, cut garnishes, and label and date everything you prep.",
          "Stock glasses and napkins, so you never leave the well mid-order.",
        ]),
        situation(
          "Mid-rush, you finish scooping ice for a round. Where does the scoop go?",
          "Back in its holder, outside the ice",
          [
            "Buried in the ice, ready for the next round",
            "In a pint glass on the bar mat",
            "On the bar top, next to the tins",
          ],
          "A scoop left in the ice puts a handle your hands have touched into ice that goes into drinks. Some health codes allow a scoop to stand in the ice with its handle up, but a holder is the safer habit.",
        ),
        ask(
          "Which two tools do you reach for to make a stirred drink?",
          "Mixing glass and barspoon",
          ["Shaker tins and Hawthorne strainer", "Jigger and muddler", "Shaker tins and barspoon"],
          "Stirred drinks are made in a mixing glass with a long barspoon. Tins are for shaking.",
        ),
      ],
    },
    {
      id: "measuring",
      title: "Measuring",
      summary: "A jigger on every pour, and the same order every time.",
      blocks: [
        text(
          "A quarter ounce too much lime and a Daiquiri is sharp; too little and it's flat. Measure every pour with a jigger, filled level with the rim.",
          "Our recipes start from the official IBA specs wherever there is one. Many US bars pour the same drinks bigger. Both are right, and behind a bar, the house recipe wins.",
        ),
        { kind: "tools", tools: ["jigger"] },
        standard("build-order"),
        tip(
          "Making several at once",
          "Pour the same ingredient into every tin or glass before you pick up the next bottle. Every drink in the round gets the same build.",
        ),
        situation(
          "A coworker's drinks come out smaller than yours from the same recipe. You watch them pour. What's the likely cause?",
          "They stop each pour just below the rim of the jigger",
          [
            "They pour the spirit before the juice",
            "They use a different brand of gin",
            "They pour over the tin instead of the bar",
          ],
          "Just below the rim is a short pour, on every line of every drink. Fill the jigger level with the edge.",
        ),
        situation(
          "You can't remember whether the syrup went into the Daiquiri in your tin. What do you do?",
          "Dump it and build it again",
          [
            "Add the syrup again to be safe",
            "Shake it and serve it",
            "Ask the guest if they like it sweet",
          ],
          "A guess either doubles the syrup or leaves it out. Building in the same order every time is what stops it happening.",
        ),
      ],
    },
    {
      id: "know-your-bottles",
      title: "Know your bottles",
      summary: "The six base spirits, what goes with them, and well against call.",
      blocks: [
        text(
          "Nearly every cocktail starts with one of six base spirits. Know what each one is and you can read any recipe.",
        ),
        points(
          [
            "Vodka: neutral, with little flavor of its own.",
            "Gin: flavored with botanicals, juniper first.",
            "Rum: distilled from sugarcane. White rum is light; dark rum is rich.",
            "Tequila: made from blue agave. Mezcal is agave too, and often smoky.",
            "Whiskey: distilled from grain and usually aged in wood. Bourbon, rye, Scotch and Irish are the ones you'll pour most.",
            "Brandy: distilled from fruit, usually grapes. Cognac is the best known.",
          ],
          "The base spirits",
        ),
        points(
          [
            "Liqueurs are sweetened and flavored: triple sec, coffee liqueur, Campari.",
            "Vermouth is wine, flavored and fortified. Dry goes in a Martini, sweet in a Manhattan.",
            "Bitters are concentrated, and used by the dash.",
          ],
          "What goes with them",
        ),
        tip(
          "Well and call",
          "A well drink is made with the house bottle from the speed rail. A call drink names the brand. Pour the brand the guest named, and charge for it.",
        ),
        situation(
          'A guest orders "a gin and tonic" and names a gin from your top shelf. Which do you pour?',
          "The gin they named, at its own price",
          [
            "The well gin; tonic hides the difference",
            "The well gin, and mention it if they ask",
            "The gin they named, at the well price",
          ],
          "Naming a brand makes it a call drink. Swapping it without saying so isn't what the guest ordered, and undercharging gives product away.",
        ),
        ask(
          "Which of these belongs in the refrigerator once it's open?",
          "Sweet vermouth",
          ["Triple sec", "Bourbon", "Angostura bitters"],
          "Vermouth is wine, so it goes stale after opening. Keep it cold and use it within a few weeks. Spirits, orange liqueur and bitters are fine on the shelf.",
        ),
        ask(
          "Which spirit is flavored mainly with juniper?",
          "Gin",
          ["Vodka", "White rum", "Tequila"],
          "Juniper is what makes gin taste like gin. Vodka is neutral, rum comes from sugarcane and tequila from agave.",
        ),
      ],
    },
    {
      id: "glassware",
      title: "Glassware",
      summary: "The six glasses you'll use most, and how to handle them.",
      blocks: [
        text(
          "The pattern is simple. Most drinks served up, with no ice, go in stemmed glasses. Short drinks on ice go in a rocks glass. Long drinks go in a tall one.",
        ),
        {
          kind: "glasses",
          items: [
            { glass: "cocktail", use: "The Martini glass. Stirred and shaken drinks served up." },
            { glass: "coupe", use: "Does the same job, and spills less." },
            {
              glass: "rocks",
              use: "Short and heavy, for drinks on ice. Also called an Old Fashioned glass.",
            },
            {
              glass: "highball",
              use: "Tall, for a spirit and a mixer over ice. A Collins is taller and slimmer.",
            },
            { glass: "flute", use: "Tall and narrow, to keep sparkling wine lively." },
            { glass: "wine", use: "A wide bowl, for wine and for a Spritz over ice." },
          ],
        },
        points(
          [
            "Chill every glass a drink is served up in: in a freezer, or with ice water while you mix.",
            "Hold stemmed glasses by the stem and tumblers by the base. Never touch the rim.",
            "Check each one for chips, cracks and lipstick before you fill it.",
          ],
          "Handling glasses",
        ),
        ask(
          "Why do most drinks served without ice go in stemmed glasses?",
          "So the guest's hand doesn't warm the drink",
          [
            "So the drink looks larger",
            "So the drink keeps its bubbles",
            "So there's room to add ice later",
          ],
          "With no ice in the glass, a drink starts warming the moment it's poured. A stem keeps the hand away from it.",
        ),
        situation(
          "A ticket reads: whiskey on the rocks, vodka soda. Which glasses do you set out?",
          "A rocks glass and a highball",
          ["Two rocks glasses", "A coupe and a highball", "A rocks glass and a wine glass"],
          "On the rocks means a short glass with ice. A spirit with a mixer is a long drink, so it needs a tall one.",
        ),
        situation(
          "You're about to strain a Martini and see a small chip on the rim. What do you do?",
          "Take the glass out of service and use another",
          [
            "Turn the chip away from the guest",
            "Use it for a drink on the rocks instead",
            "Rub the chip smooth with a bar towel",
          ],
          "A chip can cut a lip, and a loose piece can end up in the drink. It doesn't go back on the shelf.",
        ),
      ],
    },
    {
      id: "ice",
      title: "Ice",
      summary: "The ingredient in almost every drink, and the one that can hurt someone.",
      blocks: [
        text(
          "Ice chills a drink and waters it down, and that water is part of the recipe. Good ice, used well, is half of a good drink.",
        ),
        standard("ice"),
        points(
          [
            "Cubes: for shaking, stirring and most drinks on ice.",
            "One large cube: melts slowly, for strong drinks that are sipped.",
            "Crushed: chills fast and melts fast, for juleps and tropical drinks.",
            "Up: chilled with ice, then served without any.",
          ],
          "Four ways to serve it",
        ),
        warning(
          "If glass breaks near the ice",
          "Stop using that well at once. Melt all of the ice with hot water, clean the bin and refill it. You can't see glass in ice, so you can't pick it out.",
        ),
        situation(
          "A glass breaks over your ice well on a busy night. What do you do?",
          "Stop using the well and melt all the ice",
          [
            "Pick out the pieces you can see",
            "Scoop out the top layer and carry on",
            "Use the ice only for shaking, then strain",
          ],
          "Broken glass is invisible in ice, and a strainer won't reliably catch it. Bartenders call this burning the ice.",
        ),
        situation(
          "You've shaken a Whiskey Sour to serve on the rocks. What goes in the glass?",
          "Fresh ice",
          ["The ice from the tin", "No ice", "Half fresh ice, half from the tin"],
          "Shaker ice is broken and wet, so it melts fast. Strain over fresh ice.",
        ),
        ask(
          "Why fill a highball glass to the top with ice?",
          "The drink stays colder and waters down more slowly",
          [
            "So the mixer doesn't need to be cold",
            "So the drink never needs mixing",
            "So you can pour less spirit",
          ],
          "A full glass of ice keeps itself cold. A few cubes in a warm glass melt quickly.",
        ),
      ],
    },
    {
      id: "shake-stir-build",
      title: "Shake, stir or build",
      summary: "Three methods, and how to know which one a drink needs.",
      blocks: [
        text(
          "Look at what's in it. Citrus, juice, cream or egg: shake it. All spirits, liqueurs, vermouth and bitters: stir it. A spirit and a fizzy mixer: build it in the glass. A few drinks break the rule, like the Bloody Mary, and each lesson says so.",
          "Shaking mixes hard and adds air. Stirring keeps a drink clear and silky. Building keeps the bubbles.",
        ),
        standard("shake"),
        standard("stir"),
        standard("build"),
        warning(
          "Never shake anything fizzy",
          "Soda, tonic and sparkling wine lose their bubbles in a shaker, and the pressure can push the tins apart. Add them after shaking, never in the shaker.",
        ),
        ask(
          "A recipe calls for vodka, triple sec, lime juice and cranberry juice. How do you mix it?",
          "Shake it",
          ["Stir it", "Build it in the glass", "Pour it straight over ice"],
          "Citrus and juice need a hard shake to mix, chill and add a little air.",
        ),
        situation(
          "A Manhattan comes out cloudy, with ice chips on top. What happened?",
          "It was shaken instead of stirred",
          ["It was stirred for too long", "The glass was too cold", "The vermouth had gone stale"],
          "A Manhattan is all whiskey, vermouth and bitters, so it's stirred to stay clear. Shaking adds air and chips of ice.",
        ),
        ask(
          "About how long is a proper shake?",
          "10 to 15 seconds",
          ["2 to 3 seconds", "About 45 seconds", "A full minute"],
          "That's long enough to chill and dilute most drinks. The tin should be frosty and painfully cold.",
        ),
        situation(
          "Your Gin & Tonics look flat. You stir each one hard to mix it. What do you change?",
          "Lift once, gently, from the bottom",
          [
            "Stir faster, for less time",
            "Shake the gin and tonic together",
            "Add the tonic before the ice",
          ],
          "Hard stirring knocks out the bubbles. One gentle lift with a barspoon is enough to mix it.",
        ),
      ],
    },
    {
      id: "muddle-strain-finish",
      title: "Muddle, strain and finish",
      summary: "Pressing herbs and fruit, keeping bits out of the glass, and the last touch.",
      blocks: [
        text(
          "Some drinks start with something pressed in the glass or tin. Most end with a strainer. Small moves, and guests notice when they're wrong.",
        ),
        standard("muddle"),
        standard("strain"),
        points(
          [
            "Top: add soda or sparkling wine last, so it stays fizzy.",
            "Float: pour slowly over the back of a barspoon, so it sits on the surface.",
            "Rinse: coat the inside of the glass, then pour out the rest.",
          ],
          "Finishing touches",
        ),
        situation(
          "A guest says their Mojito is bitter, and there are shreds of mint in the straw. What went wrong?",
          "The mint was pounded instead of pressed",
          ["There wasn't enough mint", "The soda went in last", "The rum was poured too early"],
          "Torn mint turns bitter and clogs the straw. A few gentle presses are enough.",
        ),
        ask(
          "Which strainer fits over a shaker tin?",
          "Hawthorne strainer",
          ["Julep strainer", "Fine strainer on its own", "The muddler, held flat"],
          "The Hawthorne's spring is made to fit a tin. A julep strainer sits inside a mixing glass, and a fine strainer is held under the first one.",
        ),
        situation(
          "A shaken drink served up has ice chips floating on it. What would have caught them?",
          "A fine strainer held under the Hawthorne",
          [
            "A longer, harder shake",
            "A julep strainer in place of the Hawthorne",
            "A larger glass",
          ],
          "A hard shake always breaks off small chips. Double straining catches them.",
        ),
      ],
    },
    {
      id: "garnishes",
      title: "Garnishes",
      summary: "Twists, wedges and rims, and why they're part of the recipe.",
      blocks: [
        text(
          "A garnish does a job. A lemon twist puts citrus oil on the surface, so it's the first thing the guest smells. A lime wedge lets them decide how sour they want it.",
        ),
        standard("garnish"),
        points(
          [
            "Twist: a strip of peel for its oil. Martini, Cosmopolitan, Old Fashioned.",
            "Wedge: for the guest to squeeze. Gin & Tonic, Cuba Libre.",
            "Wheel or slice: a thin round or half-moon on the rim or in the glass. Gimlet, Negroni.",
            "Cherry or olive: on a pick or in the glass. Manhattan, Martini.",
            "Herb sprig: a light slap wakes up the aroma. Mojito, Mint Julep.",
          ],
          "Which garnish does what",
        ),
        tip(
          "Salt and sugar rims",
          "Ask first. Wet the outside of half the rim, roll it, and tap off the loose grains. Half a rim lets the guest choose with each sip, and nothing falls into the drink.",
        ),
        ask(
          "Which side of a twist faces the drink when you pinch it?",
          "The colored skin side",
          [
            "The white pith side",
            "Either side works the same",
            "Neither; drop it in without pinching",
          ],
          "The oil is in the skin. Facing it toward the drink sprays the oil across the surface.",
        ),
        situation(
          "It's busy, and the garnish tongs have gone missing. How do you add a lime wedge?",
          "Get clean tongs or use a pick",
          [
            "Use your fingers; you washed them earlier",
            "Pick it up with a bar towel",
            "Leave the garnish off until it's quieter",
          ],
          "A garnish is food that goes in someone's mouth, so bare hands stay off it. A pick does the job until you find the tongs.",
        ),
        situation(
          "A guest says their Margarita is salty all the way down. What happened?",
          "Salt got inside the rim and fell in",
          [
            "The salt was too coarse",
            "Only half the rim was salted",
            "The glass was too cold for salt",
          ],
          "Salt belongs on the outside edge only. Anything on the inside ends up in the drink.",
        ),
      ],
    },
    {
      id: "orders-and-rounds",
      title: "Ordering lingo and rounds",
      summary: "What guests mean, and which drink to make first.",
      blocks: [
        text(
          "Guests order in shorthand, and every word changes the drink. If an order could mean two things, ask. Then repeat it back.",
        ),
        points(
          [
            "Neat: poured straight into a glass. No ice, not chilled.",
            "Up: chilled with ice, then strained into a stemmed glass with none.",
            "On the rocks: over ice, in a rocks glass.",
            "Tall: the same spirit with more mixer, in a taller glass.",
            "Double: twice the spirit, charged as a double.",
            "A back: something alongside in its own glass, like a water back.",
          ],
          "Every drink",
        ),
        points(
          [
            "Dry: less vermouth.",
            "Dirty: with olive brine.",
            "Perfect: half sweet vermouth, half dry.",
            "With a twist: a citrus peel, usually lemon.",
          ],
          "Martinis and Manhattans",
        ),
        steps("Making a round", [
          "Set out every glass first, so you can see the whole order.",
          "Make stirred drinks first. They hold up longest.",
          "Shaken drinks next.",
          "Anything with soda, sparkling wine or draft beer after that, so it arrives fizzy.",
          "Garnish everything and send it out together.",
        ]),
        situation(
          'A guest orders "bourbon, neat, water back". What do you serve?',
          "Bourbon with no ice, and a separate glass of water",
          [
            "Bourbon on ice with a splash of water",
            "Bourbon and water, mixed in a tall glass",
            "Chilled bourbon in a stemmed glass, and a glass of water",
          ],
          "Neat means no ice and no chilling. A back comes in its own glass, so the guest decides what to do with it.",
        ),
        situation(
          "A ticket has a Martini, a Daiquiri and a French 75. Which do you finish last?",
          "The French 75",
          ["The Martini", "The Daiquiri", "Whichever is listed last"],
          "A French 75 is topped with sparkling wine, which goes flat while it waits.",
        ),
        situation(
          "A guest asks for their vodka soda tall. What changes?",
          "More soda in a taller glass, same vodka",
          [
            "Twice the vodka in the usual glass",
            "More vodka and more soda in a taller glass",
            "Less ice, so there's more to drink",
          ],
          "Tall means longer, not stronger. More spirit is a double, and it's charged as one.",
        ),
      ],
    },
    {
      id: "clean-bar-and-allergens",
      title: "A clean bar and allergens",
      summary: "The habits inspectors look for, and what can make a guest ill.",
      blocks: [
        text(
          "Everything you make goes into someone's mouth. Clean as you go, and know what's in every drink you serve.",
        ),
        points(
          [
            "Wash your hands often, and always after money, trash or your face.",
            "Rinse tins, strainers and spoons between drinks.",
            "Keep the ice well for ice only. No bottles, fruit or glasses in it.",
            "Label and date every juice and syrup you prep.",
          ],
          "Clean as you go",
        ),
        points(
          [
            "Nuts: orgeat is almond syrup, and it's in every Mai Tai. Amaretto and other nut liqueurs count too.",
            "Egg: the foam on many sours, including the Pisco Sour.",
            "Dairy: anything made with cream, like an Alexander or a White Russian.",
            "Fish: most Worcestershire sauce contains anchovies, so a Bloody Mary isn't safe for a fish allergy, or vegetarian.",
            "Gluten: most beer.",
          ],
          "Where allergens hide",
        ),
        tip(
          "Raw egg",
          "Raw egg can carry illness. Use pasteurized egg white where you can, and follow your bar's menu warning.",
        ),
        warning(
          "Never guess with an allergy",
          "Tell the guest what's in the drink and check the label if you're not sure. Use clean tools. If you can't be certain, say so and suggest something else.",
        ),
        critical(
          "allergens",
          situation(
            "A guest with a nut allergy orders a Mai Tai. What do you do?",
            "Tell them it has almond syrup and suggest another drink",
            [
              "Make it with only a few drops of the orgeat",
              "Make it; orgeat is just a sweet syrup",
              "Swap the orgeat for the same amount of amaretto",
            ],
            "Orgeat is made from almonds, and even a trace can be dangerous. Say what's in it and help them choose.",
          ),
        ),
        critical(
          "allergens",
          situation(
            "You've just shaken a sour with egg white. The next order is a Daiquiri for a guest with an egg allergy. What do you do?",
            "Use clean tins, strainer and jigger",
            [
              "Use the same tins; the ice rinses them",
              "Shake out the last drops, then carry on",
              "Double strain it, so no egg gets through",
            ],
            "A strainer doesn't remove egg, and a quick shake-out leaves plenty behind. Properly washed tools keep one guest's drink out of another's.",
          ),
        ),
        situation(
          "You've just taken cash, and a drink needs its garnish. What do you do first?",
          "Wash your hands",
          [
            "Wipe them on a bar towel",
            "Use the tongs and carry on",
            "Rinse your fingers in the ice well",
          ],
          "Money is one of the dirtiest things you'll touch. Wash before you go back to glasses, tools and garnishes.",
        ),
      ],
    },
    {
      id: "checking-id",
      title: "Checking ID",
      summary: "Who to check, what counts, and what to do when something's off.",
      blocks: [
        text(
          "In the US it's illegal to serve alcohol to anyone under 21, with narrow exceptions in a few states. You and your bar can both be held responsible. Laws vary by state, and many require a certified course. This lesson isn't one.",
        ),
        steps("Every time", [
          "Ask anyone who looks under your bar's policy age, often 30 or 40.",
          "Accept only valid, unexpired, government-issued photo ID.",
          "Compare the photo to the person, and check the date of birth.",
          "If anything is in doubt, don't serve. Ask your manager.",
        ]),
        { kind: "scenario", scenarioId: "expired-license" },
        { kind: "scenario", scenarioId: "the-borrowed-id" },
        critical(
          "checking-id",
          situation(
            "A guest who looks about 22 orders a beer. They say their ID is in the car. What do you do?",
            "Wait until you've checked the ID to serve them",
            [
              "Serve the beer while they go and get it",
              "Ask for their birth date, and serve if it adds up",
              "Serve one beer, then ask again for the next",
            ],
            "No ID, no alcohol. A birth date anyone can say out loud proves nothing, and one drink is still serving.",
          ),
        ),
        critical(
          "checking-id",
          ask(
            "Which of these can you accept as proof of age?",
            "A current passport",
            [
              "A college ID with a photo",
              "A driver's license that expired last week",
              "A photo of a birth certificate",
            ],
            "It has to be valid, government-issued and have a photo. A current driver's license, state ID or passport all work.",
          ),
        ),
      ],
    },
    {
      id: "cutting-someone-off",
      title: "Cutting someone off",
      summary: "Spotting when a guest has had enough, and saying no kindly.",
      blocks: [
        text(
          "In most states it's against the law to serve a guest who is visibly intoxicated. Saying no is part of the job, and done well it looks after them.",
          "Keep count. One US standard drink is 1½ oz of 80-proof spirit, 5 oz of wine or 12 oz of regular beer. Many cocktails hold more than one.",
        ),
        points(
          [
            "Louder, more argumentative or overly friendly.",
            "Drinking faster, or careless with money.",
            "Slurred speech, or losing their train of thought.",
            "Stumbling or spilling.",
          ],
          "What to watch for",
        ),
        steps("How to say no", [
          "Be calm, private and brief. Don't argue, and don't count drinks out loud.",
          "Offer water, food or something without alcohol.",
          "Help them find a safe ride home.",
          "Tell your manager and the rest of the bar.",
        ]),
        { kind: "scenario", scenarioId: "one-more-round" },
        { kind: "scenario", scenarioId: "keys-on-the-bar" },
        critical(
          "cutting-off",
          situation(
            'A guest is unsteady and slurring. They ask for "just a light beer". What do you do?',
            "Say no kindly, and offer water and food",
            [
              "Serve it; light beer is weaker than a cocktail",
              "Serve half a glass, so they slow down",
              "Serve it, and make it their last one",
            ],
            "Once a guest is visibly intoxicated, no alcohol is the right answer, whatever the strength or size.",
          ),
        ),
        critical(
          "cutting-off",
          situation(
            "You've stopped serving a guest, and they walk to the other end of the bar. What do you do?",
            "Tell your coworkers and your manager",
            [
              "Leave it; the other bartender will judge for themselves",
              "Announce to the bar that they've been cut off",
              "Let them order there if they seem calmer",
            ],
            "A refusal only works if the whole team knows. Do it quietly, so the guest keeps their dignity.",
          ),
        ),
      ],
    },
  ],
};
