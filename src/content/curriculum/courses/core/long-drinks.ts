import { ask, points, situation, text } from "../../helpers";
import type { CourseInput } from "../../schema";
import { drinkCourse } from "../drink-course";

export const longDrinks: CourseInput = drinkCourse({
  id: "long-drinks",
  group: "core",
  title: "Highballs & Long Drinks",
  summary:
    "A spirit lengthened over ice, with a mixer or with citrus and soda. The most-ordered drinks at any bar, and the easiest to do badly.",
  icon: { kind: "glass", glass: "highball" },
  parts: [
    {
      intro: {
        id: "spirit-and-mixer",
        title: "Spirit and mixer",
        summary: "The template, and the four drinks in this course that break it.",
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
              "Long Island Iced Tea: five spirits, lemon and syrup, with only a splash of cola. It's strong, whatever it tastes like.",
            ],
            "The exceptions",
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
                "Pour the gin with a heavy hand and charge a single",
                "Tell them house rules don't allow it",
              ],
              "Measured pours are fair, and they let you track how much a guest has had. A double is a menu item; a heavy hand is giving product away.",
            ),
            situation(
              "A guest's G&T is warm and watery five minutes after you served it. The glass had a few cubes in it. What's the fix?",
              "Fill the glass to the top with fresh ice",
              [
                "Use less ice so there's room for more tonic",
                "Chill the gin in the freezer",
                "Stir it harder to chill it",
              ],
              "A glass packed with ice stays cold and melts slowly. A few cubes in a warm glass melt fast and water the drink down.",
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
              "Your Cuba Libres keep arriving flat. You build them over ice and stir hard to mix in the lime. What do you change?",
              "Lift once, gently, instead of stirring",
              [
                "Shake the rum and lime first",
                "Pour the cola first, then the rum",
                "Use less ice so the cola has room",
              ],
              "Hard stirring knocks the carbonation out of cola. One gentle lift from the bottom mixes the lime through and keeps the fizz.",
            ),
          ],
        },
        {
          id: "moscow-mule",
          focus:
            "Vodka, ginger beer and lime in a copper mug. The ginger beer should be spicy, not sweet.",
          why: "Vodka lengthened with ginger beer and a little lime: 45 ml vodka, 120 ml ginger beer, 10 ml lime. Vodka is neutral, so the ginger leads. The copper mug is tradition, and it feels ice-cold in the hand. Use one lined with steel or nickel; lime shouldn't sit against bare copper.",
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
                "Serve it in a chilled coupe without ice",
                "Use a julep cup packed with crushed ice",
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
              "A guest finds their Paloma flat and dull, though the soda is still fizzy. Which step of our build was most likely skipped?",
              "The pinch of salt",
              ["A float of mezcal", "A dash of bitters", "A salt rim"],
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
          why: "The one highball here built in reverse: ice, ginger beer, then 60 ml of black rum floated on top. Black rum is lighter than the sugary ginger beer, so poured gently it sits on top as a dark cloud until the guest stirs it in.",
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
                "So it mixes evenly as it sinks",
                "So the ginger beer doesn't foam",
                "Because the spec measures the rum last",
              ],
              "The float is the look of the drink, and it makes the first sips rum-forward. The guest stirs it in.",
            ),
            situation(
              "Your Dark 'n' Stormy floats keep disappearing into the drink. What are you doing wrong?",
              "Pouring the rum fast, straight from the bottle",
              [
                "Using too much ice",
                "Using ginger beer that's too cold",
                "Pouring the ginger beer too slowly",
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
            "Forgetting that most Worcestershire sauce contains anchovies. Tell a guest who is vegetarian or allergic to fish.",
          ],
          finish:
            "Deep red and opaque over fresh ice in a highball glass, with a celery stalk and a lemon wedge if you use one. Savory and bright, seasoned the way the guest asked, smooth rather than frothy.",
          questions: [
            situation(
              "A Bloody Mary comes out pink and foamy. What happened?",
              "It was shaken instead of stirred or rolled",
              [
                "There was too much lemon",
                "There wasn't enough ice in the glass",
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
                "Whether they want it hot or cold",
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
            "Topping it with soda like a highball when the guest expects our splash. Many bars serve it longer; follow your house serve.",
            "Using dry vermouth instead of sweet.",
          ],
          finish:
            "Clear red over ice in a rocks glass, with a half orange slice and lemon peel, lightly sparkling. Bitter orange and sweet vermouth, lifted by the soda.",
          questions: [
            situation(
              "A guest finds their Americano pale and watery. It was topped up with soda like a highball. What does our spec do instead?",
              "A splash of soda over equal Campari and vermouth",
              [
                "Twice the Campari, then the same soda top",
                "The same soda top, in a taller glass",
                "No soda, stirred and served up",
              ],
              "The spec takes only a splash of soda. Many bars serve it longer; if a guest finds that watery, our spec is the fix.",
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
        {
          id: "long-island-iced-tea",
          focus:
            "Vodka, tequila, white rum, gin and triple sec in equal small pours, with lemon, syrup and a splash of cola. It looks like iced tea and drinks like two cocktails.",
          why: "Five pours of 15 ml each make 75 ml of alcohol, so each one has to be measured. Lemon and syrup turn it into a sour, and the cola is there for color and a little fizz. Our spec builds it in the glass; many bars shake everything but the cola first.",
          mistakes: [
            "Free-pouring five bottles. A heavy hand on each one adds up to another full drink.",
            "Filling the glass with cola, which hides the lemon and turns it into a rum and cola.",
          ],
          finish:
            "The color of iced tea over ice in a highball glass, with a lemon wedge. Bright lemon and a hint of cola, balanced enough that nobody can pick out one spirit.",
          questions: [
            situation(
              "A guest finishes a Long Island quickly and orders another. What do you keep in mind?",
              "Each one counts as about two drinks",
              [
                "It's a long drink, so it's weaker than a Martini",
                "Each one counts as a single drink",
                "The cola slows the alcohol down",
              ],
              "There's 75 ml of spirit in the glass, however soft it tastes. Count two for each, watch for signs, and offer water with the next.",
            ),
            situation(
              "Your Long Island comes out dark brown and tastes mostly of cola. What went wrong?",
              "It was filled up with cola, not splashed",
              [
                "The lemon juice went in before the spirits",
                "Dark rum was missing from the build",
                "It was stirred once instead of shaken",
              ],
              "A splash of cola gives it the color of tea. The drink underneath should taste of lemon.",
            ),
          ],
        },
      ],
    },
    {
      intro: {
        id: "a-sour-with-soda",
        title: "A sour with soda",
        summary: "The real difference between a fizz and a Collins: the ice and the soda.",
        blocks: [
          text(
            "Take a gin sour, add soda water and you have a fizz or a Collins. The two are cousins, and the difference that matters is whether there's ice in the glass, and how much soda goes in. A fizz glass is often smaller too, but that varies.",
          ),
          points(
            [
              "Fizz: shaken hard, strained into a chilled glass with no ice, and given a short top of soda to lift it. Drink it while it's cold and fizzing.",
              "Collins: served over ice and lengthened with more soda. A long, slow drink.",
              "Both get the soda last, poured gently.",
              "The glass varies. Here the Gin Fizz goes in a thin highball glass with no ice, and the John Collins in a Collins glass over ice.",
            ],
            "Fizz or Collins?",
          ),
          ask(
            "What's the real difference between a fizz and a Collins?",
            "A fizz has no ice and a short top of soda; a Collins is over ice with more soda",
            [
              "A fizz is made with vodka and no sugar; a Collins is made with gin and sugar",
              "A fizz uses lime; a Collins uses lemon",
              "A fizz is built; a Collins is shaken",
            ],
            "Ice and soda make the difference. Both start as a sour with a spirit, lemon and sugar.",
          ),
          situation(
            "To save time, you add the soda to the shaker with the gin, lemon and syrup. What happens?",
            "It loses its fizz, and the tins can force open",
            [
              "The drink comes out extra fizzy and lively",
              "Nothing; the soda just mixes in faster",
              "The drink is diluted less by the ice",
            ],
            "Shaking soda blows out the bubbles, and the pressure can push the tins apart. Soda goes in last, after straining.",
          ),
        ],
      },
      drinks: [
        {
          id: "john-collins",
          focus:
            "The tall, iced version: gin, lemon and sugar over ice, topped with soda. Made with Old Tom gin it's a Tom Collins.",
          why: "The same gin, lemon and sugar as a fizz, built over ice in a Collins glass and lengthened with 60 ml of soda. It's a little sweeter than the Gin Fizz, 15 ml of syrup to 10 ml, to balance the extra soda.",
          mistakes: [
            "Topping with soda from a gun line that's running flat.",
            "Skimping on ice, so it waters down and warms before it's finished.",
          ],
          finish:
            "Pale and fizzy over plenty of ice in a Collins glass, with a lemon slice and a cherry. Light, tart and refreshing.",
          questions: [
            ask(
              "What's the difference between a John Collins and a Tom Collins?",
              "The Tom Collins is made with Old Tom gin",
              [
                "The Tom Collins is made with lime",
                "The Tom Collins is shaken and served up",
                "The Tom Collins is topped with tonic",
              ],
              "Old Tom is a slightly sweeter gin style. Swap the gin and you've made a Tom Collins.",
            ),
            situation(
              "A guest's Collins tastes thin and watery a few minutes after you served it. What's the likely cause?",
              "The glass wasn't full of fresh ice",
              [
                "There was too much lemon juice in it",
                "The soda was too cold when poured",
                "It should have been shaken, not built",
              ],
              "A glass packed with fresh ice melts slowly. A few cubes melt fast and water down a long drink.",
            ),
          ],
        },
        {
          id: "gin-fizz",
          focus:
            "Gin, lemon and sugar shaken hard, strained with no ice and topped with a splash of soda. Serve it the moment it's made.",
          why: "A tart gin sour, with a lot of lemon and only a little sugar: 45 ml gin, 30 ml lemon, 10 ml syrup. It's shaken hard, strained into a chilled glass with no ice, and given a splash of soda to lift it. With no ice, it's meant to be drunk quickly, while it's cold and fizzing.",
          mistakes: [
            "Straining it over ice, which turns it into a Collins.",
            "Letting it sit on the bar while you finish the round, so it warms and goes flat.",
          ],
          finish:
            "Pale and cloudy with a light fizz, in a chilled highball glass with no ice and a lemon slice. Sharp lemon, a little sweet, lively on the tongue.",
          questions: [
            situation(
              "A guest says their Gin Fizz is very tart. You measured the spec. What do you tell them, and what can you offer?",
              "That it's a tart drink by design, and offer to make it a little sweeter",
              [
                "Add more gin to soften the lemon",
                "That it's wrong, and remake it with double the syrup",
                "Top it with more soda to dilute the lemon",
              ],
              "The Gin Fizz is 30 ml lemon to 10 ml syrup, so it's sharp on purpose. Explain it, and adjust for the guest if they'd like.",
            ),
            situation(
              "In a round of four drinks, you make the Gin Fizz first. What's the problem?",
              "It warms and goes flat while you make the rest",
              [
                "Nothing; it holds up like a stirred drink",
                "The soda should have gone in first",
                "It needs ice added before it's served",
              ],
              "With no ice and a short top of soda, a fizz won't wait. Make it last in the round and serve it straight away.",
            ),
          ],
        },
      ],
    },
  ],
});
