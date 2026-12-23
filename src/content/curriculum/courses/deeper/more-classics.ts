import { ask, points, situation, text } from "../../helpers";
import type { CourseInput } from "../../schema";
import { drinkCourse } from "../drink-course";

export const moreClassics: CourseInput = drinkCourse({
  id: "more-classics",
  group: "deeper",
  title: "More Classics",
  summary:
    "Nine drinks guests order less often and remember longer, from the Martinez to the Ramos Fizz.",
  icon: { kind: "glass", glass: "coupe" },
  parts: [
    {
      intro: {
        id: "beyond-the-core",
        title: "Beyond the core",
        summary: "Where these nine fit among the drinks you already know.",
        blocks: [
          text(
            "None of these will fill your tickets on a Friday night. Know them anyway: the guest who orders a Vieux Carré or a Ramos Fizz notices when a bartender doesn't blink.",
            "They aren't nine new ideas. Each one is a drink you already make, moved a step to one side.",
          ),
          points(
            [
              "From the Martini and Manhattan: the Martinez and the Vieux Carré.",
              "From the Old Fashioned: the Toronto and the Oaxaca Old Fashioned.",
              "From the Gin Fizz: the Ramos Fizz, with cream and egg white.",
              "From sparkling drinks: the Champagne Cocktail, and the Kir on still white wine.",
              "After dinner: the Rusty Nail and the Grasshopper.",
            ],
            "The families they belong to",
          ),
          points(
            [
              "Measure strong modifiers carefully. Fernet, Bénédictine and maraschino take over fast.",
              "All-spirit drinks are stirred, as always. The two with cream are shaken.",
              "Two of them contain dairy, and the Ramos has egg white as well. Tell the guest.",
            ],
            "What to watch",
          ),
          situation(
            "A guest orders a classic you've never made. What do you do?",
            "Look up the recipe, and tell them you're checking it",
            [
              "Guess from the name and make something close",
              "Tell them the bar doesn't make it",
              "Ask them for the recipe and free-pour it",
            ],
            "Nobody knows every drink. Guests respect a bartender who checks and gets it right far more than one who guesses.",
          ),
          situation(
            "A guest loves Manhattans and wants something new, but close. What do you suggest?",
            "A Vieux Carré",
            ["A Grasshopper", "A Kir", "A Ramos Fizz"],
            "It has rye and sweet vermouth like a Manhattan, with Cognac and Bénédictine alongside. Suggest from the family the guest already likes.",
          ),
        ],
      },
      drinks: [
        {
          id: "martinez",
          focus:
            "The Martini's sweeter ancestor: gin and sweet vermouth in equal parts, a barspoon of maraschino and orange bitters.",
          why: "Equal gin and sweet vermouth make it rounder and sweeter than a Martini. A single barspoon of maraschino adds a bittersweet cherry note, and orange bitters season it. It's stirred and served up.",
          mistakes: [
            "Using dry vermouth, which makes a different drink.",
            "Pouring the maraschino by the jigger instead of the barspoon. It's strong and takes over.",
          ],
          finish:
            "Clear amber-red in a chilled cocktail glass with lemon zest. Sweet, herbal and round, with a faint cherry note.",
          questions: [
            situation(
              "A Martinez tastes of almost nothing but cherry. What happened?",
              "The maraschino was over-poured",
              [
                "It needed more orange bitters",
                "The vermouth was old",
                "It wasn't stirred long enough",
              ],
              "The spec takes one barspoon of maraschino. Poured by the jigger, it covers the gin and vermouth.",
            ),
            ask(
              "How does a Martinez differ from a Dry Martini?",
              "Equal gin and sweet vermouth, plus maraschino",
              [
                "It's shaken and served on the rocks",
                "It uses dry vermouth and an olive",
                "It's made with vodka instead of gin",
              ],
              "The Martinez is sweeter and richer. The Dry Martini is gin with a little dry vermouth.",
            ),
          ],
        },
        {
          id: "vieux-carre",
          focus:
            "New Orleans in a glass: rye, Cognac, sweet vermouth, Bénédictine and Peychaud's bitters, stirred.",
          why: "Equal parts rye, Cognac and sweet vermouth, with a barspoon of Bénédictine and two dashes of Peychaud's. Rye brings spice and Cognac fruit, the Bénédictine a honeyed herbal note, and Peychaud's a floral anise. Many bars serve it over one large cube instead of up.",
          mistakes: [
            "Using Angostura in place of Peychaud's, which shifts it from floral anise to baking spice.",
            "Measuring the Bénédictine with a jigger: a barspoon is all it takes.",
          ],
          finish:
            "Clear amber in a chilled cocktail glass, with a lemon twist or a cherry. Rich, spicy and herbal, smooth enough to sip slowly.",
          questions: [
            situation(
              'A guest orders a Vieux Carré "on one big rock". What do you do?',
              "Stir it, then strain it over one large cube",
              [
                "Build it over cubed ice in a rocks glass",
                "Shake it and strain it over fresh ice",
                "Tell them it's only served up",
              ],
              "Many bars serve it this way. Stir first, then strain over a large cube so it stays cold without watering down fast.",
            ),
            ask(
              "Which two spirits share the base of a Vieux Carré?",
              "Rye whiskey and Cognac",
              ["Bourbon and rum", "Rye whiskey and bourbon", "Cognac and Armagnac"],
              "Equal parts rye and Cognac, with the same of sweet vermouth, then a barspoon of Bénédictine and two dashes of Peychaud's.",
            ),
          ],
        },
        {
          id: "toronto",
          focus:
            "Rye with a little Fernet-Branca, sugar and bitters, stirred and served up. The Fernet adds a bitter, minty backbone.",
          why: "A rye Old Fashioned served up, with 7.5 ml of Fernet-Branca and the same of syrup against 60 ml of rye. Fernet is intensely bitter and minty, so it's measured as carefully as the syrup.",
          mistakes: [
            "Over-pouring the Fernet, which makes the whole drink taste medicinal.",
            "Serving it on the rocks. The spec is stirred and served up in a chilled coupe.",
          ],
          finish:
            "Clear, deep amber in a chilled coupe with an orange twist. Rye spice and bitter herbs, a cool mint note, and a dry finish.",
          questions: [
            situation(
              "A Toronto tastes harsh and medicinal. What happened?",
              "The Fernet-Branca was over-poured",
              [
                "It needed more rye",
                "It was stirred too long",
                "The orange twist was expressed too hard",
              ],
              "Fernet is a small measure for a reason. A heavy pour takes over the rye completely.",
            ),
            situation(
              "A guest orders a Toronto on the rocks. What do you do?",
              "Stir it as usual and strain it over fresh ice in a rocks glass",
              [
                "Build it over ice in the glass without stirring",
                "Shake it and strain it over ice",
                "Tell them it's only served up",
              ],
              "Our spec is served up, but on the rocks is an easy change: stir to chill and dilute first, then strain over fresh ice.",
            ),
          ],
        },
        {
          id: "oaxaca-old-fashioned",
          focus:
            "A modern classic from Death & Co: reposado tequila and mezcal, agave syrup and bitters, finished with a flamed orange twist.",
          why: "Reposado tequila carries the drink, a smaller pour of mezcal adds smoke, and agave syrup sweetens it with the same plant. It's stirred and strained over one large cube, so it chills without watering down fast.",
          mistakes: [
            "Pouring the mezcal heavy, so smoke covers the tequila.",
            "Flaming the twist carelessly. Keep the flame between the peel and the glass, away from your face.",
          ],
          finish:
            "Clear golden amber over one large cube in a rocks glass, with a flamed orange twist. Smoke and toasted orange on the nose, then agave and a dry, spiced finish.",
          questions: [
            situation(
              "A guest says their Oaxaca Old Fashioned tastes like smoke and nothing else. What's the likely cause?",
              "The mezcal was over-poured",
              [
                "The twist was flamed too long",
                "There was too much agave syrup",
                "It was stirred too long",
              ],
              "Mezcal is a quarter of the spirit. Poured heavy, its smoke covers the reposado tequila.",
            ),
            ask(
              "Why is the Oaxaca Old Fashioned served over one large cube?",
              "It melts slowly, so it waters down slowly",
              [
                "It's colder than the same weight of cubes",
                "Crushed ice would hide the smoke",
                "It chills the drink faster than cubes",
              ],
              "A large cube has less surface for its size, so it melts slowly. That suits a strong drink meant to be sipped.",
            ),
          ],
        },
        {
          id: "ramos-fizz",
          focus:
            "A New Orleans showpiece: gin, citrus, cream, egg white and orange flower water, shaken long and hard for a tall, stable foam.",
          why: "A fizz made rich: lemon and lime, syrup, cream and egg white, perfumed with orange flower water. Two minutes of shaking with ice and another minute without whip the cream and egg into a stable foam, and the soda poured in at the end pushes it up above the rim.",
          mistakes: [
            "Not warning the guest, or the rest of the bar, that it takes minutes to make.",
            "Shaking for seconds instead of minutes, so the foam is loose and sinks.",
          ],
          finish:
            "A tall, white column in a Collins glass with no ice, the foam standing above the rim. Creamy and light, with lemon, lime and a floral orange flower note.",
          questions: [
            situation(
              "It's a busy Friday and a guest orders a Ramos Fizz. What do you do first?",
              "Tell them it takes several minutes, and offer to start it now",
              [
                "Make it with a quick ten-second shake",
                "Put it at the back of the queue without a word",
                "Make it after the rush and bring it when it's ready",
              ],
              "The guest deserves to know about the wait, and you need to plan for three minutes of shaking. Some bars pass the shaker along the line.",
            ),
            situation(
              "A guest with a dairy allergy asks for a Ramos Fizz. What do you tell them?",
              "It's made with cream and egg white, and suggest a Gin Fizz instead",
              [
                "Make it with half the cream",
                "Make it with milk instead of cream",
                "Make it, since the cream is only a small part",
              ],
              "Cream is a third of the Ramos's body. A Gin Fizz has no dairy, and no egg either.",
            ),
          ],
        },
        {
          id: "champagne-cocktail",
          focus:
            "A sugar cube soaked in Angostura in the bottom of a flute, a little Cognac, then Champagne. The cube fizzes as it dissolves.",
          why: "The bitters-soaked sugar cube sits in the bottom of the flute, the Cognac goes on top of it, then the chilled Champagne is poured gently. As the cube dissolves, it sends up a steady stream of bubbles and the drink gets slowly sweeter and spicier.",
          mistakes: [
            "Pouring the Champagne fast, so it foams over the sugar.",
            "Stirring it, which dissolves the cube at once and knocks out the bubbles.",
          ],
          finish:
            "Pale gold in a flute, with a dissolving sugar cube sending up a column of bubbles, and orange zest and a cherry. Dry Champagne getting gently sweeter and spicier as it's sipped.",
          questions: [
            ask(
              "What does the sugar cube do in a Champagne Cocktail?",
              "It slowly sweetens it and releases bubbles",
              [
                "It's only there as a garnish to look at",
                "It keeps the Champagne from going flat",
                "It absorbs the Cognac so it doesn't burn",
              ],
              "The rough surface of the dissolving cube releases a steady column of bubbles, and the drink sweetens as it goes.",
            ),
            situation(
              "A Champagne Cocktail foams over the moment you add the Champagne. What happened?",
              "The Champagne was poured too fast onto the sugar",
              [
                "The cube was soaked in bitters",
                "The Cognac went in before the Champagne",
                "The flute was chilled",
              ],
              "The rough sugar cube makes Champagne foam. Pour slowly down the side of the flute and let the foam settle before topping up.",
            ),
          ],
        },
        {
          id: "kir",
          focus:
            "A splash of crème de cassis topped with chilled dry white wine. Made with Champagne, it's a Kir Royale.",
          why: "About one part crème de cassis to nine parts chilled dry white wine, cassis first. There's no ice, so the wine has to be well chilled. The cassis should tint the wine pink and add blackcurrant, not turn it into a sweet drink.",
          mistakes: [
            "Over-pouring the cassis, so it's purple and sweet.",
            "Using wine that isn't cold. There's no ice to chill it.",
          ],
          finish:
            "Clear rosy pink in a wine glass, with no ice. Dry white wine with a soft blackcurrant fruit.",
          questions: [
            situation(
              "A guest says their Kir is purple and tastes like syrup. What happened?",
              "The crème de cassis was over-poured",
              ["The wine was too cold", "It was made with red wine", "It needed ice"],
              "The spec is 10 ml of cassis to 90 ml of wine. More than that and the liqueur takes over.",
            ),
            ask(
              "What's a Kir Royale?",
              "A Kir made with Champagne instead of still white wine",
              [
                "A Kir with a double pour of cassis",
                "A Kir served over ice",
                "A Kir made with red wine",
              ],
              "Swap the still wine for Champagne and it becomes the sparkling Kir Royale.",
            ),
          ],
        },
        {
          id: "rusty-nail",
          focus:
            "Scotch and Drambuie, built over ice. A two-ingredient drink that's all about the whisky.",
          why: "45 ml blended Scotch to 25 ml Drambuie, a honeyed, herbal Scotch liqueur, built over ice. Just under two parts whisky to one keeps it a Scotch drink, sweet but not syrupy.",
          mistakes: [
            "Over-pouring the Drambuie, which makes it cloying.",
            "Using a heavily peated malt, which fights the honey.",
          ],
          finish:
            "Amber over ice in a rocks glass with a lemon twist. Honey and herbs over a warm Scotch finish.",
          questions: [
            ask(
              "What is Drambuie?",
              "A Scotch liqueur with honey and herbs",
              [
                "A brand of blended Scotch whisky",
                "An Irish whiskey cream liqueur",
                "A Scotch-based coffee liqueur",
              ],
              "Drambuie is a liqueur made from Scotch, honey, herbs and spices. It's the sweetener and the flavor in a Rusty Nail.",
            ),
            situation(
              "A guest says their Rusty Nail is too sweet. Your measures were right. What can you offer?",
              "A drier one with a little less Drambuie",
              [
                "Add more ice and serve it again",
                "Swap the lemon twist for a cherry",
                "Shake it hard so it turns frothy",
              ],
              "The balance is all in the ratio. Less Drambuie makes it drier and lets the Scotch lead.",
            ),
          ],
        },
        {
          id: "grasshopper",
          focus:
            "Equal parts crème de menthe, crème de cacao and cream. Minty, chocolatey and pale green.",
          why: "Equal parts green crème de menthe, white crème de cacao and cream, shaken briefly and strained up. There's no base spirit: it's a liqueur drink, sweet and lower in alcohol than an Alexander. The green comes from the crème de menthe, and white cacao keeps it from turning brown.",
          mistakes: [
            "Using dark crème de cacao, which turns it a muddy brown.",
            "Shaking too long, which waters down a small drink.",
          ],
          finish:
            "Pale mint green and creamy in a chilled cocktail glass. Mint chocolate, smooth and sweet.",
          questions: [
            situation(
              "A Grasshopper comes out a muddy brown instead of pale green. What happened?",
              "Dark crème de cacao was used instead of white",
              ["It was shaken too long", "Too much cream", "White crème de menthe was used"],
              "The spec takes white crème de cacao so the green from the crème de menthe shows through.",
            ),
            ask(
              "Why is a Grasshopper lower in alcohol than an Alexander?",
              "It has no base spirit, only liqueurs and cream",
              [
                "It's diluted with soda water at the end",
                "It's served over ice, which dilutes it",
                "It uses less cream than an Alexander",
              ],
              "The Alexander has 30 ml of Cognac. The Grasshopper is two liqueurs and cream.",
            ),
          ],
        },
      ],
    },
  ],
});
