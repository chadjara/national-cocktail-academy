import "../lib/zod-setup";

import { z } from "zod";

/**
 * The academy's standard for each core technique. A lesson that teaches one
 * uses a `standard` block, so the wording exists once and can't drift.
 *
 * Each is checked against at least three independent professional sources
 * (standards.test.ts holds the list to that). Where those sources, or bars,
 * genuinely differ, `varies` says so, and no question is asked about it.
 */
export const standardIdSchema = z.enum([
  "build-order",
  "ice",
  "shake",
  "stir",
  "build",
  "muddle",
  "strain",
  "garnish",
]);
export type StandardId = z.infer<typeof standardIdSchema>;

export const standardSchema = z.object({
  id: standardIdSchema,
  title: z.string().min(3),
  steps: z.array(z.string().min(5)).min(3).max(5),
  /** Where good bars differ. */
  varies: z.string().min(20),
  sources: z.array(z.object({ name: z.string().min(3), url: z.url() })).min(3),
});
export type Standard = z.infer<typeof standardSchema>;

const source = (name: string, url: string) => ({ name, url });

export const standards: Record<StandardId, Standard> = {
  "build-order": {
    id: "build-order",
    title: "Build order",
    steps: [
      "Ice in the glass or shaker tin.",
      "The base spirit.",
      "Liqueurs and modifiers, like vermouth or triple sec.",
      "Juices, syrups and dashes of bitters.",
      "Shake or stir and strain, or top with the mixer for a built drink.",
    ],
    varies:
      "Bars differ, most of all on shaken and stirred drinks. Many pour the cheapest ingredient first, so a mistake costs less, and some add the ice last. Learn your bar's order and keep to it.",
    sources: [
      source(
        "European Bartender School, Building Cocktails",
        "https://www.barschool.net/blog/bar-skills-building",
      ),
      source(
        "Difford's Guide, Highball",
        "https://www.diffordsguide.com/cocktails/recipe/2179/highball-generic-name",
      ),
      source(
        "PUNCH, The Art of the Free Pour",
        "https://punchdrink.com/articles/the-art-of-free-pouring-bartending/",
      ),
      source(
        "Barkeepers BuzzBlog, Drink Build Order",
        "https://barkeepersbuzz.com/drink-build-order-why-it-matters",
      ),
    ],
  },
  ice: {
    id: "ice",
    title: "Ice",
    steps: [
      "Use fresh ice that isn't wet. Half-melted ice waters a drink down.",
      "Fill the glass to the top. A full glass stays cold, so its ice melts slowly.",
      "Strain a shaken drink over fresh ice, not the ice from the shaker, unless the recipe says to pour it all in.",
      "Scoop with an ice scoop, never a glass, and keep the scoop out of the ice.",
    ],
    varies:
      "Many bars serve spirit-forward drinks over one large cube instead of cubes. It melts more slowly.",
    sources: [
      source(
        "Difford's Guide, Ice in Cocktails",
        "https://www.diffordsguide.com/g/1150/how-to-make-cocktails/ice",
      ),
      source(
        "VinePair, The Right Type of Ice for Every Cocktail",
        "https://vinepair.com/articles/best-ice-for-cocktails-guide/",
      ),
      source("Social Hour, Ice: Chilling & Dilution", "https://www.tommacy.com/ice"),
      source(
        "PUNCH, What Type of Ice Is Right for Your Cocktail?",
        "https://punchdrink.com/articles/best-ice-cubes-for-cocktails-how-to-make-clear-ice-and-crushed/",
      ),
    ],
  },
  shake: {
    id: "shake",
    title: "A good shake",
    steps: [
      "Fill the tin with plenty of ice, about two-thirds full or more.",
      "Seal it and shake hard, so the ice travels the full length of the tin.",
      "Shake for about 10 to 15 seconds, until the outside of the tin is frosty and painfully cold.",
      "Open and strain right away; don't let it sit on the ice.",
    ],
    varies:
      "Some bartenders stop a little sooner for light citrus drinks and go longer for cream and egg. Go by the tin as well as the clock.",
    sources: [
      source(
        "Difford's Guide, Shaking Cocktails",
        "https://www.diffordsguide.com/g/1150/how-to-make-cocktails/shaking-tips-and-myths",
      ),
      source(
        "VinePair, The Proper Way to Shake Every Type of Cocktail",
        "https://vinepair.com/articles/cocktail-shaking-guide/",
      ),
      source(
        "Wine Enthusiast, The Right Way to Shake a Cocktail",
        "https://www.wineenthusiast.com/culture/spirits/shake-cocktail-best-technique/",
      ),
      source(
        "PUNCH, Examining the Science and Style of the Shake",
        "https://punchdrink.com/articles/science-cocktail-shake-how-to-natasha-david-nitecap-maison-premiere/",
      ),
    ],
  },
  stir: {
    id: "stir",
    title: "Stirring a drink",
    steps: [
      "Fill a mixing glass about two-thirds with fresh ice, then add the ingredients.",
      "Stir smoothly for 20 to 30 seconds. Listen: a good stir is nearly silent.",
      "Taste with a straw: it should be cold and smooth, not hot with alcohol, and not watery.",
      "Strain into a chilled glass, or over fresh ice if it's served on the rocks.",
    ],
    varies:
      "Large, very cold ice melts slowly, so some bartenders stir for up to 45 seconds. Some also pour the ingredients before the ice. The taste tells you when it's done.",
    sources: [
      source(
        "Difford's Guide, How to Stir a Cocktail",
        "https://www.diffordsguide.com/g/1150/how-to-make-cocktails/how-to-stir-a-cocktail",
      ),
      source("Social Hour, Stirring", "https://www.tommacy.com/stirring"),
      source("A Bar Above, How to Stir a Cocktail", "https://abarabove.com/stirring-technique/"),
      source(
        "Wine Enthusiast, How to Stir a Cocktail",
        "https://www.wineenthusiast.com/culture/spirits/cocktail-stir-how-to-bartender/",
      ),
    ],
  },
  build: {
    id: "build",
    title: "Building a highball",
    steps: [
      "Fill the glass to the top with fresh ice.",
      "Pour the spirit.",
      "Top with the cold mixer, poured gently down the inside of the glass or a barspoon to keep the bubbles.",
      "Give one gentle lift with a barspoon from the bottom. Don't stir hard; it knocks the fizz out.",
      "Garnish and serve.",
    ],
    varies:
      "Some bartenders stir the spirit over the ice first to chill it, and some pour part of the mixer before the spirit. Either way, go easy once the bubbles are in.",
    sources: [
      source(
        "Difford's Guide, Highball Cocktails",
        "https://www.diffordsguide.com/g/1086/highballs/how-to-make",
      ),
      source(
        "PUNCH, 4 Easy Steps to Improve the Gin and Tonic",
        "https://punchdrink.com/articles/easy-highball-techniques/",
      ),
      source(
        "Imbibe, Bringing the Japanese Whisky Highball Home",
        "https://imbibemagazine.com/japanese-whisky-highball/",
      ),
      source(
        "House of Suntory, Hakushu Forest Highball",
        "https://house.suntory.com/cocktails/hakushu-forest-highball",
      ),
    ],
  },
  muddle: {
    id: "muddle",
    title: "Muddling",
    steps: [
      "Put the herbs or fruit in the bottom of the glass or tin with the sugar or syrup.",
      "Press herbs gently a few times, with a slight twist. Bruise the leaves, don't shred them.",
      "Press citrus wedges harder, enough to release the juice and the oil in the peel, without grinding the white pith.",
      "Stop when you can smell the herbs or see the juice.",
    ],
    varies:
      "How many presses it takes is up to you and the herb. When in doubt, press less: torn herbs and ground pith turn a drink bitter.",
    sources: [
      source(
        "European Bartender School, Muddling Cocktails",
        "https://www.barschool.net/blog/bar-skills-muddling",
      ),
      source(
        "Bols, Muddling Explained",
        "https://bols.com/blogs/news/muddling-the-bartending-technique-behind-every-great-cocktail",
      ),
      source(
        "Food Republic, How to Muddle Mint and Other Herbs",
        "https://www.foodrepublic.com/1462777/how-to-muddle-mint-herbs-cocktails/",
      ),
    ],
  },
  strain: {
    id: "strain",
    title: "Straining",
    steps: [
      "Shaken drinks: a Hawthorne strainer over the tin, with its front edge pushed forward.",
      "Stirred drinks: a julep strainer in the mixing glass.",
      "Double strain a shaken drink that's served up or has muddled herbs or fruit: hold a fine strainer under the first one.",
      "Pour as soon as the drink is ready, into a chilled glass or over fresh ice.",
    ],
    varies:
      "Many bars use a Hawthorne for stirred drinks too, and not every bar double strains every drink it serves up. Follow your house.",
    sources: [
      source(
        "A Bar Above, Cocktail Strainers",
        "https://abarabove.com/cocktail-strainers-a-quick-guide/",
      ),
      source("Social Hour, Strainers", "https://www.tommacy.com/strainers"),
      source(
        "BackBar, Types of Cocktail Strainers",
        "https://www.getbackbar.com/different-types-cocktail-strainers",
      ),
    ],
  },
  garnish: {
    id: "garnish",
    title: "Garnishing with a twist",
    steps: [
      "Cut a strip of peel that's mostly zest, with as little white pith as possible.",
      "Hold it skin side down a few inches above the drink and pinch it, so the oils spray over the surface.",
      "Drop it in, or discard it if the recipe says so.",
      "Pick up garnishes with tongs or a pick, not bare fingers. To pinch a twist, wear a glove unless your health department allows clean hands.",
    ],
    varies:
      "Some bars run the peel around the rim, and some trim it to a neat shape first. Follow your house style.",
    sources: [
      source(
        "VinePair, How to Nail the Perfect Citrus Twist",
        "https://vinepair.com/articles/how-to-peel-perfect-citrus-for-twists-explainer/",
      ),
      source("Social Hour, Citrus Twists", "https://www.tommacy.com/citrustwists"),
      source(
        "Moody Mixologist, Citrus Peel Garnishes",
        "https://www.moodymixologist.com/blog/guide-to-citrus-peel-cocktail-garnishes",
      ),
      source(
        "FDA Food Code (no bare-hand contact)",
        "https://www.fda.gov/food/retail-food-protection/fda-food-code",
      ),
    ],
  },
};

export function getStandard(id: StandardId): Standard {
  return standards[id];
}
