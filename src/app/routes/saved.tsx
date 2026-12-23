import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { SavedDrinks } from "~/features/library/components/saved-drinks";

import type { Route } from "./+types/saved";

export const meta: Route.MetaFunction = () => [
  { title: `Saved drinks · ${appConfig.academy.name}` },
  { name: "description", content: "The drinks you've saved, ready when you need them." },
];

export default function SavedRoute() {
  return (
    <>
      <PageHeader title="Saved" back={{ to: "/library", label: "Back to the Library" }} />
      <SavedDrinks />
    </>
  );
}
