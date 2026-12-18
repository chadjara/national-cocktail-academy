import { ask, points, situation, text } from "../../helpers";
import type { CourseInput } from "../../schema";
import { familyCourse } from "../family-course";

export const oldFashioneds: CourseInput = familyCourse({
  id: "old-fashioneds",
  title: "Old Fashioneds",
  summary:
    "Spirit, sugar, bitters and water: the original definition of a cocktail, and the family that shows off a good whiskey.",
  icon: { kind: "glass", glass: "rocks" },
  family: "old-fashioned",
  intro: {
    id: "the-original-cocktail",
    title: "The original cocktail",
    summary: "Spirit, sugar, bitters and water, and how the Old Fashioned got its name.",
    blocks: [
      text(
        "In the early 1800s a 'cocktail' meant one thing: spirit, sugar, water and bitters. As bartenders started adding liqueurs and other flourishes, guests who wanted the plain version asked for an old-fashioned cocktail. The name stuck.",
        "These drinks are almost all spirit, so the quality of the base matters. Sugar rounds off the edges, bitters season it like salt and pepper, and dilution from the ice opens it up.",
      ),
      points(
        [
          "Spirit, a little sugar, bitters, and dilution from ice.",
          "Built or stirred, never shaken.",
          "Served short: the Old Fashioned over cubed ice and the Oaxaca over one large cube, both in rocks glasses; the Sazerac in a rocks glass without ice; the Toronto up in a coupe.",
          "Many bars serve the Old Fashioned over one large cube too. It melts more slowly than cubes.",
          "Finished with a citrus twist, its oils expressed over the drink.",
        ],
        "What this family has in common",
      ),
      ask(
        "What are the four parts of the original cocktail?",
        "Spirit, sugar, water and bitters",
        [
          "Spirit, citrus, sugar and water",
          "Spirit, vermouth, bitters and ice",
          "Spirit, liqueur, bitters and soda",
        ],
        "The early definition of a cocktail was spirit, sugar, water and bitters: the Old Fashioned.",
      ),
      situation(
        "You build an Old Fashioned and serve it the moment the whiskey goes over the ice. The guest says it's hot and harsh. What did you skip?",
        "Stirring it over the ice to chill it",
        [
          "Adding more sugar to soften it",
          "Shaking it with ice first",
          "Topping it with a splash of soda",
        ],
        "The water from the ice is part of the drink. Stir it in the glass until it's cold and the whiskey has opened up.",
      ),
    ],
  },
  drinks: [
    {
      id: "old-fashioned",
      focus:
        "Bourbon or rye, a sugar cube, Angostura and a splash of water. Dissolve the sugar first, then add the whiskey and ice, and stir.",
      why: "The sugar cube is soaked in bitters and muddled with a few dashes of water until it dissolves, because sugar won't dissolve in whiskey. Then the whiskey and ice go in, and it's stirred in the glass to chill and dilute. Most US bars use a little syrup instead of a cube, which is faster and never leaves grit.",
      mistakes: [
        "Adding the whiskey before the sugar has dissolved, which leaves grit at the bottom.",
        "Muddling orange and cherry into the glass. That's a different, fruitier style; this spec's orange zest and cherry are the garnish.",
      ],
      finish:
        "Deep amber over ice in a rocks glass, with orange zest and a cocktail cherry. Whiskey first, softened by sugar and seasoned with bitters, with no grit and no burn.",
      specRecall: true,
      questions: [
        situation(
          "A guest orders an Old Fashioned and you're out of sugar cubes. You have simple syrup. What do you do?",
          "Use a small measure of syrup, about 7.5 ml, in place of the cube",
          [
            "Tell them you can't make it without a sugar cube",
            "Use 30 ml of syrup",
            "Stir granulated sugar straight into the whiskey",
          ],
          "Most US bars make it with a little syrup anyway. Granulated sugar won't dissolve in whiskey, and 30 ml would make it syrupy.",
        ),
        situation(
          "A guest finds grit at the bottom of their Old Fashioned. What went wrong?",
          "The sugar wasn't fully dissolved before the whiskey went in",
          [
            "It wasn't stirred long enough after the ice",
            "There were too many dashes of bitters",
            "It needed a fine strainer",
          ],
          "Muddle the cube with the bitters and water until it's gone, then add the whiskey.",
        ),
      ],
    },
    {
      id: "sazerac",
      focus:
        "New Orleans's signature drink: an absinthe rinse, then Cognac, sugar and Peychaud's, served without ice. Express the lemon and discard it.",
      why: "The glass is rinsed with absinthe and the excess poured out, so the absinthe is aroma, not flavor. The Cognac is stirred with the dissolved sugar and Peychaud's in a mixing glass, then strained into the chilled, rinsed glass without ice. Many US bars make it with rye, or half rye and half Cognac.",
      mistakes: [
        "Leaving the absinthe in the glass instead of pouring out the excess.",
        "Serving it over ice. It's chilled in the mixing glass and served without ice.",
      ],
      finish:
        "Clear, rosy amber in a chilled rocks glass with no ice. Anise and lemon oil on the nose, then Cognac and the floral spice of Peychaud's.",
      questions: [
        situation(
          "A guest's Sazerac tastes overwhelmingly of licorice. What went wrong?",
          "The excess absinthe wasn't poured out",
          [
            "Too many dashes of Peychaud's",
            "The lemon zest was dropped in",
            "It was stirred too long",
          ],
          "The rinse should leave only a film of absinthe for aroma. A pool of it takes over the drink.",
        ),
        situation(
          "A guest orders a Sazerac and asks for it with rye. What do you do?",
          "Make it with rye whiskey in place of the Cognac",
          [
            "Tell them the Sazerac is only made with Cognac",
            "Make it with rye and serve it over ice",
            "Make it with rye over ice",
          ],
          "Rye Sazeracs are common, especially in the US. Change only the base spirit.",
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
  ],
});
