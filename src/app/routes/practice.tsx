import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { PracticeHome } from "~/features/practice/components/practice-home";

import type { Route } from "./+types/practice";

export const meta: Route.MetaFunction = () => [
  { title: `Practice · ${appConfig.academy.name}` },
  {
    name: "description",
    content: "Daily spec review, Speed Round tickets, a free-pour trainer and bar math.",
  },
];

export default function PracticeRoute() {
  return (
    <>
      <PageHeader title="Practice" />
      <PracticeHome />
    </>
  );
}
