import { ask, points, situation, text } from "../../helpers";
import type { CourseInput } from "../../schema";
import { familyCourse } from "../family-course";

export const sparkling: CourseInput = familyCourse({
  id: "sparkling",
  title: "Sparkling & Wine",
  summary: "Drinks built on Champagne, Prosecco and wine: brunch classics and celebration drinks.",
  icon: { kind: "glass", glass: "flute" },
  family: "sparkling",
  intro: {
    id: "working-with-bubbles",
    title: "Working with bubbles",
    summary: "Keep the wine cold and pour it last.",
    blocks: [
      text(
        "Sparkling cocktails are about keeping the bubbles. Keep sparkling wine cold, open it carefully, and pour it gently, down the side of the glass. In most specs it goes in last.",
      ),
      points(
        [
          "Chill the wine and the glass. Warm wine foams over and goes flat.",
          "Top with sparkling wine last, unless the spec builds it first, as the Spritz does. Pour it gently, down the inside of the glass.",
          "Never shake sparkling wine. Shake the rest, strain, then top.",
          "Stir once at most, gently, if the recipe says so.",
          "Re-seal an opened bottle with a sparkling-wine stopper, date it and keep it cold. Follow your bar's limit for how long it's poured.",
        ],
        "Rules for bubbles",
      ),
      situation(
        "You need to open a bottle of sparkling wine at a busy bar. How do you do it safely?",
        "Hand over the cork, point it away, turn the bottle",
        [
          "Remove the cage, then let the cork pop on its own",
          "Push the cork out with your thumbs",
          "Give it a shake first to loosen the cork",
        ],
        "A flying cork can injure someone. Keep a hand on the cork from the moment the cage loosens, and turn the bottle, not the cork, for a quiet release.",
      ),
      situation(
        "Every glass of sparkling wine you pour foams up and over the rim. What's the most likely cause?",
        "The wine isn't cold enough",
        [
          "The glasses are too clean",
          "The bottle was opened too slowly",
          "The wine was stored on its side",
        ],
        "Warm sparkling wine releases its gas fast and foams over. Chill the bottle properly and pour gently down the side of the glass.",
      ),
    ],
  },
  drinks: [
    {
      id: "french-75",
      focus:
        "Gin, lemon and sugar shaken, strained into a chilled flute and topped with Champagne.",
      why: "A small gin sour, 30 ml gin to 15 ml each of lemon and syrup, shaken and strained into a chilled flute, then topped with 60 ml of Champagne and stirred once, gently. The sour is built half size because the Champagne lengthens it and adds both bubbles and acidity.",
      mistakes: [
        "Shaking the Champagne with the rest, which blows out the bubbles.",
        "Topping with wine from a bottle that's been open for hours, so it's flat.",
      ],
      finish:
        "Pale gold and lively in a chilled flute, with a lemon twist. Crisp lemon and gin under steady bubbles, dry and bright.",
      questions: [
        situation(
          "You've shaken the gin, lemon and syrup for a French 75. What comes next?",
          "Strain it into a chilled flute, then top with Champagne",
          [
            "Add the Champagne to the shaker and shake briefly",
            "Pour the Champagne into the flute first, then strain the rest over it",
            "Strain it over ice in a wine glass and top with soda",
          ],
          "The sparkling wine always goes in last, gently, so it keeps its bubbles.",
        ),
        ask(
          "Why is the gin sour in a French 75 built so small?",
          "The Champagne lengthens it and adds acidity",
          [
            "Gin and Champagne together are too strong",
            "A flute won't hold a full-size sour",
            "Sugar makes Champagne go flat",
          ],
          "30 ml gin with 15 ml each of lemon and syrup, topped with 60 ml of Champagne, makes a balanced drink. A full-size sour would bury the wine.",
        ),
      ],
    },
    {
      id: "spritz",
      focus:
        "Prosecco, Aperol and a splash of soda over ice in a wine glass, with an orange slice. A bright, low-proof aperitivo.",
      why: "Three parts Prosecco to two parts Aperol and a splash of soda, built over ice and stirred gently. Aperol is low in alcohol and Prosecco is wine, so it's a light, bittersweet aperitivo made for sipping before dinner.",
      mistakes: [
        "Topping with a lot of soda, which washes out the Aperol and turns it watery.",
        "Using Prosecco from a bottle that's been open for hours, so it's flat.",
      ],
      finish:
        "Bright orange and sparkling over ice in a wine glass, with an orange slice. Bittersweet orange, light and fizzy.",
      specRecall: true,
      questions: [
        situation(
          "A guest's Spritz tastes pale and watery. What happened?",
          "It was topped with too much soda",
          [
            "There was too much Prosecco",
            "It wasn't stirred enough",
            "The orange slice was missing",
          ],
          "The spec takes only a splash of soda. Any more washes out the Aperol.",
        ),
        ask(
          "A guest orders a Campari Spritz. What changes?",
          "Campari replaces the Aperol",
          [
            "Campari replaces the Prosecco",
            "It's served in a flute without ice",
            "It's shaken instead of built",
          ],
          "Same build, a more bitter aperitivo in place of the Aperol.",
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
      id: "mimosa",
      focus:
        "Equal parts fresh orange juice and Prosecco. Juice first, then the wine, poured gently so it doesn't foam over.",
      why: "Equal parts, juice first so the wine mixes as it's poured, then one gentle stir. Orange juice makes sparkling wine foam, so the wine goes in slowly, down the side of the flute.",
      mistakes: [
        "Skipping the one gentle stir, so the juice sits under the wine.",
        "Pouring the wine fast, so it foams over the rim.",
      ],
      finish:
        "Bright orange and lightly sparkling in a flute. Fresh orange first, then dry, fizzy wine.",
      questions: [
        situation(
          "Every Mimosa you pour foams up and over. What are you doing wrong?",
          "Pouring the wine too fast",
          [
            "Using juice straight from the fridge",
            "Using Champagne instead of Prosecco",
            "Using too little juice",
          ],
          "Orange juice makes sparkling wine foam. Pour the wine slowly down the side of the flute; our spec puts the juice in first so the wine mixes as it goes.",
        ),
        situation(
          "At a bottomless brunch, a guest on their fifth Mimosa is getting loud and unsteady. What do you do?",
          "Stop the alcohol, offer food and water, tell your manager",
          [
            "Keep pouring; bottomless means unlimited drinks",
            "Pour them lighter Mimosas with extra orange juice",
            "Wait until the brunch service ends to say anything",
          ],
          "A bottomless offer doesn't change the law. Signs of intoxication mean no more alcohol, however the drinks are priced.",
        ),
      ],
    },
    {
      id: "bellini",
      focus:
        "White peach purée and Prosecco, from Harry's Bar in Venice. Stir the two together very gently so the wine keeps its fizz.",
      why: "One part white peach purée to two parts Prosecco, stirred very gently with ice in a mixing glass and poured into a chilled flute. The purée is thick, so it needs a stir to blend, but a gentle one so the Prosecco keeps its bubbles.",
      mistakes: [
        "Stirring hard, which flattens the Prosecco.",
        "Shaking the purée and wine together.",
      ],
      finish:
        "Pale peach-pink and lightly sparkling in a chilled flute. Soft, ripe white peach with dry bubbles.",
      questions: [
        situation(
          "Your Bellini comes out flat. The Prosecco was freshly opened. What's the likely cause?",
          "It was stirred too hard",
          ["There was too much peach purée", "The flute was chilled", "It was poured too slowly"],
          "A gentle stir blends the purée. A hard one knocks out the bubbles.",
        ),
        ask(
          "What fruit is a Bellini made with?",
          "White peach",
          ["Apricot", "Yellow peach nectar", "Mango"],
          "The original uses white peach purée, which is paler and more delicate than yellow peach.",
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
  ],
});
