import { ask, points, situation, text } from "../../helpers";
import type { CourseInput } from "../../schema";
import { familyCourse } from "../family-course";

export const fizzesAndCollinses: CourseInput = familyCourse({
  id: "fizzes-and-collinses",
  title: "Fizzes & Collinses",
  summary:
    "Sours lengthened with soda water: bright and refreshing, from the Tom Collins to the Ramos Gin Fizz.",
  icon: { kind: "glass", glass: "collins" },
  family: "fizz-collins",
  intro: {
    id: "a-sour-with-soda",
    title: "A sour with soda",
    summary: "The real difference between a fizz and a Collins: the ice and the soda.",
    blocks: [
      text(
        "Take a gin sour, add soda water and you have a fizz or a Collins. The two are cousins, and the difference isn't the glass. It's whether there's ice in the glass, and how much soda goes in.",
      ),
      points(
        [
          "Fizz: shaken hard, strained into a chilled glass with no ice, and given a short top of soda to lift it. Drink it while it's cold and fizzing.",
          "Collins: served over ice and lengthened with more soda. A long, slow drink.",
          "Both get the soda last, poured gently.",
          "The glass varies. In this course the Gin Fizz goes in a thin highball glass and the Ramos in a Collins glass, both with no ice. The John Collins goes in a Collins glass over ice.",
        ],
        "Fizz or Collins?",
      ),
      ask(
        "What's the real difference between a fizz and a Collins?",
        "A fizz has no ice and a short top of soda; a Collins is over ice with more soda",
        [
          "A fizz goes in a smaller glass; a Collins goes in a tall one",
          "A fizz uses lime; a Collins uses lemon",
          "A fizz is built; a Collins is shaken",
        ],
        "Ice and soda make the difference. The glass can be the same: the Ramos Fizz goes in a Collins glass, with no ice.",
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
      id: "ramos-fizz",
      focus:
        "A New Orleans showpiece: gin, citrus, cream, egg white and orange flower water, shaken long and hard for a tall, stable foam.",
      why: "A fizz made rich: lemon and lime, syrup, cream and egg white, perfumed with orange flower water. Two minutes of shaking with ice and another minute without whip the cream and egg into a stable foam, and the soda poured in at the end pushes it up above the rim.",
      mistakes: [
        "Not warning the guest, or the rest of the bar, that it takes minutes to make.",
        "Shaking for seconds instead of minutes, so the foam is loose and sinks.",
      ],
      finish:
        "A tall, white column in a Collins glass with no ice, the foam standing above the rim. Creamy and light, with lemon, lime and a floral orange flower note.",
      questions: [
        situation(
          "It's a busy Friday and a guest orders a Ramos Fizz. What do you do first?",
          "Tell them it takes several minutes, and offer to start it now",
          [
            "Make it with a quick ten-second shake",
            "Put it at the back of the queue without a word",
            "Make it after the rush and bring it when it's ready",
          ],
          "The guest deserves to know about the wait, and you need to plan for three minutes of shaking. Some bars pass the shaker along the line.",
        ),
        situation(
          "A guest with a dairy allergy asks for a Ramos Fizz. What do you tell them?",
          "It's made with cream and egg white, and suggest a Gin Fizz instead",
          [
            "Make it with half the cream",
            "Make it with milk instead of cream",
            "Make it, since the cream is only a small part",
          ],
          "Cream is a third of the Ramos's body. A Gin Fizz has no dairy, and no egg either.",
        ),
      ],
    },
  ],
});
