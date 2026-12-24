import { ExternalLink, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { Card, Heading, ICON_STROKE, Text, TextLink } from "~/design-system";

import type { LegalBlock, LegalLink, LegalSection } from "../legal-text";

export function OutboundLink({ href, label }: LegalLink) {
  return (
    <TextLink href={href} target="_blank" rel="noopener noreferrer">
      {label}
      <ExternalLink
        aria-hidden
        size={14}
        strokeWidth={ICON_STROKE}
        className="ml-0.5 inline align-[-2px]"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </TextLink>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <Text tone="muted">{block.text}</Text>;
    case "list":
      return (
        <ul className="flex list-disc flex-col gap-0.5 pl-3 text-ink-muted">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "link":
      return (
        <Text tone="muted">
          {block.before}
          {block.link.href.startsWith("/") ? (
            <Link
              to={block.link.href}
              viewTransition
              className="font-medium text-accent-text underline decoration-1 underline-offset-[3px] hover:decoration-2"
            >
              {block.link.label}
            </Link>
          ) : (
            <OutboundLink {...block.link} />
          )}
          {block.after}
        </Text>
      );
  }
}

/** The short version, then every section. `after` adds something to the end of a section, by id. */
export function LegalDocument({
  summary,
  sections,
  after = {},
}: {
  summary: readonly string[];
  sections: readonly LegalSection[];
  after?: Readonly<Record<string, ReactNode>>;
}) {
  return (
    <>
      <Card as="section" className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1 text-success">
          <ShieldCheck aria-hidden size={20} strokeWidth={ICON_STROKE} />
          <span className="eyebrow">The short version</span>
        </div>
        <ul className="flex flex-col gap-1">
          {summary.map((line) => (
            <li key={line} className="text-base text-ink">
              {line}
            </li>
          ))}
        </ul>
      </Card>

      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="flex scroll-mt-10 flex-col gap-1.5"
        >
          <Heading as="h2" size="lg" id={`${section.id}-heading`}>
            {section.heading}
          </Heading>
          {section.blocks.map((block, index) => (
            <Block key={`${section.id}-${String(index)}`} block={block} />
          ))}
          {after[section.id]}
        </section>
      ))}
    </>
  );
}
