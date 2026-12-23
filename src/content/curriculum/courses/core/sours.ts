import { ask, points, situation, text, tip } from "../../helpers";
import type { CourseInput } from "../../schema";
import { drinkCourse } from "../drink-course";

export const sours: CourseInput = drinkCourse({
  id: "sours",
  group: "core",
  title: "Sours",
  summary:
    "The most important family in bartending: spirit, citrus and sugar in balance. Master it and you can make hundreds of drinks.",
  icon: { kind: "glass", glass: "coupe" },
  family: "sour",
  parts: [
    {
      intro: {
        id: "the-sour-template",
        title: "The sour template",
        summary:
          "Strong, sour and sweet: the balance behind the Daiquiri, Margarita and Whiskey Sour.",
        blocks: [
          text(
            "A sour is a spirit balanced with citrus and something sweet. That's it. The Daiquiri is rum, lime and sugar. The Whiskey Sour is whiskey, lemon and sugar. Learn the balance once and you can make a sour from any spirit on the back bar.",
            "A reliable starting point is 2 oz of spirit, ¾ oz of citrus and ¾ oz of simple syrup. Taste, then adjust. Most specs in this course move away from that template on purpose, and each lesson shows you how. The Gimlet is the template exactly.",
          ),
          points(
            [
              "Shaken hard, because citrus needs to be fully mixed and aerated.",
              "Served up in a chilled coupe or cocktail glass, or on the rocks with fresh ice.",
              "Lemon usually pairs with whiskey and brandy; lime with rum, tequila and often gin.",
              "When the sweetener is an orange liqueur, as in the Margarita and Sidecar, the liqueur replaces the syrup.",
              "Some sours add egg white for a silky foam. They're dry shaken first, and the guest is asked first.",
            ],
            "What sours have in common",
          ),
          tip(
            "Taste your citrus",
            "Limes and lemons vary from week to week. If the drink is too sharp, add a little syrup; if it's cloying, a little citrus. Measuring precisely is what lets you make that adjustment on purpose.",
          ),
          situation(
            'A guest asks for "a mezcal sour", which isn\'t on the menu. What do you build?',
            "Mezcal, lime and syrup, shaken, starting from the 2 : ¾ : ¾ template and tasting",
            [
              "Mezcal, sweet vermouth and bitters, stirred",
              "Mezcal and grapefruit soda over ice",
              "Mezcal, lime and syrup, built over ice without shaking",
            ],
            "A sour is spirit, citrus and sweetener, shaken. The template gets any spirit close; tasting gets it right.",
          ),
          ask(
            "Which citrus does the sour template usually pair with whiskey and brandy?",
            "Lemon",
            ["Lime", "Orange", "Grapefruit"],
            "Whiskey and brandy sours, from the Whiskey Sour to the Sidecar, are built on lemon. Rum and tequila usually take lime.",
          ),
        ],
      },
      drinks: [
        {
          id: "margarita",
          focus:
            "A tequila sour sweetened with orange liqueur: tequila, triple sec and lime. Ask every guest up or rocks, salt or no salt.",
          why: "The IBA Margarita has no syrup. The triple sec does the sweetening, so it's orange-forward and fairly dry: 50 ml tequila, 20 ml triple sec, 15 ml lime. Many US bars pour it bigger and on the rocks, with more lime and a little agave.",
          mistakes: [
            "Salting the whole rim, or the inside of the glass, without asking.",
            "Assuming up or rocks instead of asking the guest.",
          ],
          finish:
            "Pale yellow-green and cloudy in a chilled coupe, half rimmed with salt if the guest asked for it. Tequila and lime first, orange behind, finishing dry.",
          specRecall: true,
          questions: [
            situation(
              'A guest orders "a Margarita, rocks, no salt". What changes from our spec?',
              "Shake it as usual, strain it over fresh ice in a rocks glass, and skip the rim",
              [
                "Build it in a rocks glass over ice without shaking",
                "Strain it into a coupe and add a few ice cubes",
                "Serve it up anyway; the spec is served up",
              ],
              "Rocks changes the glass and the ice, not the method. Shaker ice is broken and wet, so it's strained over fresh ice.",
            ),
            ask(
              "Why is there no syrup in the IBA Margarita?",
              "The triple sec is the sweetener",
              [
                "Tequila is sweet enough on its own",
                "The salt rim balances the lime",
                "Agave is added at the table",
              ],
              "Orange liqueur replaces the syrup, as in the Sidecar. That's why the spec is orange-forward.",
            ),
          ],
        },
        {
          id: "daiquiri",
          focus:
            "The purest sour: rum, lime and sugar. Bartenders often judge a new colleague by their Daiquiri, because there's nothing to hide behind.",
          why: "The IBA spec is three parts rum to one part lime, sweetened with two barspoons of superfine sugar, so it's drier and sharper than the 2 : ¾ : ¾ template. The sugar is stirred into the lime first, because sugar won't dissolve in a cold shake. Most US bars use simple syrup instead.",
          mistakes: [
            "Shaking before the sugar has dissolved, which leaves grit in the glass.",
            "A short or weak shake with too little ice, which leaves it warm and sharp.",
          ],
          finish:
            "Pale and slightly cloudy in a chilled cocktail glass, with a fine layer of tiny bubbles on top. Rum and fresh lime first, gently sweet behind, and no grit at the bottom.",
          questions: [
            situation(
              "A guest finds a gritty sweetness at the bottom of their Daiquiri. What went wrong?",
              "The sugar wasn't dissolved in the lime before the rum and ice went in",
              [
                "It wasn't shaken hard enough to melt the ice",
                "The lime was squeezed too far ahead",
                "It needed a fine strainer",
              ],
              "Sugar barely dissolves in cold alcohol. Stir it into the lime until it disappears, then add the rum and ice.",
            ),
            situation(
              "A guest who has only had frozen strawberry daiquiris orders a classic Daiquiri. What do you tell them it is?",
              "Rum, lime and sugar, shaken and served up",
              [
                "Rum, strawberry and lime, blended with ice",
                "Rum, lime and orange liqueur, on the rocks",
                "Rum, pineapple and lime, shaken",
              ],
              "The classic is a simple sour served up. Setting expectations before you make it saves a send-back.",
            ),
          ],
        },
        {
          id: "whiskey-sour",
          focus:
            "Bourbon, lemon and sugar, shaken and served over ice. Egg white is optional: ask the guest first.",
          why: "Roughly two parts bourbon to one part each of lemon and syrup, with the lemon a touch ahead of the sugar so it stays sour. Egg white adds a silky texture and a white foam but almost no flavor, which is why the spec marks it optional. With egg, dry shake first.",
          mistakes: [
            "Adding egg white without asking. It's an allergen, and many guests don't want it.",
            "Pouring the shaker ice into the glass instead of straining over fresh ice.",
          ],
          finish:
            "Golden over fresh ice in a rocks glass, with a half orange slice and a cherry. With egg white, if the guest wanted it, a thick white cap of foam; without, a light froth. Sour first, then sweet, with the bourbon clearly in front.",
          specRecall: true,
          questions: [
            situation(
              "A guest orders a Whiskey Sour and mentions they're vegan. What do you do?",
              "Make it without the egg white and let them know",
              [
                "Make it with the egg white; there's only a little",
                "Tell them you can't make a Whiskey Sour",
                "Use honey syrup in place of the simple syrup",
              ],
              "Egg white is optional in the spec. Leave it out and say so, and keep honey out of it too.",
            ),
            situation(
              "A guest asks for their Whiskey Sour up, not on the rocks. What do you do?",
              "Shake it as usual and strain it into a chilled coupe or cocktail glass",
              [
                "Explain that a Whiskey Sour is only served on the rocks",
                "Stir it instead, so it's clear like a drink served up",
                "Serve it in a rocks glass without ice",
              ],
              "The spec allows either serve. Up means chilled and strained into a stemmed glass with no ice.",
            ),
          ],
        },
        {
          id: "cosmopolitan",
          focus:
            "Citrus vodka, orange liqueur, lime and cranberry, shaken and served up. A tart drink, not a juice.",
          why: "Vodka, triple sec and lime make the sour; the cranberry adds a pale pink color and a little tartness. There's twice as much cranberry as lime, but still less than the vodka, so it stays a cocktail, not a red juice.",
          mistakes: [
            "Over-pouring the cranberry until it's deep red and tastes like juice.",
            "Leaving out the lime because the cranberry seems sour enough.",
          ],
          finish:
            "Pale pink and cloudy in a large chilled cocktail glass with a lemon twist. Tart citrus first, a little orange sweetness, and the cranberry in the background.",
          specRecall: true,
          questions: [
            situation(
              "A Cosmopolitan comes out deep red and tastes like juice. What happened?",
              "The cranberry was over-poured",
              [
                "It needed more triple sec",
                "It was shaken too long",
                "The vodka wasn't citrus vodka",
              ],
              "The spec's cranberry is there for color and tartness. Poured heavy, it turns the drink into juice.",
            ),
            ask(
              "What does the cranberry juice do in a Cosmopolitan?",
              "Mostly color, with a little tartness",
              [
                "Replaces the lime as the sour",
                "It's the main sweetener, replacing the triple sec",
                "Lengthens it into a long drink",
              ],
              "The lime is the sour and the triple sec the sweetener. Cranberry brings color and a little extra tartness.",
            ),
          ],
        },
        {
          id: "lemon-drop-martini",
          focus:
            "Lemon vodka, orange liqueur and fresh lemon, shaken and served up. It came out of San Francisco in the 1970s and never left American bars.",
          why: "The IBA build is small and tart: 30 ml vodka, 20 ml triple sec and 15 ml lemon, with no syrup. The triple sec is the only sweetener, as in a Sidecar. Many US bars pour it bigger, with simple syrup and a sugared rim, so learn your house version too.",
          mistakes: [
            "Bottled lemon juice. With so few ingredients, there's nowhere for a flat, cooked taste to hide.",
            "Sugar inside the rim, where it falls in and over-sweetens the drink.",
          ],
          finish:
            "Pale yellow and cloudy in a chilled cocktail glass, with a lemon twist, and sugar on the rim if the guest wants it. Sharp lemon first, orange behind, clean at the end.",
          questions: [
            situation(
              "A guest says their Lemon Drop is too sour. You made the IBA spec, which has no syrup. What do you offer?",
              "To remake it with a little simple syrup",
              [
                "To remake it with half the lemon",
                "To top it up with soda water",
                "To add more vodka to soften the lemon",
              ],
              "Many US bars add simple syrup, so the guest is probably used to it. A small measure rounds off the lemon without losing it.",
            ),
            situation(
              "A guest wants a sugared rim on their Lemon Drop. When do you do it?",
              "Before you shake, so the glass is ready",
              [
                "After you strain, while the rim is wet",
                "While the tins are resting after the shake",
                "Only once the guest has tasted it",
              ],
              "Rim the glass first. Once the drink is shaken it should go straight in, not sit on the ice while you find the sugar.",
            ),
          ],
        },
        {
          id: "gimlet",
          focus:
            "Gin, lime and sugar, shaken and served up with a lime wheel. The modern Gimlet is the sour template exactly.",
          why: "Two parts gin to three-quarters each of lime and syrup: the 2 : ¾ : ¾ template. Equal lime and sugar keep it bright and balanced. The original Gimlet was gin and sweetened lime cordial, and some guests still expect that version.",
          mistakes: [
            "A short shake, so it reaches the guest sharp and barely cold.",
            "Making the fresh version when a guest asked for it with lime cordial, or the other way round.",
          ],
          finish:
            "Pale and cloudy in a chilled coupe with a lime wheel. Cold, tart and clean, with the gin's botanicals coming through.",
          questions: [
            situation(
              'A guest orders a Gimlet "with Rose\'s". What are they asking for?',
              "The original, made with lime cordial instead of fresh lime",
              [
                "A Gimlet made with Plymouth gin instead of London dry",
                "A Gimlet served on the rocks instead of up",
                "A Gimlet with extra fresh lime and less syrup",
              ],
              "Rose's is a brand of lime cordial, and gin with lime cordial is how the Gimlet began. Make what the guest ordered.",
            ),
            situation(
              "Your Gimlet tastes sharp and is barely cold. The measures were right. What's the likely cause?",
              "A short shake, or too little ice",
              [
                "There's too much syrup in it",
                "The gin was too cold from the freezer",
                "It should have been stirred",
              ],
              "A cold, properly diluted sour tastes rounder. A short shake leaves the lime sharp and the drink warm.",
            ),
          ],
        },
        {
          id: "sidecar",
          focus: "The brandy cousin of the Margarita: Cognac, orange liqueur and lemon, served up.",
          why: "Five parts Cognac to two each of triple sec and lemon. The Cognac leads, and equal measures of orange liqueur and lemon keep it tart and dry rather than sweet. Some bars add a sugared rim; ask first and rim only half the glass.",
          mistakes: [
            "Pouring the triple sec heavy, which turns it sweet and buries the Cognac.",
            "Sugaring the whole rim without asking.",
          ],
          finish:
            "Amber-gold and slightly hazy in a chilled cocktail glass. Cognac first, then orange, with a sharp lemon finish. Tart, not sweet.",
          questions: [
            situation(
              "Your Sidecar tastes like orange candy, and you can barely find the Cognac. What happened?",
              "The triple sec was over-poured",
              [
                "It was shaken instead of stirred",
                "The Cognac was a VS instead of a VSOP",
                "It wasn't shaken long enough",
              ],
              "With Cognac at 50 ml against 20 ml each of triple sec and lemon, a heavy pour of liqueur takes over fast. Measure every line.",
            ),
            situation(
              "A guest asks for their Sidecar with a sugar rim. How do you do it?",
              "Sugar the outside of half the rim before you shake",
              [
                "Sugar the whole rim, inside and out",
                "Add a barspoon of sugar to the shaker instead",
                "Sugar the rim after straining, while it's wet",
              ],
              "Half the outside edge lets the guest choose sugar or no sugar sip by sip, and rimming first means the glass is ready when you strain.",
            ),
          ],
        },
        {
          id: "pisco-sour",
          focus:
            "Peru's sour: pisco, lemon, sugar and egg white, dry shaken and served without ice, with drops of Angostura on the foam.",
          why: "A brandy sour with more citrus than most: 60 ml pisco to 30 ml lemon and 20 ml syrup. The egg white isn't optional in this spec. It makes the thick foam that carries the Angostura drops, which add aroma and color rather than bitterness.",
          mistakes: [
            "Skipping the dry shake, so the foam is thin and disappears.",
            "Stirring the bitters into the drink instead of dotting them on the foam.",
          ],
          finish:
            "A pale, creamy drink under a thick white foam in a chilled rocks glass with no ice, the foam dotted with Angostura. Spice on the nose, then bright lemon and grape-brandy fruit.",
          questions: [
            situation(
              "A guest orders a Pisco Sour but doesn't want egg. What do you do?",
              "Explain the egg white makes its foam, and offer it without, with no foam",
              [
                "Shake it harder without egg to build a foam anyway",
                "Use cream to make the foam instead",
                "Tell them it can't be made without egg",
              ],
              "Unlike the Whiskey Sour, egg white is part of this spec. You can leave it out, but tell the guest what changes.",
            ),
            ask(
              "Why are the Angostura drops placed on top of the foam?",
              "For aroma and color, which hit the guest first",
              [
                "To make the drink more bitter",
                "To hold the foam together",
                "To thin the foam so it settles",
              ],
              "The guest smells the bitters on every sip. Stirred in, they'd vanish into the drink.",
            ),
          ],
        },
        {
          id: "last-word",
          focus:
            "A rare equal-parts sour: gin, green Chartreuse, maraschino and lime, shaken and served up.",
          why: "Four ingredients in equal measure. It works because the two liqueurs do the sweetening: Chartreuse brings herbs and strength, maraschino a bittersweet cherry note, and the lime balances both. There's no syrup.",
          mistakes: [
            "Adding syrup, which makes it cloying: the liqueurs are the sweetener.",
            "Short-pouring one of the four. With equal parts, every line changes the balance.",
          ],
          finish:
            "Pale green-yellow and slightly cloudy in a chilled cocktail glass. Herbal, sweet-tart and sharp, with no single ingredient sticking out.",
          questions: [
            situation(
              "A guest says their Last Word is cloyingly sweet. The lime was measured. What's the likely cause?",
              "Syrup was added, or the liqueurs were over-poured",
              [
                "It was shaken too hard and too long",
                "There's too much gin for the liqueurs",
                "It was served without a garnish",
              ],
              "The Chartreuse and maraschino carry all the sugar. Any extra sweetness tips it over.",
            ),
            situation(
              "A guest orders a Last Word and you're out of green Chartreuse. What do you do?",
              "Tell them, and suggest another drink",
              [
                "Use yellow Chartreuse; it's the same liqueur",
                "Use extra maraschino to make up the volume",
                "Leave it out and add more gin",
              ],
              "Chartreuse is a quarter of the drink and most of its flavor. A swap makes a different drink, so the guest should choose.",
            ),
          ],
        },
      ],
    },
  ],
});
