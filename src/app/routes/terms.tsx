import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { LegalDocument } from "~/features/legal/components/legal-document";
import { termsLastUpdated, termsSections, termsSummary } from "~/features/legal/terms-of-use";

import type { Route } from "./+types/terms";

export const meta: Route.MetaFunction = () => [
  { title: `Terms of Use · ${appConfig.academy.name}` },
  {
    name: "description",
    content: `Terms of Use for the ${appConfig.academy.name} app: who can use it, what the training is and isn't, and the limits of our responsibility.`,
  },
];

export default function TermsRoute() {
  return (
    <article className="flex max-w-80 flex-col gap-4">
      <PageHeader
        title="Terms of Use"
        back={{ to: "/settings", label: "Back to Settings" }}
        lede={
          <span className="block text-sm text-ink-subtle">Last updated {termsLastUpdated}</span>
        }
      />
      <LegalDocument summary={termsSummary} sections={termsSections} />
    </article>
  );
}
