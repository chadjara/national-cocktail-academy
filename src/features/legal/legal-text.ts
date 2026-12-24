/** The shape the privacy policy and the Terms of Use share, so one component shows both. */

/** An `href` that starts with "/" opens another screen; anything else leaves the app. */
export type LegalLink = { label: string; href: string };

export type LegalBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "link"; before: string; link: LegalLink; after: string };

export type LegalSection = { id: string; heading: string; blocks: readonly LegalBlock[] };

/** Everything a section says, for the tests that check the wording. */
export function legalWords(sections: readonly LegalSection[]): string {
  return sections
    .flatMap((section) => [
      section.heading,
      ...section.blocks.flatMap((block) => {
        switch (block.kind) {
          case "paragraph":
            return [block.text];
          case "list":
            return block.items;
          case "link":
            return [`${block.before}${block.link.label}${block.after}`];
        }
      }),
    ])
    .join("\n");
}
