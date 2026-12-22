import { ask, points, situation, steps, text, tip, warning } from "../helpers";
import type { CourseInput } from "../schema";

export const technique: CourseInput = {
  id: "technique",
  group: "foundations",
  title: "Technique",
  summary:
    "Build order, shaking, stirring, building, muddling, straining, tasting for balance and zero-proof drinks: the moves behind every drink, and when to use each.",
  icon: { kind: "tool", tool: "boston-shaker" },
  lessons: [
    {
      id: "build-order",
      title: "Build order",
      summary: "Ice, then the spirit, then everything else, the same way on every drink.",
      blocks: [
        text(
          "Most bars build drinks starting with ice and the spirit. Fill the glass or tin with ice, pour the base spirit, then add the modifiers, juices and syrups. Then shake, stir or top it. It's fast, it keeps everything cold from the first pour, and the most important ingredient never gets forgotten.",
          "The exact order varies from bar to bar, so learn your house way. What matters is that you build every drink the same way, every time. That's how you avoid missing an ingredient or pouring one twice when the bar is busy.",
        ),
        steps("A typical build", [
          "Ice in the glass or shaker tin.",
          "The base spirit.",
          "Liqueurs and modifiers, like vermouth or triple sec.",
          "Juices, syrups and dashes of bitters.",
          "Shake or stir and strain, or top with the mixer for a built drink.",
        ]),
        tip(
          "Several drinks at once",
          "Ice all the glasses or tins first. Then pour the same ingredient into each one before moving on to the next, so every drink in the round gets the same build.",
        ),
        ask(
          "In most bars, what goes into a highball glass first?",
          "Ice",
          ["The spirit", "The mixer", "A squeeze of lime"],
          "Ice first, then the spirit, then the mixer. A glass full of ice keeps the drink cold from the first pour.",
        ),
        situation(
          "Mid-rush, you can't remember whether the syrup went into the Daiquiri in your tin. What do you do?",
          "Dump it and build it again, in your usual order",
          [
            "Add the syrup again to be safe",
            "Shake it and serve it; it's probably in there",
            "Ask the guest whether they like it sweet",
          ],
          "A guess either doubles the syrup or leaves it out. Rebuilding costs a few seconds; a remake after the guest tastes it costs much more. A fixed build order is what stops it happening.",
        ),
      ],
    },
    {
      id: "shaking",
      title: "Shaking",
      summary: "When to shake, how hard and how long, and the dry shake for egg white.",
      blocks: [
        text(
          "Shaking is violent on purpose. It chills fast, adds water, and whips air into the drink, giving it a lively, frothy texture. That's right for drinks with citrus, juice, dairy, egg or other ingredients that need to be fully mixed.",
          "The bartender's rule: if a drink has citrus, juice, cream or egg, shake it. If it is all spirits, liqueurs, vermouth and bitters, stir it. The exceptions: long drinks of spirit, juice and a fizzy mixer, like a Cuba Libre, are built in the glass so the bubbles survive, and the Bloody Mary is stirred or rolled so the tomato doesn't foam.",
        ),
        steps("A good shake", [
          "Fill the tin with plenty of ice, about two-thirds full or more.",
          "Seal it and shake hard, so the ice travels the full length of the tin.",
          "Shake for about 10 to 15 seconds, until the outside of the tin is frosty and painfully cold.",
          "Open and strain right away; don't let it sit on the ice.",
        ]),
        points(
          [
            "Dry shake: shake without ice first, then add ice and shake again. Whips egg white into a thick foam.",
            "Reverse dry shake: shake with ice, strain out the ice, then shake again without it. Many bartenders find it gives a better foam.",
          ],
          "Egg white drinks",
        ),
        warning(
          "Raw egg",
          "Use fresh, pasteurized egg white where you can. Tell guests when a drink contains raw egg, and ask before you make one: egg is a common allergen, and vegans don't drink it.",
        ),
        ask(
          "What is a dry shake?",
          "Shaking without ice to whip egg white into a foam",
          [
            "Shaking with crushed ice for extra chill",
            "Shaking an empty tin with ice to chill it",
            "Shaking for a few seconds only, for less dilution",
          ],
          "Egg white foams best without ice in the tin. Dry shake first, then shake again with ice to chill.",
        ),
        situation(
          "Your egg-white Whiskey Sour has a thin, bubbly foam that's gone in a minute. What's the fix?",
          "Dry shake longer and harder, or try a reverse dry shake",
          [
            "Add more syrup so the foam holds",
            "Stir it instead, so the foam isn't knocked out",
            "Shake it with crushed ice",
          ],
          "A flat foam means the egg white wasn't whipped enough. Shaking without ice, before or after the iced shake, builds a thick, stable head.",
        ),
      ],
    },
    {
      id: "stirring",
      title: "Stirring",
      summary: "Why spirit-forward drinks are stirred, and what good dilution looks like.",
      blocks: [
        text(
          "Stirring chills and dilutes a drink gently without adding air. The result is clear, silky and heavy on the tongue, which is exactly what a Martini or Manhattan should be. Shake one and it turns cloudy, thin and full of ice chips.",
        ),
        steps("Stirring a drink", [
          "Fill a mixing glass about two-thirds with fresh, dry ice, then add the ingredients.",
          "Stir smoothly for 20 to 30 seconds. Listen: a good stir is nearly silent.",
          "Taste with a straw: it should be cold and smooth, not hot with alcohol, and not watery.",
          "Strain with a julep strainer into a chilled glass.",
        ]),
        situation(
          "A Manhattan reaches the guest cloudy, with tiny bubbles and ice chips. What happened?",
          "It was shaken instead of stirred",
          ["The vermouth was old", "It wasn't stirred long enough", "The glass wasn't chilled"],
          "Shaking whips air and ice shards into an all-spirit drink. Old vermouth tastes flat and an under-stirred drink tastes hot, but neither turns it cloudy.",
        ),
        ask(
          "About how long do you stir a drink with cubed ice?",
          "20 to 30 seconds",
          ["3 to 5 seconds", "About 10 seconds, like a shake", "2 minutes"],
          "Stirring is gentler than shaking, so it takes longer to chill and dilute properly.",
        ),
      ],
    },
    {
      id: "building",
      title: "Building",
      summary: "Making a drink directly in the glass, and keeping the bubbles in a highball.",
      blocks: [
        text(
          "Built drinks are made straight in the glass they're served in. It's the fastest method and suits highballs, simple duos and drinks topped with something sparkling.",
        ),
        steps("Building a highball", [
          "Fill the glass to the top with fresh ice. More ice melts slower, not faster.",
          "Pour the spirit.",
          "Top with the mixer, poured gently down the inside of the glass or a barspoon to keep the bubbles.",
          "Give one gentle lift with a barspoon from the bottom. Don't stir hard; it knocks the fizz out.",
          "Garnish and serve.",
        ]),
        tip(
          "Full glass of ice",
          "A glass full of ice stays cold, so the ice melts slowly. A few cubes in a warm glass melt fast and water the drink down.",
        ),
        ask(
          "How should you mix a Gin & Tonic once the tonic is in?",
          "One gentle lift with a barspoon",
          [
            "Stir it a few times so the gin is mixed in",
            "Stir hard for 20 seconds to chill it",
            "Don't mix it at all",
          ],
          "Gentle mixing keeps the carbonation. Hard stirring knocks out the bubbles, and an unmixed G&T leaves the gin sitting at the bottom.",
        ),
        ask(
          "Why fill a highball glass to the top with ice?",
          "More ice keeps the drink colder and melts more slowly",
          [
            "So you can use less mixer",
            "So the drink looks bigger",
            "Less ice would make the drink stronger",
          ],
          "A full glass of ice chills itself and melts slowly. A half-full glass dilutes faster.",
        ),
      ],
    },
    {
      id: "muddling",
      title: "Muddling",
      summary: "Releasing oils and juice from herbs and citrus without bitterness.",
      blocks: [
        text(
          "Muddling presses herbs, citrus or sugar to release their oils and juice into the drink. How hard you press depends on what you're muddling.",
        ),
        points([
          "Mint (Mojito, Mint Julep): press gently a few times with the sugar. You want aroma, not a paste.",
          "Basil (Gin Basil Smash): press lightly. Pulped basil turns bitter.",
          "Citrus wedges (Caipirinha): press with enough pressure to release the juice and the oils in the peel, without grinding the bitter pith.",
          "Citrus with herbs (Whiskey Smash): press the lemon wedges for juice, the mint just enough to bruise it, then shake and double strain.",
        ]),
        steps("Muddling a Mojito", [
          "Put the mint, sugar and lime juice in the bottom of the glass.",
          "Press the mint gently with the muddler, twisting a little. Bruise it, don't shred it.",
          "Add a splash of soda and fill the glass with ice.",
          "Add the rum, top with soda and lift gently to mix.",
        ]),
        situation(
          "A guest says their Mojito tastes bitter and grassy, and there are shreds of mint in the straw. What went wrong?",
          "The mint was pounded and torn instead of pressed",
          [
            "There wasn't enough sugar",
            "The mint wasn't muddled long enough",
            "The soda went in before the rum",
          ],
          "Shredded mint releases bitter, grassy flavors and clogs the straw. Press it gently, just enough to release the oils.",
        ),
        ask(
          "Why does a Caipirinha muddle lime wedges instead of using squeezed juice?",
          "The peel's oils come out as well as the juice",
          [
            "It's faster than juicing limes to order",
            "Muddled lime is less sour than juice",
            "Squeezed juice would make it too sour",
          ],
          "The peel's oils are part of the Caipirinha's flavor. The sugar helps scrape them out as you press.",
        ),
      ],
    },
    {
      id: "straining-and-finishing",
      title: "Straining and finishing",
      summary: "Double straining, floats, layers, toppers and rinses.",
      blocks: [
        text(
          "The last few seconds of a drink are often what guests remember. These finishing techniques show up throughout the family courses.",
        ),
        points(
          [
            "Double strain: Hawthorne plus a fine strainer, for smooth drinks without ice chips or herb bits.",
            "Top: add soda or sparkling wine last, after straining, so it stays fizzy.",
            "Float: pour a small amount gently over the back of a barspoon so it sits on top (Dark 'n' Stormy, Penicillin, Irish Coffee cream).",
            "Layer: a heavier ingredient poured gently down the inside of the glass sinks through the drink (the grenadine in a Tequila Sunrise).",
            "Rinse: coat the inside of the glass with a strong spirit and pour out the excess (Sazerac with absinthe).",
          ],
          "Finishing techniques",
        ),
        situation(
          "You pour the rum for a Dark 'n' Stormy and it sinks straight into the ginger beer. How do you get it to sit on top?",
          "Pour it slowly over the back of a barspoon held just above the drink",
          [
            "Pour the rum first, then the ginger beer over it",
            "Stir it in, then let it settle on top",
            "Shake the rum with ice and strain it on top",
          ],
          "Pouring gently over a spoon spreads the rum across the surface so it floats on the ginger beer.",
        ),
        ask(
          "What does it mean to rinse a glass with absinthe?",
          "Coat the inside with absinthe and pour out the excess",
          [
            "Add a barspoon of absinthe to the mixing glass",
            "Float a little absinthe on top at the end",
            "Wash the glass with absinthe, then rinse it with water",
          ],
          "A rinse leaves just a film of the spirit for aroma. It's how the Sazerac gets its absinthe.",
        ),
      ],
    },
    {
      id: "dilution-and-temperature",
      title: "Dilution and temperature",
      summary: "Water from ice is an ingredient. Learn to taste when a drink is ready.",
      blocks: [
        text(
          "Every cold cocktail is part water. As you shake or stir, melting ice adds water that softens the alcohol and opens up the flavors. A shaken sour typically gains around a quarter to a third of its volume in water; a stirred drink a little less. Too little and the drink is hot and harsh. Too much and it's thin.",
          "That's why measuring the time you shake or stir matters as much as measuring the ingredients. It's also why you use fresh, dry ice, and why you serve the drink the moment it's done.",
        ),
        points([
          "Shake: about 10 to 15 seconds, colder and more diluted, with air.",
          "Stir: about 20 to 30 seconds, gentler, silky, no air.",
          "Blend and swizzle: lots of crushed ice, very cold, very diluted. For strong tropical drinks.",
          "Taste every drink with a straw before it goes out.",
        ]),
        situation(
          "A stirred Manhattan tastes hot and harsh. What happened?",
          "It wasn't stirred long enough, so it's under-diluted",
          [
            "It was stirred too long and over-diluted",
            "It needed more sweet vermouth to soften it",
            "The glass was too cold for the whiskey",
          ],
          "Too little dilution leaves the alcohol harsh. Stir longer next time.",
        ),
        situation(
          "Your shaken Daiquiris taste thin and watery. You've been shaking for about 30 seconds with ice that's been sitting in the tin. What's the fix?",
          "Shake for 10 to 15 seconds with fresh, dry ice",
          [
            "Shake even longer so the drink gets colder",
            "Add more lime to brighten it up",
            "Strain it over ice to hide the dilution",
          ],
          "Long shakes with wet ice add too much water. Fresh ice and a hard, short shake give you a cold drink that still tastes of something.",
        ),
      ],
    },
    {
      id: "tasting-and-balance",
      title: "Tasting and fixing balance",
      summary: "Taste every drink, name what's wrong, and fix it before it leaves the bar.",
      blocks: [
        text(
          "A spec gets you close. Tasting gets you there. Citrus changes from week to week, syrups get made a little stronger or weaker, and ice melts differently on a hot night. A bartender who tastes can fix all of that before the guest notices.",
          "Taste with a straw: dip it in, cover the top with your finger, and lift out a few drops. Never sip from the tin or the glass. Then ask yourself four questions, in this order.",
        ),
        steps("Four questions for every drink", [
          "Is it cold enough? If not, it needs more time on the ice, not more of anything else.",
          "Strong: is the spirit hot and harsh (needs dilution), or is it watery (too much)?",
          "Sweet and sour: does one stand out? Sharp means it needs a little sweetener; cloying means it needs a little citrus.",
          "Bitter and aroma: is it flat and one-note? Check the bitters and the garnish.",
        ]),
        points(
          [
            "Adjust in small steps: about a barspoon, roughly 5 ml, of syrup or citrus at a time, then taste again.",
            "Fix the cause, not the symptom. If the lime this week is extra sharp, adjust the syrup for the whole shift and tell the team.",
            "Too watery can't be fixed in the glass. Remake it with fresh ice and a shorter shake or stir.",
            "If a guest sends a drink back, thank them, taste it, and remake it to their taste. They're not wrong about what they like.",
          ],
          "Correcting a drink",
        ),
        situation(
          "You taste a Daiquiri before straining and it's cloying: sweet first, lime second. What do you do?",
          "Add a little lime, about a barspoon, shake briefly and taste again",
          [
            "Add more rum to cover the sweetness",
            "Shake it longer so the water thins the sugar",
            "Serve it; Daiquiris are meant to be sweet",
          ],
          "Sweet and sour balance each other. A small amount of the missing side fixes it; more rum or more water only makes a bigger, flatter drink.",
        ),
        situation(
          "Since a new case of limes came in, every Gimlet tastes sharp and sour, though you're measuring the spec exactly. What's the best fix?",
          "Taste the lime, nudge the syrup up a little for this batch, and tell the team",
          [
            "Cut the lime in half on every drink",
            "Keep the spec exactly; it's correct on paper",
            "Switch to bottled lime juice until the case runs out",
          ],
          "Citrus varies, and the spec assumes average fruit. A small, shared adjustment keeps every drink the same, whoever makes it.",
        ),
        situation(
          "A guest sends back their Whiskey Sour as too sour. Your spec and measures were right. What do you do?",
          "Thank them and remake it a touch sweeter, tasting it first",
          [
            "Explain politely that it's the house spec and can't change",
            "Stir a spoonful of sugar into the drink they have",
            "Add more whiskey to the drink to soften the sourness",
          ],
          "Taste is personal, and the guest is the one drinking it. Remake it to their taste, and taste it yourself before it leaves the bar.",
        ),
      ],
    },
    {
      id: "zero-proof",
      title: "Zero-proof drinks",
      summary: "What they are, how to balance one, and why they get the same care.",
      blocks: [
        text(
          "A zero-proof drink is a mixed drink made without alcohol, and more guests ask for one every year: drivers, people who don't drink, guests pacing themselves. Make it with the same care, the same glass and the same garnish as anything else on the menu. Nobody should feel they ordered the kids' drink.",
          "Taking the spirit out of a cocktail doesn't make a zero-proof drink. Spirit gives a drink body, warmth and a dry backbone; without it, juice and syrup taste thin and sweet. You have to rebuild that backbone.",
        ),
        points(
          [
            "Backbone: something with body or bite to stand in for the spirit, like strong tea, a non-alcoholic spirit, verjus, ginger or a savory element.",
            "Sour: fresh citrus, as in any sour.",
            "Sweet: start with less syrup than the original. Without the spirit's dry bite, the same sugar tastes sweeter.",
            "Length and texture: soda, tonic or ginger beer, or a shake with egg white or aquafaba.",
            "Aroma: a twist, a herb sprig, grated spice. The garnish matters more, not less.",
          ],
          "A zero-proof template",
        ),
        warning(
          "Bitters contain alcohol",
          "Angostura aromatic bitters are about 45% alcohol by volume. A dash adds very little, but a guest avoiding alcohol completely, for health, religion or recovery, may want none at all. Tell them and leave it out. Non-alcoholic products can also contain up to 0.5% alcohol; check the label if a guest asks.",
        ),
        situation(
          "A guest asks for something like a Paloma, but without alcohol. What do you make?",
          "Grapefruit soda, lime and a pinch of salt, in a highball",
          [
            "Grapefruit soda over ice in a pint glass with a straw",
            "A Paloma with half the tequila",
            "Grapefruit juice and syrup, shaken and served up",
          ],
          "Same glass, same salt and lime, same care. If you stock a non-alcoholic agave spirit, it adds backbone. Half the tequila is still alcohol, and plain soda in a pint glass isn't a drink anyone will order twice.",
        ),
        ask(
          "You make a Daiquiri with the rum left out. What happens, and what's the fix?",
          "Thin and too sweet; cut the syrup, add body",
          [
            "It tastes the same, just weaker",
            "It tastes too sour; add more syrup",
            "It won't shake properly; stir it instead",
          ],
          "The rum carried body and dryness. Without it, the sugar takes over. Rebalance with less syrup and a backbone ingredient.",
        ),
        situation(
          "A guest ordering a zero-proof drink asks whether there's any alcohol in the Angostura you were about to dash in. What do you tell them?",
          "Yes, about 45%, so leave it out unless they're fine",
          [
            "No. Bitters are a flavoring, not a spirit",
            "Only orange bitters contain alcohol, not Angostura",
            "You're not sure, so you'll add it anyway",
          ],
          "Aromatic bitters are high-proof. Be honest, and let the guest decide.",
        ),
      ],
    },
    {
      id: "method-drill",
      title: "Method drill",
      summary: "Shake, stir, build, blend or swizzle? Pick the right method for classic drinks.",
      blocks: [
        text(
          "Think about what's in the drink. Citrus, juice, cream or egg means shake. All spirits means stir, or build it over ice in the glass.",
        ),
        {
          kind: "drill",
          cocktailIds: [
            "daiquiri",
            "dry-martini",
            "gin-and-tonic",
            "whiskey-sour",
            "manhattan",
            "pina-colada",
            "cosmopolitan",
            "negroni",
            "queens-park-swizzle",
            "old-fashioned",
            "moscow-mule",
            "espresso-martini",
          ],
          facets: ["method"],
          mode: "rotate",
        },
      ],
    },
  ],
};
