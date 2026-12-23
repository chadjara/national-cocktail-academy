import { ask, points, situation, steps, text, tip, warning } from "../helpers";
import type { CourseInput } from "../schema";

export const barTools: CourseInput = {
  id: "bar-tools",
  group: "deeper",
  title: "Bar Tools",
  summary:
    "The sixteen tools on every professional station, the prep behind them, and the habits that keep you fast and clean.",
  icon: { kind: "tool", tool: "jigger" },
  lessons: [
    {
      id: "your-station",
      title: "Your station",
      summary: "How a well is laid out, why everything has one home, and how to keep moving.",
      blocks: [
        text(
          "A bartender's station is a small workshop. Behind every busy bar, each person works from a well: an ice bin in the middle, the most-poured bottles in a rail in front of it, and the tools laid out on a bar mat within one step.",
          "Speed behind the bar doesn't come from moving fast. It comes from never searching. Every tool, bottle and garnish has one home, and it goes back there the moment you're done with it. Bartenders call this mise en place: everything in its place before the first guest sits down.",
        ),
        { kind: "tools", tools: ["bar-mat", "speed-pourer", "ice-scoop"] },
        steps("Setting up before a shift", [
          "Fill the ice well with fresh ice and put the scoop in its holder, never buried in the ice.",
          "Fit speed pourers to the well bottles, all spouts facing the same way.",
          "Juice citrus, make syrups and cut garnishes. Label and date everything.",
          "Lay out jiggers, shakers, strainers and spoons on the bar mat in the same order every shift.",
          "Stock glassware, napkins and straws so you never leave the well mid-order.",
        ]),
        points(
          [
            "Use the time a drink shakes or stirs: look up, greet new guests, read the next ticket.",
            "Re-ice before the well runs low, between rounds, with a clean ice bucket. Never with a glass.",
            "Put every bottle and tool back in its home as you finish with it, not at the end of the round.",
          ],
          "Staying fast in a rush",
        ),
        tip(
          "Same layout, every shift",
          "Pick a layout and keep it. When the jigger is always to the right of the tins, your hand finds it without your eyes, and that's how a bartender makes four drinks while talking to a fifth guest.",
        ),
        situation(
          "Mid-rush, you finish scooping ice for a round. Where does the scoop go?",
          "Back in its holder, outside the ice",
          [
            "Buried in the ice, so it's ready for the next round",
            "Into an empty pint glass on the bar mat",
            "Into the sink to rinse between uses",
          ],
          "A scoop left in the ice puts a handle your hands have touched into ice that goes into drinks. Some health codes allow a scoop to stand in the ice with its handle up, but a holder is the safer habit.",
        ),
        situation(
          "You're shaking a Daiquiri when a new guest sits down at your end of the bar. What do you do?",
          "Keep shaking, make eye contact and let them know you'll be right with them",
          [
            "Stop shaking, set the tins down and take their order",
            "Finish the round first, then look up for new guests",
            "Keep your head down so they don't interrupt the order",
          ],
          "A shake is twelve seconds you can use. Stopping mid-shake leaves the drink under-diluted, and ignoring a guest is how they decide nobody is coming.",
        ),
        situation(
          "Your ice well is almost empty in the middle of a busy round. What do you do?",
          "Finish the drinks in hand, then refill from the ice machine with a clean ice bucket",
          [
            "Scoop ice from the machine with a pint glass to be quick",
            "Use the ice left over in the shaker tins",
            "Keep going until it's completely empty, then refill",
          ],
          "Glass chips are invisible in ice, and shaker ice is broken and half-melted. Re-ice with a proper bucket before you run out, so you never serve a drink short of ice.",
        ),
      ],
    },
    {
      id: "measuring",
      title: "Measuring with a jigger",
      summary: "Accurate pours are the difference between a recipe and a guess.",
      blocks: [
        text(
          "A cocktail is a balance of strong, sweet, sour and bitter. A quarter ounce too much lime and a Daiquiri is sharp; too little and it's flat. Professionals measure every pour, every time, with a jigger.",
          "A common US jigger has a 1 oz cup on one end and a 2 oz cup on the other, with lines inside for ¼, ½ and ¾ oz (some have 1½ oz too). House pours vary: most US bars pour 1½ oz for a shot or a highball, some 1¼ oz. Learn your bar's.",
        ),
        { kind: "tools", tools: ["jigger"] },
        steps("A clean, accurate pour", [
          "Hold the jigger between your index and middle fingers, level, over the tin, not over the bar.",
          "Pour until the liquid reaches the rim, so the surface sits level with the edge.",
          "Tip it into the tin with a flick of the wrist, so it empties completely.",
          "Pour in the same order on every drink, so you never miss an ingredient or double one.",
        ]),
        tip(
          "Fill to the rim",
          "Measuring to just below the rim shorts every drink. Fill the jigger to the brim. If you spill, you're pouring too fast.",
        ),
        ask(
          "When is a jigger pour accurate?",
          "When the liquid is level with the rim",
          [
            "When it's just below the rim, so it doesn't spill",
            "When it bulges slightly above the rim",
            "When it reaches the inside line closest to the top",
          ],
          "Fill the jigger right to the rim. Stopping short shorts every drink, and a domed pour adds extra you can't see.",
        ),
        situation(
          "A coworker's Daiquiris come out smaller and less balanced than yours, from the same spec and the same lime. You watch them pour. What's most likely?",
          "They stop each jigger pour just below the rim",
          [
            "They're using a different brand of rum",
            "They shake for twelve seconds instead of ten",
            "They pour the lime before the rum",
          ],
          "A short pour on every line changes the balance and the size of the drink. Twelve seconds of shaking and a different build order don't change the recipe.",
        ),
      ],
    },
    {
      id: "shakers",
      title: "Shakers",
      summary: "The Boston shaker and the cobbler: how they seal, and how to open them.",
      blocks: [
        text(
          "Shaking chills, dilutes and aerates a drink in about twelve seconds. Two shakers dominate. The Boston shaker is two pieces, a large tin and a smaller tin or a mixing glass, and most professional bars use the tin-on-tin version. The cobbler has a built-in strainer and cap and is more common at home.",
        ),
        { kind: "tools", tools: ["boston-shaker", "cobbler-shaker"] },
        steps("Using a Boston shaker", [
          "Fill the small tin with ice, then pour in the ingredients.",
          "Set the large tin over it at a slight angle and give it one firm tap to seal.",
          "Hold both tins, small tin toward you, and shake hard over your shoulder.",
          "To open, hold it with the small tin on top and strike the large tin with the heel of your hand where the two tins meet.",
        ]),
        tip(
          "Why the angle matters",
          "Sealing the tins at an angle leaves a gap on one side. That's where you strike to break the seal. A straight-on seal is much harder to open.",
        ),
        warning(
          "Point it away from guests",
          "Shake with the small tin toward you, over your shoulder, never across the bar. If the seal fails mid-shake, the drink lands on you, not on a guest or a coworker.",
        ),
        situation(
          "After a hard shake, the tins won't come apart. What do you do?",
          "Strike the large tin where the two tins meet",
          [
            "Twist the two tins in opposite directions",
            "Bang the bottom of the tins on the bar top",
            "Pry them apart with a barspoon",
          ],
          "Cold contracts the metal and locks the seal. A firm hit on the large tin at the gap left by the angled seal pops it open; twisting and banging only tighten it or dent the tin.",
        ),
        situation(
          "Mid-shake, drink starts dripping down the outside of your tins. What's wrong?",
          "The seal isn't tight. Stop, reseal with a firm tap, then shake again",
          [
            "Nothing. Some leaking is normal on a hard shake",
            "Too much ice. Pour some out and keep shaking",
            "You're shaking too hard. Shake more gently",
          ],
          "A good seal doesn't leak. A drip now becomes a spray across the bar, or at a guest, a second later.",
        ),
      ],
    },
    {
      id: "strainers",
      title: "Strainers",
      summary: "Hawthorne, julep and fine strainers, and when to double strain.",
      blocks: [
        text(
          "A strainer keeps the ice in the tin and everything else out of the glass. The type you reach for depends on whether the drink was shaken or stirred, and how smooth it should be.",
        ),
        { kind: "tools", tools: ["hawthorne-strainer", "julep-strainer", "fine-strainer"] },
        points([
          "Hawthorne strainer: fits over a shaker tin. Use it for shaken drinks.",
          "Julep strainer: sits inside a mixing glass. Use it for stirred drinks.",
          "Fine strainer: held under the main strainer to catch ice chips, pulp and herbs.",
          "Double straining: Hawthorne and fine strainer together, for drinks served up or with muddled herbs.",
        ]),
        tip(
          "Close the gate",
          "Push the Hawthorne's front edge (the gate) forward to tighten the gap against the tin. A closed gate holds back more ice chips and fruit.",
        ),
        ask(
          "Which strainer is shaped to sit inside a mixing glass?",
          "Julep strainer",
          ["Hawthorne strainer", "Fine strainer on its own", "Cobbler cap"],
          "The julep strainer's bowl sits inside a mixing glass. The Hawthorne's spring is made to fit a shaker tin.",
        ),
        ask(
          "Why would you double strain a Gin Basil Smash?",
          "To catch the bits of muddled basil and ice chips",
          ["To make it colder", "To add more dilution", "To slow the pour so it doesn't splash"],
          "Muddled herbs leave fragments that get stuck in teeth. A fine strainer under the Hawthorne catches them.",
        ),
      ],
    },
    {
      id: "spoon-glass-muddler",
      title: "Barspoon, mixing glass and muddler",
      summary: "The tools for stirred drinks and for pressing fruit and herbs.",
      blocks: [
        text(
          "Stirred drinks need a heavy mixing glass and a long barspoon. The weight of the glass keeps it steady, and the twisted handle of the spoon lets it spin smoothly between your fingers. The muddler is for pressing: it releases juice from fruit and oil from herbs.",
        ),
        { kind: "tools", tools: ["mixing-glass", "barspoon", "muddler"] },
        steps("Stirring like a professional", [
          "Fill the mixing glass two-thirds with ice, then add the ingredients.",
          "Hold the spoon between your thumb and first two fingers, like a pencil, with the back of the bowl against the glass.",
          "Push and pull with your fingers so the spoon glides around the inside of the glass. Ice and spoon move as one.",
          "Stir for about 20 to 30 seconds, then strain with a julep strainer.",
        ]),
        warning(
          "Press, don't pound",
          "Mint and basil turn bitter when they're shredded. Press herbs gently with the muddler and twist. Citrus needs more pressure to give up its juice and oil.",
        ),
        ask(
          "About how much is one barspoon?",
          "About a teaspoon (5 ml)",
          ["About a tablespoon (15 ml)", "About an ounce (30 ml)", "A few drops (1 ml)"],
          "A barspoon holds about a teaspoon (5 ml). Recipes use it for strong ingredients like maraschino or absinthe.",
        ),
        situation(
          "While you stir a Manhattan, the ice clatters loudly and chips against the glass. What's the fix?",
          "Keep the back of the spoon against the glass",
          [
            "Stir faster so it's done sooner",
            "Stir up and down instead of around",
            "Use less ice in the mixing glass",
          ],
          "A good stir is nearly silent. Churning the spoon through the ice breaks it into chips that end up in the drink. Less ice melts faster and waters it down.",
        ),
      ],
    },
    {
      id: "knives-and-citrus",
      title: "Knives, peelers and the citrus press",
      summary: "Cutting garnishes and juicing citrus safely and to order.",
      blocks: [
        text(
          "Fresh citrus is the heartbeat of a cocktail bar. Bottled juice tastes flat and cooked. The garnish tools turn the same fruit into twists, wheels and spirals.",
        ),
        { kind: "tools", tools: ["citrus-press", "peeler", "channel-knife", "paring-knife"] },
        points([
          "A Y-peeler cuts wide twists fast. Take the zest, not the bitter white pith.",
          "A channel knife cuts long, thin spirals.",
          "A citrus press juices halves fast, and squeezes a little oil from the peel into the juice too.",
          "Cut on a board, never in your hand, and keep the knife sharp.",
        ]),
        warning(
          "Knife safety",
          "A dull knife is the dangerous one: it slips. Cut away from your body, curl your fingertips under on the hand holding the fruit, and never leave a knife in the sink where someone can't see it.",
        ),
        ask(
          "What part of the citrus peel do you want in a twist?",
          "The colored zest, with as little white pith as possible",
          [
            "The zest with a thick layer of pith, so it holds its shape",
            "A strip with some flesh attached, for juice",
            "The pith side only, for a milder flavor",
          ],
          "The zest holds the aromatic oils. The pith underneath is bitter, and flesh drips juice into the drink.",
        ),
        situation(
          "You're cutting forty lime wedges before service and the knife keeps sliding off the peel. What do you do?",
          "Stop and switch to a sharp knife",
          [
            "Press down harder so it bites",
            "Hold the lime in your hand to control it better",
            "Cut faster so the knife doesn't have time to slip",
          ],
          "A knife that slides off citrus peel is dull, and a dull knife is the one that cuts you. Sharpen it or swap it before the next lime.",
        ),
      ],
    },
    {
      id: "prep",
      title: "Prep: syrups, juice and batching",
      summary: "Making the house syrups, juicing for the shift, labeling, and batching basics.",
      blocks: [
        text(
          "A cocktail bar is a small kitchen. The syrups and juices you make before service are ingredients in every drink, so they're measured, labeled and dated like any other food.",
          "Ratios are by weight unless your house recipe says otherwise: weigh the sugar and the water, stir until the sugar dissolves, cool, bottle and label. Warm water dissolves sugar faster; you don't need to boil it.",
        ),
        points(
          [
            "Simple syrup (1:1): equal weights of sugar and water. The everyday sweetener in this app's specs.",
            "Rich syrup (2:1): two parts sugar to one part water. Sweeter by volume, so use less. Demerara sugar makes the rich demerara syrup tiki drinks call for.",
            "Honey syrup: honey thinned with warm water so it mixes cold. Ratios vary, often 1:1 or 3:1 honey to water; follow your house recipe.",
            "Agave syrup: agave nectar thinned with water, usually 1:1, as in a Tommy's Margarita.",
          ],
          "The house syrups",
        ),
        points(
          [
            "Juice citrus for the shift, keep it cold and covered, and use it the same day. Lime and lemon lose their brightness within hours.",
            "Strain out seeds and heavy pulp so the jigger measures juice, not solids.",
            "Label every bottle with what it is, the date and time it was made, and your initials.",
            "First in, first out: new prep goes behind the old, never on top of it.",
            "Throw out anything cloudy, fizzy, moldy or off-smelling, whatever the label says.",
          ],
          "Juice, labels and shelf life",
        ),
        points(
          [
            "Batch only what doesn't spoil together: spirits, liqueurs, vermouth and bitters. Add citrus fresh.",
            "Scale every line of the spec by the same number of drinks, and write the recipe on the label.",
            "A batched stirred drink still needs dilution. Stir each pour with ice as usual, or add water to the batch if your house recipe calls for it.",
            "Keep batches with vermouth or other wine refrigerated.",
          ],
          "Batching basics",
        ),
        tip(
          "Shelf lives are house rules",
          "There's no single shelf life for a syrup. Rich syrup keeps longer than 1:1 because the extra sugar slows spoilage, and fruit or herb syrups spoil fastest. Follow your bar's written prep guide, and date everything so you can.",
        ),
        ask(
          "A spec calls for 22.5 ml of simple syrup and you only have rich (2:1) syrup. What's closest?",
          "About 15 ml of rich syrup",
          [
            "22.5 ml of rich syrup",
            "45 ml of rich syrup",
            "22.5 ml of rich syrup plus 22.5 ml of water",
          ],
          "Rich syrup has roughly half again as much sugar as 1:1 for the same pour, so about two-thirds the volume gives the same sweetness. Taste and adjust.",
        ),
        situation(
          "At the start of your shift you find an unlabeled bottle of syrup in the fridge. What do you do?",
          "Throw it out and make a fresh, labeled batch",
          [
            "Smell it, and use it if it seems fine",
            "Label it with today's date and use it",
            "Use it up first so it doesn't go to waste",
          ],
          "Without a label you don't know what it is or how old it is. Dating it today hides its real age from the next person too.",
        ),
        situation(
          "You batch Negronis for a party: 20 drinks' worth of gin, Campari and sweet vermouth in one bottle. How do you serve each one?",
          "Pour a measured portion over ice in the glass and stir it, as the spec does",
          [
            "Pour a portion over ice and serve it without stirring",
            "Shake each portion hard with ice to save time",
            "Add the ice to the batch bottle so it's cold and ready",
          ],
          "Batching saves measuring, not dilution. Each drink still needs its stir to chill and dilute, unless the batch was made with water already in it.",
        ),
      ],
    },
    {
      id: "tools-review",
      title: "Tools review",
      summary: "Check you can pick the right tool for the job.",
      blocks: [
        text(
          "Before moving on, make sure you can pick the right tool for each job without thinking.",
        ),
        situation(
          "You're making a Manhattan. Which pair of tools do you reach for?",
          "Mixing glass and barspoon",
          [
            "Shaker tins and a Hawthorne strainer",
            "Shaker tins and a fine strainer",
            "A rocks glass and a barspoon, to build it",
          ],
          "A Manhattan is all spirit and vermouth, so it's stirred in a mixing glass and strained into a chilled glass.",
        ),
        situation(
          "You're making a Whiskey Sour. Which strainer goes over the tin?",
          "Hawthorne strainer",
          ["Julep strainer", "Fine strainer on its own", "No strainer; pour it with the ice"],
          "Shaken drinks are strained with a Hawthorne, which is made to fit over a shaker tin. The shaker's ice stays behind.",
        ),
        ask(
          "Which tool is made to cut long, thin spirals of peel, like the one on a Horse's Neck?",
          "Channel knife",
          ["Y-peeler", "Paring knife", "Citrus press"],
          "A channel knife cuts a long, thin continuous spiral. A Y-peeler cuts wide, short twists.",
        ),
        situation(
          "A Gimlet goes out with ice chips floating on top. What would have caught them?",
          "A fine strainer held under the Hawthorne",
          [
            "A julep strainer instead of the Hawthorne",
            "Shaking for longer",
            "Stirring instead of shaking",
          ],
          "Double straining catches the small ice shards a hard shake makes. Stirring would avoid them, but a Gimlet is a citrus drink and is shaken.",
        ),
      ],
    },
  ],
};
