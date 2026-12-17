import { ask, points, situation, text } from "../../helpers";
import type { CourseInput } from "../../schema";
import { familyCourse } from "../family-course";

export const highballs: CourseInput = familyCourse({
  id: "highballs",
  title: "Highballs",
  summary:
    "A spirit lengthened with a mixer over ice. The most-ordered drinks at any bar, and the easiest to do badly.",
  icon: { kind: "glass", glass: "highball" },
  family: "highball",
  intro: {
    id: "spirit-and-mixer",
    title: "Spirit and mixer",
    summary: "The template, and the three drinks in this course that break it.",
    blocks: [
      text(
        "A highball is a spirit topped with a mixer over ice: Gin & Tonic, Cuba Libre, Moscow Mule, Paloma. Because they're simple, guests notice when they're done badly: warm, flat or too strong.",
        "The template is one part spirit to two or three parts mixer, built in a chilled glass full of fresh ice. Pour the mixer gently to keep the bubbles, and give it just one gentle lift with a spoon.",
      ),
      points(
        [
          "Built in the glass, not shaken.",
          "A tall glass filled to the top with fresh ice. The Moscow Mule's copper mug is the one tradition you'll see.",
          "Mixers cold, and opened fresh: flat tonic ruins a Gin & Tonic.",
          "A citrus wedge, slice or squeeze of juice.",
        ],
        "The template",
      ),
      points(
        [
          "Americano: equal Campari and sweet vermouth with only a splash of soda, in a rocks glass. The soda lifts the drink instead of lengthening it, so it's an aperitivo more than a long drink.",
          "Dark 'n' Stormy: built in reverse. Ginger beer goes in first and the rum is floated on top, so it sits as a dark layer until the guest stirs it in.",
          "Bloody Mary: savory and not fizzy at all. It's stirred or rolled with ice and strained over fresh ice, because shaking turns the tomato thin and foamy.",
        ],
        "The exceptions in this course",
      ),
      ask(
        "What's the usual ratio of spirit to mixer in a highball?",
        "About 1 part spirit to 2–3 parts mixer",
        [
          "Equal parts spirit and mixer",
          "About 1 part spirit to 5 parts mixer",
          "2 parts spirit to 1 part mixer",
        ],
        "Around one to two or three keeps the spirit present without overpowering the mixer.",
      ),
      situation(
        "Your Gin & Tonics go flat within a few minutes of serving. What do you change?",
        "Use cold tonic from a fresh bottle, pour it gently and lift once",
        [
          "Stir harder so the gin is mixed through",
          "Use less ice so there's more room for tonic",
          "Pour the tonic first and the gin on top",
        ],
        "Carbonation escapes when the mixer is warm or agitated, and a half-iced glass warms fast. Cold, gentle and quick keeps the bubbles.",
      ),
    ],
  },
  drinks: [
    {
      id: "gin-and-tonic",
      focus:
        "Gin and tonic over plenty of ice with a lime wedge. Build it cold and fresh, and it's a different drink.",
      why: "45 ml of gin to 120 ml of tonic sits inside the professional range of 1:2 to 1:3, so the gin is clear but the drink is long and dry. A chilled glass full of ice keeps it cold, and fresh, cold tonic poured down a barspoon keeps the bubbles.",
      mistakes: [
        "Tonic that's warm or from a bottle opened hours ago.",
        "Too little ice, so it warms quickly and goes flat.",
      ],
      finish:
        "Clear and fizzy, packed with ice in a chilled highball glass, with a lime wedge. Cold, dry and bright, with the gin's botanicals and steady bubbles to the last sip.",
      questions: [
        situation(
          "A guest asks for a strong Gin & Tonic. What do you do?",
          "Offer a double, charged as a double",
          [
            "Free-pour a little extra gin",
            "Use less tonic so it tastes stronger",
            "Tell them house rules don't allow it",
          ],
          "Measured pours are fair, and they let you track how much a guest has had. A double is a menu item; a heavy hand is giving product away.",
        ),
        ask(
          "Why is the tonic poured down a barspoon?",
          "It slides in gently, so less carbonation escapes",
          [
            "It mixes the gin in as it's poured",
            "It chills the tonic on the way in",
            "It measures the tonic",
          ],
          "Tonic splashing onto ice loses its fizz. Running it down a spoon keeps the pour gentle.",
        ),
      ],
    },
    {
      id: "cuba-libre",
      focus:
        "Rum and cola with fresh lime juice. The lime is what separates a Cuba Libre from a rum and cola.",
      why: "White rum and cola with 10 ml of fresh lime juice built in. The lime cuts the cola's sweetness and gives the drink its edge. A wedge on the rim lets the guest add more.",
      mistakes: [
        "Leaving out the lime juice and only dropping in a wedge.",
        "Stirring hard, which knocks out the fizz.",
      ],
      finish:
        "Dark and fizzy over ice in a highball glass, with a lime wedge. Sweet cola and rum, cut by sharp lime.",
      questions: [
        situation(
          "One guest orders a rum and cola, and another a Cuba Libre. What's the difference in what you make?",
          "The Cuba Libre gets fresh lime juice built in",
          [
            "The Cuba Libre is made with dark rum",
            "The Cuba Libre is shaken",
            "There's no difference; they're two names for one drink",
          ],
          "Same rum and cola; the Cuba Libre adds fresh lime juice, plus a wedge.",
        ),
        situation(
          "A guest says their Cuba Libre tastes cloyingly sweet. What was most likely missed?",
          "The lime juice",
          ["The lime wedge garnish", "A dash of bitters", "A pinch of salt"],
          "Without the lime juice it's just rum and cola. The wedge alone isn't enough to balance the sugar.",
        ),
      ],
    },
    {
      id: "moscow-mule",
      focus:
        "Vodka, ginger beer and lime in a copper mug. The ginger beer should be spicy, not sweet.",
      why: "Vodka lengthened with ginger beer and a little lime: 45 ml vodka, 120 ml ginger beer, 10 ml lime. Vodka is neutral, so the ginger leads. The copper mug is tradition, and it feels ice-cold in the hand.",
      mistakes: [
        "Using ginger ale, which is mild and sweet, instead of ginger beer.",
        "Forgetting the lime, which leaves it flat and sugary.",
      ],
      finish:
        "Pale gold and fizzy over ice in a copper mug, with a lime slice. Spicy ginger first, fresh lime, and a clean, cold finish.",
      specRecall: true,
      questions: [
        situation(
          "A guest says their Moscow Mule is sweet and has no bite. What's the likely mix-up?",
          "Ginger ale was used instead of ginger beer",
          [
            "The vodka was a flavored one",
            "It wasn't served in a copper mug",
            "It needed more ice",
          ],
          "Ginger beer is spicy and sharp. Ginger ale is a mild, sweet soda and makes a different drink.",
        ),
        situation(
          "You're out of copper mugs. A Moscow Mule order comes in. What do you do?",
          "Build it over ice in a rocks glass, as the spec allows",
          [
            "Tell the guest you can't make it without a mug",
            "Serve it up in a coupe",
            "Shake it and serve it in a wine glass",
          ],
          "The spec says a mule cup or a rocks glass. The mug is tradition, not a requirement.",
        ),
      ],
    },
    {
      id: "paloma",
      focus:
        "Mexico's favorite tequila highball: tequila, a little lime and a pinch of salt, topped with grapefruit soda.",
      why: "50 ml tequila, a squeeze of lime, a pinch of salt and 100 ml grapefruit soda, built in the glass. The soda brings most of the sourness, so the lime is only 5 ml. The salt makes the grapefruit taste brighter and rounder, the way a pinch of salt does in food.",
      mistakes: [
        "Leaving out the salt, which leaves it flat.",
        "Using grapefruit juice in place of the soda, which makes a still, different drink.",
      ],
      finish:
        "Pale pink and fizzy over ice in a highball glass, with a lime slice. Bright grapefruit, a little bitter, with tequila and a faint salinity in the finish.",
      specRecall: true,
      questions: [
        situation(
          "A guest finds their Paloma flat and dull, though the soda is still fizzy. What's likely missing?",
          "The pinch of salt",
          ["A float of mezcal", "More lime juice", "A salt rim"],
          "The pinch of salt in the drink brightens the grapefruit. Without it, the drink tastes flat even when it's fizzy.",
        ),
        ask(
          "Why does the Paloma use so little lime?",
          "The grapefruit soda already brings most of the sourness",
          [
            "Lime clashes with tequila",
            "The salt replaces the citrus",
            "More lime would stop the soda fizzing",
          ],
          "Grapefruit soda is tart. A small squeeze of lime sharpens it without making the drink sour.",
        ),
      ],
    },
    {
      id: "dark-n-stormy",
      focus:
        "Ginger beer with black rum floated on top for the 'storm cloud'. Pour the rum gently over a spoon so it sits on top.",
      why: "The one highball here built in reverse: ice, ginger beer, then 60 ml of black rum floated on top. Black rum is dark and rich, so it sits as a cloud over the ginger beer until the guest stirs it in.",
      mistakes: [
        "Pouring the rum first, so there's no float.",
        "Pouring the float fast, straight from the bottle, so it sinks.",
      ],
      finish:
        "Pale ginger beer over ice in a highball glass, with a dark band of rum on top and a lime wedge. Spicy ginger, then rich, molasses-heavy rum as it mixes.",
      questions: [
        ask(
          "Why does the rum go in last on a Dark 'n' Stormy?",
          "So it floats on top as the dark 'storm cloud'",
          [
            "Rum loses its flavor if it touches the ice",
            "So the ginger beer doesn't foam",
            "So the guest can measure it",
          ],
          "The float is the look of the drink, and it makes the first sips rum-forward. The guest stirs it in.",
        ),
        situation(
          "You pour the rum for a Dark 'n' Stormy and it sinks straight into the ginger beer. What's the fix?",
          "Pour it slowly over the back of a barspoon held just above the drink",
          [
            "Use colder rum so it's lighter",
            "Stir the ginger beer first to settle it",
            "Pour the rum before the ice",
          ],
          "A slow pour over a spoon spreads the rum across the surface so it floats. A fast pour from the bottle plunges it in.",
        ),
      ],
    },
    {
      id: "bloody-mary",
      focus:
        "Vodka, tomato, lemon and seasoning, stirred or rolled and strained over fresh ice. Ask how spicy.",
      why: "Savory, not fizzy, so it breaks the highball template: vodka, tomato juice and lemon, seasoned with Worcestershire, hot sauce, celery salt and pepper. It's stirred with ice or rolled between tins, then strained over fresh ice, because shaking turns tomato juice thin and foamy.",
      mistakes: [
        "Shaking it, which makes it pink, foamy and thin.",
        "Seasoning it to your own taste instead of asking how spicy the guest wants it.",
      ],
      finish:
        "Deep red and opaque over fresh ice in a highball glass, with a celery stalk and a lemon wedge if you use one. Savory and bright, seasoned the way the guest asked, smooth rather than frothy.",
      questions: [
        situation(
          "A Bloody Mary comes out pink and foamy. What happened?",
          "It was shaken instead of stirred or rolled",
          [
            "There was too much lemon",
            "The tomato juice was too cold",
            "It needed more Worcestershire",
          ],
          "Shaking whips air into tomato juice. Roll it between tins or stir it with ice instead.",
        ),
        situation(
          "A guest orders a Bloody Mary. What do you ask before you make it?",
          "How spicy they'd like it",
          [
            "Whether they want it shaken or stirred",
            "Whether they want it up or on the rocks",
            "Whether they want soda in it",
          ],
          "Hot sauce, celery salt and pepper are to taste. Season the drink to the guest, not to yourself.",
        ),
      ],
    },
    {
      id: "americano",
      focus:
        "Campari and sweet vermouth with a splash of soda over ice: a lighter, lower-proof relative of the Negroni.",
      why: "Equal Campari and sweet vermouth with only a splash of soda, built over ice in a rocks glass. It's the exception to the highball ratio: the soda lifts the drink rather than lengthening it, so it stays bittersweet and full-flavored at a low strength.",
      mistakes: [
        "Filling the glass with soda like a highball, which drowns the Campari and vermouth.",
        "Using dry vermouth instead of sweet.",
      ],
      finish:
        "Clear red over ice in a rocks glass, with a half orange slice and lemon peel, lightly sparkling. Bitter orange and sweet vermouth, lifted by the soda.",
      questions: [
        situation(
          "An Americano comes out pale and watery. What happened?",
          "It was topped with soda like a highball instead of given a splash",
          ["The Campari was poured short", "It was stirred too long", "It needed more ice"],
          "The spec takes only a splash of soda. Filled up like a highball, the Campari and vermouth get washed out.",
        ),
        ask(
          "How is the Americano related to the Negroni?",
          "Gin replaces the Americano's soda to make a Negroni",
          [
            "The Americano is a Negroni made with bourbon",
            "The Negroni adds soda to an Americano",
            "They share only the Campari",
          ],
          "Campari and sweet vermouth are the base of both. The Negroni is commonly said to have started as an Americano with gin in place of soda.",
        ),
      ],
    },
  ],
});
