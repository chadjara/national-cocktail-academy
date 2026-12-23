import { ask, points, situation, text, warning } from "../../helpers";
import type { CourseInput } from "../../schema";
import { drinkCourse } from "../drink-course";

export const stirred: CourseInput = drinkCourse({
  id: "stirred",
  group: "core",
  title: "Stirred Classics",
  summary:
    "The Martini, the Manhattan, the Negroni and the Old Fashioned: strong, clear drinks judged on balance and dilution.",
  icon: { kind: "glass", glass: "cocktail" },
  parts: [
    {
      intro: {
        id: "stirred-and-spirit-forward",
        title: "Stirred and spirit-forward",
        summary: "Spirit plus vermouth, stirred to a silky chill.",
        blocks: [
          text(
            "This family is a base spirit softened with an aromatized wine, usually vermouth, sometimes with a dash of bitters or a bitter liqueur like Campari. There's no citrus juice, so they're stirred, not shaken, and served clear, cold and silky.",
            "Two vermouths matter most. Dry vermouth is pale and crisp and goes in a Martini. Sweet vermouth is red and rich and goes in a Manhattan and a Negroni. Vermouth is wine: refrigerate it after opening and use it within a few weeks, or it turns stale.",
          ),
          points(
            [
              "Stirred with ice in a mixing glass, then strained with a julep strainer.",
              "Usually served up in a chilled cocktail glass or coupe.",
              "The Negroni is built over ice in a rocks glass instead.",
              "Garnished with a citrus twist, an olive or a cherry.",
            ],
            "What this family has in common",
          ),
          warning(
            "Store vermouth cold",
            "An opened bottle of vermouth left on the back bar oxidizes within weeks and tastes flat and sour. Keep it in the refrigerator.",
          ),
          ask(
            "Why are Martinis and Manhattans stirred?",
            "No citrus or juice, so stirring keeps them clear",
            [
              "Shaking would make them too cold to taste",
              "Stirring dilutes them more than shaking",
              "Shaking would bruise the gin's botanicals",
            ],
            "Drinks of only spirits and wines are stirred for a clear, silky texture. Shaking adds air and ice chips and clouds them.",
          ),
          ask(
            "Which vermouth goes in a classic Manhattan?",
            "Sweet (red) vermouth",
            ["Dry (white) vermouth", "Blanc vermouth", "Lillet Blanc"],
            "The Manhattan is rye with sweet vermouth and Angostura bitters. Dry vermouth belongs in the Martini.",
          ),
          situation(
            "Your Manhattans taste flat and slightly sour tonight, though the spec and stir haven't changed. What do you check first?",
            "How long the sweet vermouth has been open",
            [
              "Whether the rye is a new bottle",
              "Whether the cherries are fresh",
              "Whether the mixing glass was chilled",
            ],
            "Oxidized vermouth tastes flat and sour, and there's 20 ml of it in every Manhattan. Open a fresh, refrigerated bottle.",
          ),
        ],
      },
      drinks: [
        {
          id: "dry-martini",
          focus:
            "Gin and dry vermouth, stirred and served very cold. Always ask: gin or vodka, how dry, olive or twist?",
          why: "Six parts gin to one part dry vermouth: dry, with just enough vermouth to soften the gin and add aroma. It's stirred long, about 30 seconds, because there's nothing in it to hide a warm or under-diluted drink.",
          mistakes: [
            "Not taking the full order: gin or vodka, how dry, olive or twist.",
            "A short stir, which leaves it warm and hot with alcohol.",
          ],
          finish:
            "Crystal clear and very cold in a chilled cocktail glass, with an expressed lemon peel or a green olive. Clean, dry and aromatic, silky rather than watery.",
          questions: [
            situation(
              'A guest orders a Martini "bone dry". What do you do?',
              "Use a few drops of dry vermouth, or just a rinse",
              [
                "Shake it so it's extra cold and extra dry",
                "Double the dry vermouth for extra dryness",
                "Leave out the garnish so it's drier",
              ],
              "Dry means less vermouth. Bone dry means almost none: a few drops or a rinse.",
            ),
            situation(
              "A guest orders a vodka Martini. What changes from our spec?",
              "Vodka replaces the gin; the rest of the spec stays the same",
              [
                "It's made with sweet vermouth",
                "It's served on the rocks",
                "It takes a cherry instead of an olive or twist",
              ],
              "A vodka Martini is the same build with vodka. Ask how dry, and olive or twist, as you would for gin.",
            ),
          ],
        },
        {
          id: "manhattan",
          focus:
            "Rye, sweet vermouth and Angostura, stirred and served up with a cherry. A bourbon Manhattan is common too; ask.",
          why: "Five parts rye to two parts sweet vermouth with a dash of Angostura. Rye's spice stands up to the rich vermouth, and the bitters tie them together. Many US bars build it 2:1 with two dashes.",
          mistakes: [
            "Shaking it, which turns it cloudy and thin.",
            "Using sweet vermouth that's been open on the back bar for weeks.",
          ],
          finish:
            "Clear, deep amber-red in a chilled cocktail glass with a cocktail cherry. Rich, spicy and smooth, with no harsh alcohol burn.",
          questions: [
            situation(
              "A guest orders a Manhattan with bourbon. What do you do?",
              "Make it with bourbon; it's a common way to order it",
              [
                "Tell them a Manhattan has to be rye",
                "Make it with bourbon and dry vermouth",
                "Make it with bourbon and double the bitters",
              ],
              "Rye is the classic base, and bourbon is a widely ordered alternative. Make what the guest asked for.",
            ),
            situation(
              "A guest orders a Perfect Manhattan. What do you change?",
              "Split the vermouth equally between sweet and dry",
              [
                "Use the best rye on the shelf",
                "Use dry vermouth only",
                "Add extra bitters and two cherries",
              ],
              "Perfect means split vermouth. Everything else, including the stir and the glass, stays the same.",
            ),
          ],
        },
        {
          id: "negroni",
          focus:
            "Equal parts gin, Campari and sweet vermouth, built over ice in a rocks glass with a half orange slice. Bitter, sweet and strong.",
          why: "Campari brings bitter orange, the vermouth sweetness and body, the gin dryness and botanicals. Equal parts only balance if they're really equal. The IBA builds it over ice in the glass and stirs it there.",
          mistakes: [
            "Eyeballing the pours, so one of the three takes over.",
            "A quick swirl instead of a proper stir, so it's warm and strong rather than chilled and opened up.",
          ],
          finish:
            "Deep, clear red over ice in a rocks glass, with a half orange slice. Bitter and sweet at once, with the gin's dryness on the finish.",
          specRecall: true,
          questions: [
            situation(
              'A guest asks for their Negroni "on one big rock". What do you do?',
              "Stir it in a mixing glass and strain it over one large cube in a rocks glass",
              [
                "Pour it straight over the large cube without stirring first",
                "Shake it and strain it over a large cube",
                "Serve it up, since a large cube waters it down",
              ],
              "Many bars serve it this way. Stirring in a mixing glass chills and dilutes it first, so the large cube only has to keep it cold.",
            ),
            situation(
              "A guest orders a Negroni up. What do you do?",
              "Stir it, then strain it into a chilled cocktail glass",
              [
                "Build it in a rocks glass without ice",
                "Shake it and strain it into a coupe",
                "Tell them a Negroni is only served on ice",
              ],
              "Up means stirred with ice and strained into a stemmed glass with no ice. The spec doesn't change.",
            ),
          ],
        },
        {
          id: "boulevardier",
          focus:
            "The Negroni's whiskey cousin: bourbon or rye, Campari and sweet vermouth, stirred and served up with orange zest.",
          why: "The base is pushed up to 45 ml of whiskey against 30 ml each of Campari and vermouth. Whiskey is rounder and richer than gin, and the extra measure keeps it from tasting like Campari alone. It's stirred and served up, not built over ice like the Negroni.",
          mistakes: [
            "Pouring it in equal parts when you mean our spec. Equal parts is the original build, and it leans harder on the Campari.",
            "Serving it up or on the rocks without asking. Our spec is up; many bars pour it on the rocks.",
          ],
          finish:
            "Clear, deep red-brown in a chilled cocktail glass with orange zest. Rich and bittersweet, warmer and rounder than a Negroni.",
          questions: [
            situation(
              "A guest orders a Boulevardier and you're out of bourbon but have rye. What do you do?",
              "Make it with rye; the spec allows either",
              [
                "Make it with gin instead",
                "Tell them you can't make it tonight",
                "Use half the Campari to balance the rye",
              ],
              "The spec calls for bourbon or rye. Rye makes it a little spicier and drier; mention it if the guest seems particular.",
            ),
            ask(
              "Why does our Boulevardier spec use more whiskey than the Negroni uses gin?",
              "The extra whiskey keeps the Campari and vermouth from taking over",
              [
                "Whiskey is weaker than gin",
                "It's served up, so it needs more volume",
                "Bourbon is sweeter, so it needs less vermouth",
              ],
              "Equal parts, the original build, leans toward the Campari. Our spec's bigger base puts the whiskey in front.",
            ),
          ],
        },
      ],
    },
    {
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
              "Served short, in a rocks glass: the Old Fashioned over ice, the Sazerac without any.",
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
                "The sugar wasn't fully dissolved",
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
                "Make it with rye and leave out the absinthe",
              ],
              "Rye Sazeracs are common, especially in the US. Change only the base spirit.",
            ),
          ],
        },
      ],
    },
  ],
});
