import { ask, points, situation, text, warning } from "../../helpers";
import type { CourseInput } from "../../schema";
import { drinkCourse } from "../drink-course";

export const tiki: CourseInput = drinkCourse({
  id: "tiki",
  group: "deeper",
  title: "Tiki",
  summary:
    "Layered rums, fresh citrus, spiced syrups and crushed ice. The most complex drinks to build, and the most fun to serve.",
  icon: { kind: "glass", glass: "hurricane" },
  family: "tiki-tropical",
  parts: [
    {
      intro: {
        id: "the-tiki-formula",
        title: "The tiki formula",
        summary: "Many rums, fresh citrus, spiced syrups and plenty of ice.",
        blocks: [
          text(
            "Tiki began in 1930s California with Donn Beach and Trader Vic, who blended several rums with fresh citrus and house syrups to create drinks that tasted like an escape. The best tiki drinks are carefully balanced sours underneath all the theater.",
            "Expect specialty ingredients, and learn what each one is, because guests will ask.",
          ),
          points(
            [
              "Orgeat: a sweet almond syrup, often with orange flower water. The backbone of the Mai Tai, which you'll find in Mint, Herbs & Tropical. It contains tree nuts.",
              "Falernum: a lime, ginger and clove flavored liqueur or syrup from Barbados. In the Zombie. Many falernums contain almond too.",
              "Donn's mix: two parts grapefruit juice to one part cinnamon syrup, one of Donn Beach's house mixes. In the Zombie.",
              "Rich demerara syrup: two parts demerara sugar to one part water, for depth and molasses notes.",
              "Two or three different rums in one drink, each chosen for a reason.",
            ],
            "The tiki pantry",
          ),
          points(
            [
              "Several rums blended for depth.",
              "Fresh lime, plus spiced or nutty syrups.",
              "Shaken, blended or swizzled with lots of crushed ice.",
              "Generous garnishes: mint, pineapple, cherries.",
            ],
            "What this family has in common",
          ),
          warning(
            "Strong drinks in disguise",
            "Many tiki drinks hold two or three standard drinks of alcohol behind the fruit. Donn Beach famously limited guests to two Zombies. Keep track of what you serve.",
          ),
          situation(
            "A guest with a tree-nut allergy wants something from the tiki menu. What do you do?",
            "Check every spec and label for nuts, then steer them to drinks without any",
            [
              "Avoid only the drinks with orgeat in the spec",
              "Make a Mai Tai and leave the orgeat in, since it's only syrup",
              "Tell them tiki drinks are all nut-free",
            ],
            "Orgeat is almond syrup, many falernums contain almond, and amaretto is nut-flavored. Check every syrup and liqueur in the spec, and never guess with an allergy.",
          ),
          ask(
            "What is Donn's mix?",
            "Grapefruit and cinnamon syrup, two to one",
            [
              "A blend of three house rums",
              "Lime juice and falernum, one to one",
              "Pineapple juice and orgeat, two to one",
            ],
            "Donn Beach kept his recipes secret by giving them house names. Donn's mix is grapefruit and cinnamon, and it goes in the Zombie.",
          ),
        ],
      },
      drinks: [
        {
          id: "jungle-bird",
          focus:
            "A 1970s Kuala Lumpur classic: rum, Campari, pineapple, lime and demerara syrup. Bitter meets tropical. The blackstrap rum is a modern New York change, now the usual one.",
          why: "Blackstrap rum and Campari make a dark, bitter backbone; pineapple and lime bring it back to the tropics; rich demerara syrup ties them together. It's shaken hard, which makes the pineapple froth, and strained over fresh ice.",
          mistakes: [
            "Using a light rum, which lets the Campari take over.",
            "Over-pouring the Campari, which makes it harshly bitter.",
          ],
          finish:
            "Deep red-brown with a pineapple froth, over fresh ice in a rocks glass, with a pineapple wedge. Bittersweet, fruity and rich, with molasses in the finish.",
          questions: [
            situation(
              "A Jungle Bird tastes harshly bitter. What happened?",
              "The Campari was over-poured",
              ["There was too much pineapple", "It was shaken too long", "The rum was too dark"],
              "Campari is half the rum's measure for a reason. Poured heavy, its bitterness takes over.",
            ),
            ask(
              "What does the Campari do in a Jungle Bird?",
              "A bitter edge to balance the pineapple and rum",
              [
                "It replaces the lime as the sour element",
                "Sweetens the drink in place of syrup",
                "Colors it without changing the taste",
              ],
              "Bitterness keeps a pineapple drink from tasting like juice.",
            ),
          ],
        },
        {
          id: "zombie",
          focus:
            "Donn Beach's legendary three-rum blend with lime, falernum, Donn's mix, grenadine and spice. Strong: serve with care.",
          why: "Three rums, 120 ml in all, balanced by lime, falernum, Donn's mix, a little grenadine, Angostura and a few drops of absinthe. It's pulsed briefly in a blender with cracked ice, so it's cold and diluted without turning into slush.",
          mistakes: [
            "Blending too long, which turns it into a watery slush.",
            "Serving a guest a second without a thought. It holds 120 ml of rum, and the Library note says one per guest.",
          ],
          finish:
            "Deep amber in a Collins glass with crushed ice and a mint sprig. Spiced and fruity: grapefruit, cinnamon and lime over dark rum. Strong, and it tastes it.",
          questions: [
            situation(
              "Your bar's limit is one Zombie per guest. A guest finishes theirs and orders another. What do you do?",
              "Explain the limit and offer something lighter",
              [
                "Make another; the limit is only for busy nights",
                "Make a smaller one with half the rum",
                "Make another, but slowly",
              ],
              "A Zombie holds 120 ml of rum. Donn Beach limited guests to two, and many bars now stop at one. Hold the line kindly and offer a lighter drink.",
            ),
            situation(
              "You're out of Donn's mix and a Zombie order comes in. What do you do?",
              "Batch it: two parts grapefruit to one of cinnamon syrup",
              [
                "Leave it out; it's only 15 ml of the drink",
                "Use the same amount of pineapple juice",
                "Use extra falernum to make up the volume",
              ],
              "Donn's mix brings the grapefruit and cinnamon that define the Zombie. It's quick to make if you have the cinnamon syrup.",
            ),
          ],
        },
        {
          id: "queens-park-swizzle",
          focus:
            "Demerara rum, lime, sugar and mint, swizzled over crushed ice until the glass frosts, with Angostura floated on top.",
          why: "A demerara rum sour with mint, built and swizzled in the glass over crushed ice until the glass frosts. The four dashes of Angostura go on last, floated so they sit as a red layer over the pale drink and hit the nose first.",
          mistakes: [
            "Stirring in the bitters, which loses the layered look and the aroma.",
            "Swizzling too little, so the drink isn't cold and the glass doesn't frost.",
          ],
          finish:
            "A frosted Collins glass of pale green-gold crushed ice, a red band of Angostura on top and a mint sprig. Cold, minty and sharp, with spice from the bitters.",
          questions: [
            ask(
              "How do you swizzle a drink?",
              "Spin a swizzle stick between your palms, up and down through crushed ice",
              [
                "Shake it briefly with crushed ice",
                "Stir it slowly with a barspoon for 30 seconds",
                "Blend it for a few seconds",
              ],
              "Swizzling churns the crushed ice through the drink until the glass frosts.",
            ),
            situation(
              "A Queen's Park Swizzle goes out a uniform brown with no red layer. What happened?",
              "The bitters were stirred in instead of floated",
              [
                "There weren't enough dashes of bitters",
                "The rum was too dark for the drink",
                "The ice was cubed instead of crushed",
              ],
              "Swizzle first, top with more ice, then float the bitters so they sit on top.",
            ),
          ],
        },
      ],
    },
  ],
});
