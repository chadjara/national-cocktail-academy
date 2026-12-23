import { ask, points, situation, steps, text, tip, warning } from "../helpers";
import type { CourseInput } from "../schema";

export const garnishes: CourseInput = {
  id: "garnishes",
  group: "deeper",
  title: "Garnishes",
  summary:
    "Twists, wheels, wedges, cherries, olives, herbs and rims: how to cut them, when each one belongs, and how to keep them safe.",
  icon: { kind: "tool", tool: "peeler" },
  lessons: [
    {
      id: "why-garnish",
      title: "What a garnish is for",
      summary: "A garnish adds aroma or flavor, or tells the guest what's in the glass.",
      blocks: [
        text(
          "A good garnish does a job. A lemon twist adds bright citrus oil to the surface of a Martini, so the first thing the guest smells is lemon. Grated nutmeg on an Alexander adds spice and warmth. A lime wedge on a Gin & Tonic lets the guest decide how much lime they want.",
          "A garnish that does nothing, like an unrelated flower or a pile of fruit, just gets in the way. The rule professionals follow is simple: a garnish should be edible, and it should belong to the drink.",
        ),
        points([
          "Aroma: citrus oils, mint, grated spice.",
          "Flavor: a salt rim, an olive, a cherry.",
          "Choice: a wedge the guest can squeeze or leave.",
          "Signal: it tells the guest and the server what the drink is.",
        ]),
        ask(
          "Why does a Dry Martini get a lemon twist?",
          "The lemon oils add aroma to the surface of the drink",
          [
            "It adds a little lemon juice",
            "It's only decoration",
            "It cuts the sweetness of the vermouth",
          ],
          "Expressing a twist sprays citrus oil across the drink. The aroma is the first thing the guest notices.",
        ),
        situation(
          "A busy server asks you to skip the twists on a round of Martinis to save time. What do you do?",
          "Garnish them anyway; the twist is part of how the drink tastes",
          [
            "Skip them; garnish is decoration",
            "Drop in a cherry instead, since it's faster",
            "Send the twists on a side plate for the guests",
          ],
          "An expressed twist puts lemon oil on the surface of the drink. Without it, it isn't the drink the guest ordered.",
        ),
      ],
    },
    {
      id: "twists",
      title: "Twists and citrus oils",
      summary: "Cutting a twist, expressing the oils, and when to discard it.",
      blocks: [
        text(
          "The twist is the most important garnish in classic bartending. The oil in citrus zest is intensely aromatic, and a quick squeeze over the glass sprays a fine mist of it across the drink.",
        ),
        { kind: "tools", tools: ["peeler", "channel-knife"] },
        steps("Cutting and expressing a twist", [
          "Peel a strip about the size of your thumb with a Y-peeler, mostly zest and as little white pith as possible.",
          "Trim the edges with a paring knife for a neat shape, if your bar does.",
          "Hold it skin side down, a few inches above the drink, and pinch it firmly so the oils spray over the surface.",
          "Run the skin around the rim if the recipe calls for it, then drop it in or discard it.",
        ]),
        points(
          [
            "Express and drop in: Dry Martini, Boulevardier, Old Pal.",
            "Express and discard: Sazerac. The oils stay, the peel goes.",
            "Long spiral hung inside the glass: Horse's Neck, Brandy Crusta.",
            "Flamed orange twist: Oaxaca Old Fashioned. Warm the peel over a flame, then squeeze through the flame.",
          ],
          "Four ways a twist is used",
        ),
        warning(
          "Flaming twists",
          "Hold the match or lighter between the peel and the glass, keep it well away from your face and hair, and never flame near a high-proof spill on the bar.",
        ),
        ask(
          "How is the lemon zest finished on a Sazerac?",
          "Expressed over the drink, then discarded",
          [
            "Expressed and dropped in the glass",
            "Flamed over the drink and dropped in",
            "Hung on the rim, unexpressed",
          ],
          "The classic Sazerac keeps the lemon aroma but not the peel. Express it and throw it away.",
        ),
        ask(
          "Which side of the twist faces the drink when you express it?",
          "The colored skin side",
          [
            "The white pith side",
            "Either side; the oil comes from the cut edges",
            "The pith side, so the oil sprays away from the guest",
          ],
          "The oils are in the colored zest. Facing it toward the drink sprays them across the surface.",
        ),
      ],
    },
    {
      id: "wheels-wedges-slices",
      title: "Wheels, wedges and slices",
      summary: "Cutting citrus garnishes, and which drinks get which cut.",
      blocks: [
        text(
          "Citrus cut into wheels, wedges and slices is the workhorse garnish for long drinks and sours. Cut them before service, keep them covered and cold, and use them the same shift.",
        ),
        steps("Cutting wedges", [
          "Wash the fruit. Cut off both ends.",
          "Halve the fruit lengthwise, then lay each half flat.",
          "Cut each half lengthwise into three or four wedges.",
          "Make a small cut across the middle of the flesh so the wedge sits on the rim.",
        ]),
        points(
          [
            "Wedge, for the guest to squeeze: Gin & Tonic, Cuba Libre, Dark 'n' Stormy.",
            "Wheel, a thin round floated or perched on the rim: Gimlet, Tommy's Margarita.",
            "Half slice, a half-moon tucked into the glass: Negroni, Americano, Whiskey Sour.",
          ],
          "Which cut goes where",
        ),
        ask(
          "Why does a Cuba Libre get a lime wedge, not a twist?",
          "So the guest can squeeze in more lime juice if they want",
          [
            "A wedge adds more aroma than a twist",
            "A twist would sink in a tall drink",
            "Lime peel is too bitter to use as a twist",
          ],
          "A wedge is a garnish the guest can use. Squeezing it adds fresh juice to the drink.",
        ),
        situation(
          "Your lime wedges keep sliding off the rim of the glass and into the drink. What did you skip when cutting them?",
          "The small cut across the flesh to seat it",
          [
            "Cutting the ends off the lime",
            "Chilling the limes before cutting",
            "Cutting the wedges thicker and heavier",
          ],
          "A short cut through the middle of the flesh lets the wedge straddle the rim. Thickness and temperature don't change how it sits.",
        ),
      ],
    },
    {
      id: "cherries-olives-picks",
      title: "Cherries, olives and picks",
      summary: "The garnishes that sit in the glass, and how to serve them neatly.",
      blocks: [
        text(
          "Cherries and olives go on a cocktail pick or straight into the glass. Use a good cocktail cherry, dark and preserved in syrup, rather than the bright red kind, which adds little but color.",
        ),
        points([
          "Cocktail cherry: Manhattan, Old Fashioned, Whiskey Sour.",
          "Green olive: Dry Martini, one or three on a pick. Odd numbers are a bar tradition.",
          "Three coffee beans: Espresso Martini, floated on the foam.",
          "Pick garnishes up with tongs or a pick, not bare fingers.",
        ]),
        situation(
          "A Dry Martini order comes in from a server. What do you check before you garnish it?",
          "Whether the guest wants an olive or a twist",
          [
            "Nothing; a Dry Martini always gets an olive",
            "Whether they want a cherry or an olive",
            "Whether they want a salt rim",
          ],
          "The Dry Martini is served with a lemon twist or a green olive, and guests care which. Ask, or have the server ask.",
        ),
        situation(
          "A guest says the olives in their Martini taste soft and off. What do you do?",
          "Apologize, remake it with olives from a fresh jar, and check the date on the open one",
          [
            "Rinse the olives and put them back in the drink",
            "Explain that olives always taste briny",
            "Swap the olives for a twist without remaking the drink",
          ],
          "Olives sitting open in brine too long go soft and sour. A remake with good olives fixes the drink; checking the jar fixes the next ten.",
        ),
      ],
    },
    {
      id: "herbs-spices-rims",
      title: "Herbs, spices and rims",
      summary: "Mint sprigs, grated spice, and salt and sugar rims done properly.",
      blocks: [
        text(
          "Herbs and spices garnish by aroma. A mint sprig sits right where the guest's nose goes when they sip. Grated nutmeg sits on the foam of a creamy drink. A rim adds flavor to every sip.",
        ),
        steps("A proper half salt rim", [
          "Run a lime wedge around the outside of half the rim only.",
          "Hold the glass sideways and roll the wet outer edge in salt on a small plate.",
          "Tap off the loose salt. Keep salt off the inside of the glass, where it would fall into the drink.",
          "Do the rim before you make the drink, so the glass is ready when you strain.",
        ]),
        points([
          "Mint sprig: give it a light slap to wake up the aroma, then set it next to the straw. Wear a glove unless your health department allows clean hands.",
          "Nutmeg: grate fresh over the top of the drink. Alexander, Porto Flip.",
          "Half rim: lets the guest choose salt or no salt with each sip.",
        ]),
        ask(
          "Why is a Margarita given only a half salt rim?",
          "So the guest can choose to sip with or without salt",
          [
            "To use less salt",
            "Because salt dissolves too fast on a full rim",
            "Because a full rim won't stick to a coupe",
          ],
          "A half rim lets the guest decide sip by sip. Always ask if they want salt at all.",
        ),
        situation(
          "A guest says their Margarita is salty all the way down. Where did the salt go?",
          "Onto the inside of the rim, where it fell into the drink",
          [
            "Too much on the outside edge",
            "Coarse salt was used instead of fine",
            "The lime used to wet the rim was too juicy",
          ],
          "Salt belongs on the outside edge only. Salt on the inside of the glass falls into the drink and salts every sip.",
        ),
        situation(
          "The mint sprig on a Mojito smells of almost nothing. What should you have done?",
          "Given it a light slap to wake up the aroma",
          [
            "Muddled it lightly before garnishing",
            "Soaked it in the drink for a minute first",
            "Used a smaller, younger sprig of mint",
          ],
          "A light slap wakes up the oils on the surface of the leaves. Muddling a garnish sprig shreds it.",
        ),
      ],
    },
    {
      id: "garnish-prep-and-hygiene",
      title: "Garnish prep and food safety",
      summary: "Garnishes are food. Prep, store and handle them like food.",
      blocks: [
        text(
          "Garnishes go into a drink a guest puts in their mouth. Health inspectors treat them as food, and so should you.",
        ),
        points([
          "Wash all fruit and herbs before cutting.",
          "Cut garnishes before service and keep them covered and cold in a garnish tray.",
          "Handle garnishes with tongs or picks, never bare fingers.",
          "Throw out cut fruit at the end of the night unless your bar's procedures say otherwise.",
          "Keep herbs in water like cut flowers, and away from the heat of the bar.",
        ]),
        tip(
          "Prep for the night you'll have",
          "Cut for the volume you expect, not more. Fresh fruit cut halfway through the night looks better than a tray of dried-out wedges.",
        ),
        ask(
          "How should a bartender pick up a garnish?",
          "With tongs or a pick",
          [
            "With clean fingers",
            "With your fingertips, just after washing your hands",
            "With a bar napkin",
          ],
          "Health codes treat garnishes as ready-to-eat food. Tongs or picks keep hands off them.",
        ),
        situation(
          "You just sliced jalapeños for a spicy Margarita on your cutting board. The next order is a Gin & Tonic. What do you do before cutting its lime?",
          "Wash the board and knife, or use a separate board",
          [
            "Wipe the board with a bar towel",
            "Cut the lime on the other side of the same board",
            "Nothing; the lime gets squeezed anyway",
          ],
          "Juice and seeds carry over from board to fruit. A guest who didn't order spice, or who is allergic to it, shouldn't get it. Keep boards separate or wash between.",
        ),
      ],
    },
    {
      id: "garnish-drill",
      title: "Garnish drill",
      summary: "Match classic drinks to their garnish.",
      blocks: [
        text("Every question is drawn from the spec in the Library."),
        {
          kind: "drill",
          cocktailIds: [
            "dry-martini",
            "manhattan",
            "negroni",
            "margarita",
            "espresso-martini",
            "mojito",
            "gin-and-tonic",
            "old-fashioned",
            "alexander",
            "pina-colada",
            "whiskey-sour",
            "horses-neck",
          ],
          facets: ["garnish"],
          mode: "rotate",
        },
      ],
    },
  ],
};
