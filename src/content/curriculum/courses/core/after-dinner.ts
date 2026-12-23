import { ask, points, situation, text, tip } from "../../helpers";
import type { CourseInput } from "../../schema";
import { drinkCourse } from "../drink-course";

export const afterDinner: CourseInput = drinkCourse({
  id: "after-dinner",
  group: "core",
  title: "After Dinner",
  summary: "Coffee, cream and liqueur drinks: how a good night, or a good meal, ends.",
  icon: { kind: "glass", glass: "irish-coffee" },
  parts: [
    {
      intro: {
        id: "dessert-in-a-glass",
        title: "Dessert in a glass",
        summary: "Liqueur, cream and coffee drinks.",
        blocks: [
          text(
            "After dinner, guests often want something rich, sweet or warming. This course covers three styles: a spirit with a liqueur, cream drinks, and coffee drinks.",
          ),
          points(
            [
              "A spirit and a liqueur, built over ice: the Black Russian.",
              "Cream drinks: a spirit and a liqueur with cream. The Alexander is shaken and served up; the White Russian is a Black Russian with cream.",
              "Coffee drinks: hot or cold coffee with spirit and sugar. The Espresso Martini and the Irish Coffee.",
              "Cream drinks contain dairy. Tell guests who mention an allergy or intolerance.",
            ],
            "Three styles",
          ),
          tip(
            "Fresh espresso",
            "An Espresso Martini's foam comes from espresso shaken hard. Fresh espresso foams best; espresso left sitting foams far less.",
          ),
          ask(
            "How is an Alexander mixed?",
            "Shaken hard and served up",
            ["Stirred and served up", "Built over ice and stirred", "Blended with crushed ice"],
            "Cream needs a hard shake to blend, chill and lightly aerate it, and the drink is strained into a chilled glass.",
          ),
          situation(
            "A guest who is lactose intolerant asks for an Alexander. What do you tell them?",
            "Tell them it has cream, and suggest a dairy-free drink",
            [
              "Make it with less cream so it's fine for them",
              "Suggest a White Russian instead, since it's similar",
              "Make it with half the cream and more Cognac",
            ],
            "A third of an Alexander is cream, and a White Russian has cream too. Say what's in it and help the guest choose. Despite its name, crème de cacao is a liqueur, not dairy.",
          ),
        ],
      },
      drinks: [
        {
          id: "espresso-martini",
          focus:
            "Vodka, coffee liqueur, sugar and fresh espresso, shaken hard for a thick crema. Three coffee beans on top.",
          why: "Vodka and coffee liqueur with a little syrup and a shot of fresh espresso, shaken very hard. The espresso's crema and the hard shake make the thick foam; the coffee liqueur adds sweetness and depth, and the vodka keeps it from tasting like iced coffee.",
          mistakes: [
            "Using espresso that's been sitting, which foams far less.",
            "A gentle shake. It needs a hard, long shake to build the head.",
          ],
          finish:
            "Dark brown under a thick, tan foam in a chilled cocktail glass, with three coffee beans on top. Rich coffee, bittersweet, with the vodka's warmth underneath.",
          specRecall: true,
          questions: [
            situation(
              "An Espresso Martini comes out with almost no foam. What's the likely cause?",
              "Stale espresso, or a weak shake",
              [
                "There was too much vodka",
                "The coffee beans weren't added",
                "The glass wasn't chilled",
              ],
              "Fresh crema and a hard shake build the head. Espresso left sitting loses its crema and foams far less.",
            ),
            situation(
              "A guest asks for a less sweet Espresso Martini. What do you change?",
              "Cut back or leave out the 10 ml of syrup",
              [
                "Add more vodka",
                "Use cold brew instead of espresso",
                "Leave out the coffee liqueur",
              ],
              "The syrup is the easiest lever. The coffee liqueur sweetens too, but it also carries the coffee flavor.",
            ),
          ],
        },
        {
          id: "black-russian",
          focus: "Vodka and coffee liqueur over ice. Add cream and it's a White Russian.",
          why: "50 ml vodka to 20 ml coffee liqueur, built over ice and stirred in the glass. The vodka is neutral, so the coffee liqueur carries all the flavor, and the higher measure of vodka keeps it from turning syrupy.",
          mistakes: [
            "Pouring equal parts, which makes it syrupy.",
            "Shaking it. It's built and stirred over ice.",
          ],
          finish:
            "Dark, clear coffee-brown over ice in a rocks glass, with no garnish. Sweet coffee and a clean vodka finish.",
          questions: [
            ask(
              "What turns a Black Russian into a White Russian?",
              "Adding cream",
              ["Using white crème de cacao", "Using clear coffee liqueur", "Topping it with soda"],
              "A float or splash of cream makes the White Russian.",
            ),
            situation(
              "A guest says their Black Russian is thick and syrupy. What happened?",
              "The coffee liqueur was over-poured",
              ["It wasn't shaken", "The vodka was too cold", "It needed more ice"],
              "The spec is 50 ml of vodka to 20 ml of coffee liqueur. Closer to equal parts, the sugar takes over.",
            ),
          ],
        },
        {
          id: "alexander",
          focus: "Cognac, dark crème de cacao and cream, shaken and served up with fresh nutmeg.",
          why: "Equal parts Cognac, dark crème de cacao and cream, shaken hard so the cream is chilled and lightly aerated, then finished with fresh nutmeg. The Cognac keeps it from being only dessert.",
          mistakes: [
            "A gentle shake, which leaves the cream heavy and the drink warm.",
            "Pre-ground nutmeg, which has lost its aroma.",
          ],
          finish:
            "Pale tan and silky in a chilled cocktail glass, dusted with fresh nutmeg. Chocolate and cream with warm Cognac underneath.",
          questions: [
            situation(
              "A guest orders a gin Alexander. What do you make?",
              "Gin, crème de cacao and cream, shaken",
              [
                "Tell them an Alexander is only made with Cognac",
                "A Grasshopper, since it's the gin version",
                "Gin, Cognac, crème de cacao and cream, shaken",
              ],
              "The earliest Alexanders were made with gin. It usually gets white crème de cacao, which keeps it pale.",
            ),
            situation(
              "An Alexander comes out heavy and barely cold. What did you skip?",
              "A hard shake with plenty of ice",
              ["Stirring it in a mixing glass", "Adding more cream", "Double straining it"],
              "Cream needs a hard shake to chill and lighten. A gentle one leaves it thick and warm.",
            ),
          ],
        },
        {
          id: "irish-coffee",
          focus:
            "Hot coffee, sugar and Irish whiskey in a warmed glass, with lightly whipped cream floated on top. Don't stir: drink it through the cream.",
          why: "The glass is warmed, then hot coffee, sugar and 50 ml of Irish whiskey are stirred until the sugar dissolves. Lightly whipped, cold cream is poured over a spoon so it floats. The sugar matters: sweetened coffee is denser, which helps the cream float. The guest drinks hot coffee through cold cream.",
          mistakes: [
            "Whipping the cream stiff, or using canned cream. It should be lightly whipped and still pourable.",
            "Stirring it before serving, which mixes in the cream.",
          ],
          finish:
            "Dark coffee under a clean white layer of cream in a warmed Irish coffee glass. Hot, sweet coffee and whiskey through cold, rich cream.",
          questions: [
            situation(
              "The cream on your Irish Coffee sinks into the coffee. What's the likely cause?",
              "Under-whipped cream, or no sugar in the coffee",
              [
                "The glass was too tall",
                "The glass was warmed beforehand",
                "The whiskey went in after the coffee",
              ],
              "Lightly whipped cream holds together, and sugar makes the coffee dense enough to float it. Thin cream on unsweetened coffee sinks.",
            ),
            ask(
              "Why is the glass warmed before an Irish Coffee is built?",
              "So the coffee stays hot",
              ["So the cream floats", "So the sugar dissolves", "So the sugar caramelizes"],
              "A cold glass pulls heat out of the coffee, and the drink is meant to be hot under the cold cream.",
            ),
          ],
        },
      ],
    },
  ],
});
