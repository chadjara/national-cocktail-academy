import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { LegalDocument, OutboundLink } from "~/features/legal/components/legal-document";
import {
  policyLastUpdated,
  policySections,
  policySummary,
  storedOnDevice,
} from "~/features/legal/privacy-policy";

import type { Route } from "./+types/privacy";

export const meta: Route.MetaFunction = () => [
  { title: `Privacy Policy · ${appConfig.academy.name}` },
  {
    name: "description",
    content: `Privacy Policy for the ${appConfig.academy.name} app: what it stores on your device, what others may process, and the limits of our responsibility.`,
  },
];

function StoredOnDeviceTable() {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <caption className="sr-only">Information NCA keeps on your device</caption>
      <thead>
        <tr className="border-b border-line-strong">
          <th scope="col" className="py-1 pr-2 font-semibold text-ink">
            What
          </th>
          <th scope="col" className="py-1 font-semibold text-ink">
            Why
          </th>
        </tr>
      </thead>
      <tbody>
        {storedOnDevice.map((entry) => (
          <tr key={entry.item} className="border-b border-line align-top last:border-b-0">
            <td className="py-1 pr-2 text-ink">{entry.item}</td>
            <td className="py-1 text-ink-muted">{entry.why}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function PrivacyRoute() {
  const officialCopy = appConfig.academy.privacyPolicyUrl;
  return (
    <article className="flex max-w-80 flex-col gap-4">
      <PageHeader
        title="Privacy Policy"
        back={{ to: "/settings", label: "Back to Settings" }}
        lede={
          <>
            <span className="block text-sm text-ink-subtle">Last updated {policyLastUpdated}</span>
            <span className="mt-1 block text-sm text-ink-subtle">
              The official copy of this policy is published at{" "}
              <OutboundLink href={officialCopy} label={officialCopy.replace(/^https:\/\//, "")} />.
            </span>
          </>
        }
      />

      <LegalDocument
        summary={policySummary}
        sections={policySections}
        after={{ "your-device": <StoredOnDeviceTable /> }}
      />
    </article>
  );
}
