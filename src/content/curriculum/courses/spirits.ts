import { ask, points, situation, text, tip } from "../helpers";
import type { CourseInput } from "../schema";

/**
 * Spirits & Products. Facts here are legal definitions (mostly the US federal
 * standards of identity, plus the Mexican, Scottish, Irish and French rules
 * for their own spirits) or knowledge every reference agrees on. Anything that
 * varies by brand or bar is said to vary.
 */
export const spirits: CourseInput = {
  id: "spirits",
  group: "foundations",
  title: "Spirits & Products",
  summary:
    "What's in the bottles: how spirits are made, what legally makes a bourbon or a tequila, and the liqueurs, vermouths and bitters behind every classic.",
  icon: { kind: "glass", glass: "rocks" },
  lessons: [
    {
      id: "how-spirits-are-made",
      title: "How spirits are made",
      summary: "Fermentation, distillation, aging, and what proof means.",
      blocks: [
        text(
          "Every spirit starts as something sweet or starchy: grain, sugarcane, agave, grapes, apples. Yeast ferments the sugar into a low-alcohol wash, like a rough beer or wine. Distillation then heats that wash and collects the alcohol vapor, which boils at a lower temperature than water, to make a much stronger spirit.",
          "What happens next shapes the flavor. Some spirits are bottled unaged and clear. Others rest in wooden barrels, usually oak, which adds color and flavors like vanilla, caramel and spice.",
        ),
        points(
          [
            "Pot stills distill one batch at a time and keep more of the base ingredient's flavor.",
            "Column stills run continuously and can reach a higher proof, giving a lighter spirit.",
            "Proof is twice the alcohol by volume (ABV) in the US: 80 proof is 40% ABV.",
            "Most spirits sold in the US must be bottled at 80 proof or more.",
          ],
          "The basics",
        ),
        ask(
          "A bottle is labeled 100 proof. What is its ABV?",
          "50%",
          ["100%", "40%", "25%"],
          "In the US, proof is twice the ABV, so 100 proof is 50% alcohol by volume.",
        ),
        situation(
          "A guest asks why the bourbon on your shelf is amber but the vodka is clear. What do you tell them?",
          "Bourbon ages in charred oak barrels; vodka isn't aged",
          [
            "Bourbon is made from darker grain",
            "Bourbon has caramel coloring added for its look",
            "Vodka is filtered until the color comes out",
          ],
          "Bourbon's color comes from the new charred oak it must age in, and by law it can't have coloring added. Vodka is unaged.",
        ),
      ],
    },
    {
      id: "vodka-and-gin",
      title: "Vodka and gin",
      summary: "The neutral spirit, and the one that must taste of juniper.",
      blocks: [
        text(
          "Vodka is a neutral spirit: distilled to a very high proof so that little of the base ingredient's flavor remains. It can be made from anything fermentable, most often grain or potatoes, and sometimes grapes. Brands differ in texture and subtle flavor.",
          "Gin starts as a neutral spirit too, flavored with botanicals. By law in the US, juniper must be its main flavor. Beyond juniper, every gin chooses its own: citrus peel, coriander, angelica, orris and many more.",
        ),
        points(
          [
            "London dry: a style, not a place. Botanicals are added by redistillation, and no flavoring is added afterward.",
            "Old Tom: a slightly sweeter style, used in the Tom Collins, and historically in the Martinez.",
            "Contemporary gins: juniper still leads, but other botanicals are more forward.",
          ],
          "Gin styles you'll see behind the bar",
        ),
        ask(
          "What flavor must lead in a gin?",
          "Juniper",
          ["Citrus", "Anise", "Vanilla"],
          "Juniper is the defining flavor of gin. Other botanicals vary by brand.",
        ),
        situation(
          "A guest asks whether the London dry gin in their Martini is made in London. What's accurate?",
          "No. London dry is a style made anywhere",
          [
            "Yes, it must be made in London",
            "It must be made in England",
            "It must be made in the United Kingdom",
          ],
          "London dry describes how the gin is made: botanicals by redistillation and nothing added afterward. It can be made anywhere.",
        ),
      ],
    },
    {
      id: "rum",
      title: "Rum",
      summary: "Sugarcane spirits, from white rum to rhum agricole.",
      blocks: [
        text(
          "Rum is distilled from sugarcane products: most often molasses, sometimes fresh cane juice or cane syrup. It's made all over the world, and rules for aging and labeling vary from country to country, so the label is a guide rather than a guarantee of style.",
        ),
        points(
          [
            "White rum: unaged or lightly aged, then often filtered clear. The Daiquiri and Mojito rum.",
            "Gold and aged rums: time in oak adds color and depth.",
            "Dark and black rums: rich, often with added caramel or molasses. The Dark 'n' Stormy rum.",
            "Rhum agricole: made from fresh cane juice, grassy and bright. Associated with Martinique.",
            "Cachaça: Brazil's cane-juice spirit, the base of the Caipirinha.",
          ],
          "Styles behind the bar",
        ),
        tip(
          "Follow the spec",
          "Tiki drinks often call for a specific style, like Jamaican or demerara rum, because each tastes different. Swapping one rum for another changes the drink.",
        ),
        ask(
          "What is rum distilled from?",
          "Sugarcane, as molasses or fresh juice",
          ["Agave, roasted and crushed", "Malted barley, like whiskey", "Grapes, like brandy"],
          "All rum comes from sugarcane: most from molasses, some from fresh juice or syrup.",
        ),
        ask(
          "What makes rhum agricole different?",
          "It's distilled from fresh cane juice, not molasses",
          [
            "It's aged at least ten years in oak",
            "It's flavored with spices after distilling",
            "It's made from beet sugar instead of cane",
          ],
          "Rhum agricole is distilled from fresh cane juice, which gives it a grassy, vegetal character.",
        ),
        situation(
          "A guest orders a Mai Tai and you're out of the Jamaican rum the spec calls for. What do you do?",
          "Tell the guest and suggest the closest rum you have, or another drink",
          [
            "Use white rum; rum is rum",
            "Use spiced rum, since tiki drinks are spiced",
            "Make it without the missing rum",
          ],
          "Different rums taste very different, and the guest ordered a specific drink. Say what's changed and let them choose.",
        ),
      ],
    },
    {
      id: "tequila-and-mezcal",
      title: "Tequila and mezcal",
      summary: "Agave spirits, the 100% agave label, and the aging classes.",
      blocks: [
        text(
          "Tequila is made from blue Weber agave, in Jalisco and designated areas of a few other Mexican states. Mezcal is the wider family of agave spirits: it can be made from many species of agave, and the hearts are traditionally roasted in earthen pits, which gives many mezcals their smoky character.",
          'Read the label. "100% agave" means all the sugar came from agave. Tequila without that statement, often called mixto, needs only 51% agave sugars; the rest can come from other sugars.',
        ),
        points(
          [
            "Blanco (silver): unaged or rested less than two months.",
            "Reposado: aged in oak at least two months and less than a year.",
            "Añejo: aged in oak at least one year and less than three.",
            "Extra añejo: aged in oak at least three years.",
          ],
          "Tequila aging classes",
        ),
        ask(
          'What does "100% agave" on a tequila label mean?',
          "All of the sugar came from agave",
          ["It's aged 100 days", "It's 100 proof", "It's made from 100 agave plants"],
          "100% agave tequila is fermented only from agave sugars. Mixto can include up to 49% other sugars.",
        ),
        ask(
          "How long is a reposado aged?",
          "Two months to under a year",
          ["It's unaged, just rested", "At least three years", "Exactly one year in oak"],
          "Reposado means rested: two to twelve months in oak.",
        ),
        situation(
          "A guest tries mezcal for the first time and asks why it tastes smoky. What do you tell them?",
          "Roasting the agave in earthen pits",
          [
            "It's aged in charred barrels",
            "It's distilled over a wood fire",
            "It's made from a smoky agave species",
          ],
          "Traditional mezcal roasts the agave hearts in pits fired with wood, and the smoke carries into the spirit.",
        ),
      ],
    },
    {
      id: "american-whiskey",
      title: "American whiskey",
      summary: "What legally makes a bourbon, a straight whiskey and a rye.",
      blocks: [
        text(
          "Whiskey is distilled from a fermented mash of grain and usually aged in wood. American whiskey styles are defined by federal law, and bourbon has the best-known rules.",
        ),
        points(
          [
            "Made in the United States.",
            "Made from a mash of at least 51% corn.",
            "Distilled to no more than 160 proof.",
            "Aged in new, charred oak containers, entering at no more than 125 proof.",
            "Bottled at 80 proof or more.",
            "Nothing added but water to bring it to strength: no coloring or flavoring.",
          ],
          "To be called bourbon",
        ),
        points(
          [
            'Bourbon has no minimum aging time. "Straight" bourbon must be aged at least two years.',
            "Rye whiskey follows the same rules with at least 51% rye instead of corn. It's usually spicier and drier.",
            "Tennessee whiskey is filtered through maple charcoal before aging, under Tennessee law.",
          ],
          "Related styles",
        ),
        tip(
          "Kentucky isn't required",
          "Most bourbon is made in Kentucky, but bourbon can be made anywhere in the US.",
        ),
        ask(
          "What must a bourbon's mash be made of?",
          "At least 51% corn",
          ["At least 51% rye", "100% malted barley", "Any grain at all"],
          "Bourbon's mash must be at least 51% corn. Rye whiskey's must be at least 51% rye.",
        ),
        ask(
          "What must bourbon be aged in?",
          "New, charred oak containers",
          ["Used wine barrels", "Stainless steel tanks", "Any wooden barrel"],
          "Bourbon is aged in new charred oak, which is why used bourbon barrels go on to age Scotch, rum and tequila.",
        ),
        situation(
          "A guest insists that real bourbon has to come from Kentucky. What's accurate?",
          "Bourbon can be made anywhere in the United States",
          [
            "It has to be made in Kentucky",
            "It has to be made in Kentucky or Tennessee",
            "It has to be aged in Kentucky",
          ],
          "Bourbon must be made in the US. Most of it comes from Kentucky, but that's not required.",
        ),
      ],
    },
    {
      id: "scotch-and-irish",
      title: "Scotch and Irish whiskey",
      summary: "Single malts, blends, peat, and the three-year rule.",
      blocks: [
        text(
          "Scotch whisky must be made and aged in Scotland, for at least three years in oak casks. Irish whiskey must be made and aged on the island of Ireland, also for at least three years. Scotland usually spells it whisky; Ireland and the US usually spell it whiskey.",
        ),
        points(
          [
            "Single malt Scotch: 100% malted barley, distilled in pot stills at a single distillery.",
            "Blended Scotch: a blend of malt whiskies and grain whiskies. Most Scotch sold is blended.",
            "Peated whisky: barley dried over peat smoke. Islay single malts are known for it.",
          ],
          "Scotch on the back bar",
        ),
        tip(
          "Blends are for mixing; peat is a seasoning",
          "Specs like the Rusty Nail and Penicillin call for blended Scotch as the base. The Penicillin then floats a little peated Islay Scotch on top for smoke.",
        ),
        ask(
          "What makes a Scotch a single malt?",
          "100% malted barley, from one distillery",
          [
            "It's from one barrel",
            "It's aged a single year",
            "It's made from a single grain of any kind",
          ],
          "Single malt means only malted barley, distilled in pot stills, all at one distillery. It can blend many barrels from that distillery.",
        ),
        situation(
          "A guest asks for a smoky Scotch. Which is your best bet?",
          "A peated single malt, like many from Islay",
          ["The oldest Scotch on the shelf", "Any blended Scotch", "An Irish whiskey"],
          "Smoke comes from barley dried over peat, not from age. Islay is the region best known for peated malts.",
        ),
      ],
    },
    {
      id: "brandy",
      title: "Brandy",
      summary: "Spirits from fruit: Cognac, Calvados, pisco and more.",
      blocks: [
        text(
          "Brandy is distilled from fermented fruit, most often grapes. Cognac, from the region around the town of Cognac in France, is the best known, and it's labeled by its minimum age.",
        ),
        points(
          [
            "VS: aged at least two years.",
            "VSOP: aged at least four years.",
            "XO: aged at least ten years.",
          ],
          "Cognac age labels",
        ),
        points(
          [
            "Armagnac: another French grape brandy, from Gascony.",
            "Calvados: apple (and pear) brandy from Normandy.",
            "Applejack: American apple brandy, used in the Jack Rose.",
            "Pisco: grape brandy from Peru and Chile, the base of the Pisco Sour.",
            "Grappa: made in Italy from pomace, the skins and seeds left after winemaking.",
          ],
          "Other brandies",
        ),
        ask(
          "Which Cognac label means the youngest spirit?",
          "VS",
          ["VSOP", "XO", "Hors d'âge"],
          "VS is aged at least two years, VSOP at least four, and XO at least ten.",
        ),
        ask(
          "What is Calvados made from?",
          "Apples, and sometimes pears",
          ["Grapes, like Cognac", "Sugarcane, like rum", "Plums, like slivovitz"],
          "Calvados is the apple brandy of Normandy, and it may include pears.",
        ),
      ],
    },
    {
      id: "liqueurs-vermouth-bitters",
      title: "Liqueurs, vermouth, amari and bitters",
      summary: "The modifiers that turn a spirit into a cocktail.",
      blocks: [
        text(
          "Most classic cocktails are a base spirit plus a modifier. Knowing what each modifier is tells you how it will behave in a drink.",
        ),
        points(
          [
            "Liqueur: a spirit sweetened and flavored with fruit, herbs, spices or nuts. Triple sec, maraschino, Chartreuse, coffee liqueur.",
            "Vermouth: a wine flavored with botanicals and fortified with spirit. Dry (white) vermouth goes in a Martini; sweet (red) vermouth in a Manhattan or Negroni.",
            "Amaro: Italian for bitter. Bitter herbal liqueurs such as Campari, Aperol, Fernet-Branca and Amaro Nonino.",
            "Cocktail bitters: highly concentrated, used in dashes to season a drink. Angostura, Peychaud's, orange bitters.",
          ],
          "The modifiers",
        ),
        tip(
          "Vermouth is wine",
          "Once opened, vermouth oxidizes like any wine. Keep it in the refrigerator and use it within a few weeks.",
        ),
        ask(
          "What is vermouth?",
          "A fortified wine flavored with botanicals",
          [
            "A whiskey-based herbal liqueur",
            "A lightly sweetened style of gin",
            "A bitter made from roots and bark",
          ],
          "Vermouth is wine, fortified with spirit and flavored with herbs and spices. That's why it belongs in the fridge once opened.",
        ),
        ask(
          "How are cocktail bitters like Angostura used?",
          "A few dashes, to season the drink",
          [
            "Poured by the half ounce, like a liqueur",
            "As a float on top of the drink",
            "Only in hot drinks",
          ],
          "Bitters are very concentrated. A dash or two adds depth the way salt and pepper season food.",
        ),
        situation(
          "An opened bottle of sweet vermouth has been on the back bar for two months. A Manhattan order comes in. What do you do?",
          "Use a fresh bottle from the fridge and pull the old one",
          [
            "Use it; vermouth is fortified, so it keeps",
            "Use it, but add an extra dash of bitters to cover it",
            "Use dry vermouth instead",
          ],
          "Opened vermouth oxidizes within weeks and tastes flat and sour. Fortified doesn't mean it keeps like a spirit.",
        ),
      ],
    },
    {
      id: "spirits-review",
      title: "Spirits review",
      summary: "Check you can tell what's in the bottle.",
      blocks: [
        text("One question on each part of the course, the way guests ask them."),
        situation(
          "A guest asks for a tequila that's been aged the longest you have. The shelf has blanco, reposado and añejo. Which do you pour?",
          "Añejo",
          ["Reposado", "Blanco", "They're all aged about the same"],
          "Añejo is aged one to three years. Reposado is two to twelve months, and blanco is unaged or rested briefly.",
        ),
        situation(
          'A guest asks what "straight" on a bourbon label means. What do you tell them?',
          "It's been aged at least two years",
          ["It's bottled at 100 proof", "It's from a single barrel", "It has no water added"],
          "Straight bourbon has been aged at least two years. Plain bourbon has no minimum age.",
        ),
        ask(
          "What's the base of a Caipirinha, and what's it made from?",
          "Cachaça, from fresh sugarcane juice",
          [
            "Rum, from sugarcane molasses",
            "Pisco, from fermented grapes",
            "Mezcal, from roasted agave",
          ],
          "Cachaça is Brazil's sugarcane-juice spirit.",
        ),
        situation(
          "A guest asks why vodka has so little flavor compared with gin. What do you tell them?",
          "Vodka is distilled near neutral; gin gets botanicals",
          [
            "Vodka is watered down more before bottling",
            "Vodka is always made from potatoes",
            "Gin is aged in barrels and vodka isn't",
          ],
          "Vodka is distilled close to neutral, so little of the base remains. Gin starts neutral and is then flavored, with juniper leading.",
        ),
      ],
    },
  ],
};
