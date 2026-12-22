import { ask, points, situation, text, warning } from "../../helpers";
import type { CourseInput } from "../../schema";
import { familyCourse } from "../family-course";

export const tiki: CourseInput = familyCourse({
  id: "tiki",
  title: "Tiki & Tropical",
  summary:
    "Layered rums, fresh citrus, spiced syrups and crushed ice. The most complex family to build, and the most fun to serve.",
  icon: { kind: "glass", glass: "hurricane" },
  family: "tiki-tropical",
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
          "Orgeat: a sweet almond syrup, often with orange flower water. The backbone of the Mai Tai. It contains tree nuts.",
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
      id: "mai-tai",
      focus:
        "Trader Vic's masterpiece: two rums, orange curaçao, orgeat and lime over crushed ice, garnished with mint and the spent lime shell.",
      why: "Two rums for depth, a full 30 ml of lime, and orange curaçao, orgeat and a little syrup for sweetness. The orgeat's almond is what makes it a Mai Tai. It's shaken and poured over crushed ice, and the spent lime shell goes in as the garnish.",
      mistakes: [
        "Making a resort-style punch with white rum and pineapple juice. That isn't the Mai Tai spec.",
        "Leaving out the orgeat, or using an almond-flavored liqueur in its place.",
      ],
      finish:
        "Amber-gold and slightly cloudy over crushed ice in a double rocks glass, with a mint sprig and the spent lime shell. Rich rum, sharp lime, almond and orange.",
      questions: [
        situation(
          "A guest orders a Mai Tai and says they had a red one with pineapple on vacation. What do you tell them?",
          "Explain that the classic has no pineapple, and ask which they'd like",
          [
            "Make it red with grenadine so it matches theirs",
            "Add pineapple juice to the spec so it tastes familiar",
            "Tell them the one they had on vacation was wrong",
          ],
          "Many resorts serve a punch under the Mai Tai name. Explain the classic kindly and let the guest decide.",
        ),
        ask(
          "Why does the Mai Tai use two rums?",
          "Blending two styles gives more depth than either alone",
          [
            "One is for color and one for strength",
            "Two rums keep the orgeat from separating",
            "The spec allows either, so bars use both",
          ],
          "Tiki bartenders blend rums the way a chef layers seasoning. Each brings something the other doesn't.",
        ),
      ],
    },
    {
      id: "pina-colada",
      focus:
        "Rum, coconut cream and pineapple, blended with ice until smooth. Puerto Rico's national drink.",
      why: "50 ml white rum, 30 ml coconut cream and 50 ml pineapple juice, blended with ice until smooth. The coconut cream gives it body and sweetness, and the pineapple its brightness. The ice makes it cold and thick, so measure it rather than filling the blender.",
      mistakes: [
        "The wrong amount of ice: too much makes it chunky and icy, too little leaves it thin.",
        "Blending so long that the friction warms it and it separates.",
      ],
      finish:
        "Thick, smooth and pale yellow in a hurricane glass, with a pineapple wedge and a cherry. Creamy coconut and sweet pineapple, with the rum underneath.",
      questions: [
        situation(
          "Your Piña Colada comes out chunky and icy. What's the likely cause?",
          "Too much ice for the amount of liquid",
          [
            "Not enough coconut cream for the rum",
            "The rum wasn't chilled before blending",
            "It was blended for far too long",
          ],
          "Ice is part of the recipe in a blended drink. Measure it the same way every time.",
        ),
        ask(
          "What gives a Piña Colada its body?",
          "The coconut cream",
          ["The pineapple juice", "The white rum", "Extra ice"],
          "Coconut cream is rich and sweet. It turns the drink thick and smooth, where juice alone would be thin.",
        ),
      ],
    },
    {
      id: "jungle-bird",
      focus:
        "A 1970s Kuala Lumpur classic: blackstrap rum, Campari, pineapple, lime and demerara syrup. Bitter meets tropical.",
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
          "A guest finishes a Zombie and orders another. What do you do?",
          "Explain it's a one-per-guest drink and offer something lighter",
          [
            "Make another; the limit is only for busy nights",
            "Make a smaller one with half the rum",
            "Make another, but slowly",
          ],
          "A Zombie holds 120 ml of rum. Donn Beach limited guests to two; our Library note says one. It's a house limit worth keeping, so offer a lighter drink.",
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
});
