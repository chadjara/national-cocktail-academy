import { ask, points, situation, text, tip } from "../../helpers";
import type { CourseInput } from "../../schema";
import { familyCourse } from "../family-course";

export const afterDinner: CourseInput = familyCourse({
  id: "after-dinner",
  title: "After-Dinner Drinks",
  summary: "Coffee, cream and liqueur drinks, and the duos and trios that end a meal.",
  icon: { kind: "glass", glass: "irish-coffee" },
  intro: {
    id: "dessert-in-a-glass",
    title: "Dessert in a glass",
    summary: "Duos, cream drinks and coffee drinks.",
    blocks: [
      text(
        "After dinner, guests often want something rich, sweet or warming. This course groups three small families: duos and trios (a spirit with a liqueur), cream drinks, and coffee drinks.",
      ),
      points(
        [
          "Duos and trios: a spirit plus a liqueur, built over ice. Black Russian, Rusty Nail.",
          "Cream drinks: spirit or liqueur with cream, shaken to chill and blend (the Grasshopper only briefly), served up. Alexander, Grasshopper.",
          "Coffee drinks: hot or cold coffee with spirit and sugar. Espresso Martini, Irish Coffee.",
          "Cream drinks contain dairy. Tell guests who mention an allergy or intolerance.",
        ],
        "Three small families",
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
        "A guest who is lactose intolerant asks for a Grasshopper. What do you tell them?",
        "Tell them it has cream, and suggest a dairy-free drink",
        [
          "Make it with less cream so it's fine for them",
          "Suggest an Alexander instead, since it's similar",
          "Make it with half the cream and more liqueur",
        ],
        "A third of a Grasshopper is cream. Say what's in it and help the guest choose; crème de menthe and crème de cacao are liqueurs, not dairy.",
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
          ["Add more vodka", "Use cold brew instead of espresso", "Leave out the coffee liqueur"],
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
          ["Add a splash of soda", "Add a squeeze of lemon juice", "Shake it to dilute it more"],
          "The balance is all in the ratio. Less Drambuie makes it drier and lets the Scotch lead.",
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
          "An Alexander with gin in place of the Cognac",
          [
            "Tell them an Alexander is only made with Cognac",
            "A Grasshopper, since it's the gin version",
            "An Alexander with gin added to the Cognac",
          ],
          "The earliest Alexanders were made with gin. Swap the base spirit and keep the rest.",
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
            "The coffee was too hot for the cream",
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
});
