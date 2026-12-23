import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { CertificateView } from "~/features/certificate/components/certificate-view";

import type { Route } from "./+types/certificate";

export const meta: Route.MetaFunction = () => [
  { title: `Certificate · ${appConfig.academy.name}` },
  { name: "description", content: "Your Certificate of Completion and what it takes to earn it." },
];

export default function CertificateRoute() {
  return (
    <>
      <PageHeader title="Certificate" back={{ to: "/learn", label: "Back to Learn" }} />
      <CertificateView />
    </>
  );
}
