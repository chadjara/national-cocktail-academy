import { ask, points, situation, text } from "../../helpers";
import type { CourseInput } from "../../schema";
import { familyCourse } from "../family-course";

export const julepsAndSmashes: CourseInput = familyCourse({
  id: "juleps-and-smashes",
  title: "Juleps & Smashes",
  summary:
    "Muddled mint, citrus and herbs, often over crushed ice. Fresh, aromatic and built for hot weather.",
  icon: { kind: "glass", glass: "julep-cup" },
  family: "julep-smash",
  intro: {
    id: "herbs-and-crushed-ice",
    title: "Herbs, citrus and crushed ice",
    summary: "Muddling with the right pressure, and serving very cold.",
    blocks: [
      text(
        "Juleps and smashes get their flavor from fresh herbs and citrus pressed straight into the drink. The skill is in muddling: herbs gently, just enough to release their aroma; citrus wedges with enough pressure to release juice and peel oils, without grinding the bitter pith.",
        "Many are served over crushed ice, which chills them fast and frosts the glass. The garnish matters here too: a fresh mint or basil sprig set right by the straw, so the guest smells it on every sip.",
      ),
      points(
        [
          "Press herbs gently; press citrus wedges enough to release juice and oil.",
          "Crushed ice for the Julep, the Caipirinha and the Whiskey Smash; the Mojito and Gin Basil Smash go over cubes.",
          "The shaken smashes are double strained, so no herb bits reach the straw.",
          "A big, fresh herb sprig as garnish, slapped lightly to wake it up.",
        ],
        "What this family has in common",
      ),
      ask(
        "Why should mint be muddled gently?",
        "Shredding it releases bitter, grassy flavors",
        [
          "Mint loses its color if pressed hard",
          "Gentle muddling dissolves the sugar faster",
          "Hard muddling makes the drink stronger",
        ],
        "Gentle pressure releases the aromatic oils. Tearing the leaves releases bitter, grassy notes.",
      ),
      situation(
        "You've built a Mint Julep, but the outside of the cup isn't frosting. What do you do?",
        "Keep stirring with more crushed ice until it frosts",
        [
          "Put the cup in the freezer for a minute",
          "Add a few cubes of ice to chill it faster",
          "Serve it; the frost is only for looks",
        ],
        "The frost tells you the drink is properly cold and diluted. Stir with more crushed ice until it appears.",
      ),
    ],
  },
  drinks: [
    {
      id: "mojito",
      focus:
        "Cuba's classic: mint, sugar and lime pressed gently, then a splash of soda, ice, rum and a soda top.",
      why: "Mint, sugar and lime are pressed together in the glass, because the sugar helps release the mint's oils. A splash of soda and ice go in, then the rum, and soda tops it into a long, cold drink. Lift from the bottom so the sugar and lime don't stay at the base.",
      mistakes: [
        "Shredding the mint, which turns it bitter and clogs the straw.",
        "Not lifting from the bottom, so the first sips are rum and soda and the last are sugar and lime.",
      ],
      finish:
        "Mint leaves and lime through clear soda and ice in a Collins glass, with a mint sprig and a lime slice. Fresh mint and lime, lightly sweet, cold and fizzy from first sip to last.",
      specRecall: true,
      questions: [
        situation(
          "A guest says the first sips of their Mojito were strong rum and the last were sugary. What did you skip?",
          "Lifting it from the bottom to mix it",
          [
            "Shaking it before topping with soda",
            "Muddling the mint harder at the start",
            "Adding the rum before the lime",
          ],
          "The sugar and lime sit under the ice. One lift from the bottom with a barspoon mixes them through without knocking out the fizz.",
        ),
        situation(
          "You're out of fresh mint and a Mojito order comes in. What do you do?",
          "Tell the guest and suggest another rum drink",
          [
            "Use a drop of mint liqueur instead",
            "Make it without mint",
            "Use dried mint from the kitchen",
          ],
          "Fresh mint is the point of a Mojito. A substitute makes a different drink, so the guest should know and choose.",
        ),
      ],
    },
    {
      id: "mint-julep",
      focus:
        "The Kentucky Derby drink: bourbon, sugar and mint over a mound of crushed ice in a frosted metal cup.",
      why: "Mint pressed gently with powdered sugar and a little water in the cup, then crushed ice and 60 ml of bourbon, stirred until the cup frosts. The crushed ice chills the bourbon fast and dilutes it into an easy sipper. A big mint sprig sits by the straw so the guest smells mint with every sip.",
      mistakes: [
        "Using cubed ice, which doesn't frost the cup or dilute the bourbon enough.",
        "Holding the cup by its body, which melts the frost. Hold it by the base.",
      ],
      finish:
        "A frosted julep cup packed with crushed ice, crowned with more ice and a big mint sprig. Ice-cold bourbon, softly sweet, with fresh mint on the nose.",
      questions: [
        ask(
          "Why is the Mint Julep served in a metal cup?",
          "Metal frosts over and keeps the drink ice-cold",
          [
            "It keeps the drink from diluting",
            "Metal stops the mint from browning",
            "It's tradition; a glass chills just as fast",
          ],
          "The julep cup chills so fast it frosts, which keeps the drink cold and makes the serve.",
        ),
        situation(
          "You're out of julep cups and a Mint Julep order comes in. What do you do?",
          "Use a rocks glass packed with crushed ice, and tell the guest",
          [
            "Build it over cubed ice in a highball glass",
            "Tell them you can't make it without a cup",
            "Shake it and serve it up in a coupe",
          ],
          "Crushed ice and a long stir make the drink; the cup makes the frost. A rocks glass won't frost the same way, so say so.",
        ),
      ],
    },
    {
      id: "caipirinha",
      focus:
        "Brazil's national drink: lime wedges muddled with sugar, then cachaça and crushed ice, all in the glass.",
      why: "Lime wedges are muddled with sugar in the glass so you get both the juice and the oils from the peel. Then cachaça and crushed ice go in and it's stirred together. Nothing is strained: the lime stays in the drink.",
      mistakes: [
        "Grinding the lime until the white pith breaks down, which turns it bitter.",
        "Using cubed ice, which doesn't chill and dilute it enough.",
      ],
      finish:
        "Cloudy, pale green, with lime wedges through crushed ice in a rocks glass. Sharp, fresh lime with grassy cachaça and a sweet finish, no bitterness.",
      questions: [
        situation(
          "A guest says their Caipirinha tastes bitter. What's the likely cause?",
          "The pith was ground up with the lime",
          [
            "There wasn't enough cachaça",
            "The lime wedges were left in the drink",
            "It was stirred instead of shaken",
          ],
          "Press the wedges to release juice and oil. Grinding the pith releases bitterness.",
        ),
        ask(
          "Why isn't a Caipirinha strained?",
          "The muddled lime stays in the glass as part of the drink",
          [
            "It's too thick to strain",
            "There's nothing to strain once the lime breaks down",
            "So it can be made faster in a rush",
          ],
          "The wedges keep giving up lime oil as the guest drinks, and they're part of the look.",
        ),
      ],
    },
    {
      id: "whiskey-smash",
      focus:
        "Lemon wedges and mint muddled with syrup, shaken with bourbon and double strained over crushed ice.",
      why: "Muddling half a lemon in wedges gives juice and peel oils; the mint is pressed just enough to bruise it. After a hard shake with bourbon, a double strain keeps the bits of mint and lemon out of the drink. Crushed ice keeps it very cold.",
      mistakes: [
        "Skipping the fine strainer, so bits of mint and lemon end up in the straw.",
        "Pounding the mint along with the lemon, which makes it bitter.",
      ],
      finish:
        "Golden over crushed ice in a rocks glass, with a mint sprig. Bright lemon and bourbon, a little sweet, with fresh mint and no bits in the straw.",
      questions: [
        situation(
          "A guest keeps getting bits of mint in their straw. What did you skip?",
          "Double straining through a fine strainer",
          ["Muddling the mint longer", "Shaking it longer", "Adding the mint after shaking"],
          "The fine strainer under the Hawthorne catches the herb and lemon fragments a muddled drink leaves behind.",
        ),
        ask(
          "Why does the Whiskey Smash muddle lemon wedges instead of using measured juice?",
          "The peel's oils come out along with the juice",
          [
            "It's quicker than juicing a lemon to order",
            "Wedges are less sour than measured juice",
            "Measured juice would make it far too sour",
          ],
          "The peel's oils add aroma that juice alone doesn't have.",
        ),
      ],
    },
    {
      id: "gin-basil-smash",
      focus:
        "A modern classic from Hamburg: gin, lemon, sugar and a big handful of basil, muddled, shaken and double strained.",
      why: "It's the 2 : ¾ : ¾ sour with ten basil leaves. The basil is pressed lightly in the shaker, then shaken hard with the gin, lemon and syrup, which turns the drink bright green. A double strain over fresh ice keeps out the leaf.",
      mistakes: [
        "Pulping the basil, which makes it bitter and dull.",
        "Skipping the double strain, which leaves flecks of leaf in the drink.",
      ],
      finish:
        "Bright green and cloudy over fresh ice in a rocks glass, with a basil sprig. Fresh, herbal and tart, with no bitterness and no flecks of leaf.",
      questions: [
        situation(
          "Your Gin Basil Smash comes out a dull, dark green and tastes bitter. What happened?",
          "The basil was pulped instead of pressed lightly",
          [
            "There wasn't enough basil",
            "It was shaken too hard",
            "The lemon was squeezed too early",
          ],
          "Basil bruises easily. Press it lightly; a hard shake then pulls out the bright color and flavor.",
        ),
        ask(
          "Which template is the Gin Basil Smash built on?",
          "The 2 : ¾ : ¾ sour, with basil",
          [
            "The Old Fashioned: spirit, sugar and bitters",
            "The highball: spirit and mixer",
            "The Collins: a sour topped with soda",
          ],
          "60 ml gin, 22.5 ml lemon and 22.5 ml syrup is the sour template exactly. The basil makes it a smash.",
        ),
      ],
    },
  ],
});
