import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { MyBarView } from "~/features/my-bar/components/my-bar-view";

import type { Route } from "./+types/my-bar";

export const meta: Route.MetaFunction = () => [
  { title: `My Bar · ${appConfig.academy.name}` },
  {
    name: "description",
    content: "Mark the bottles on your back bar to see what you can make and what to buy next.",
  },
];

export default function MyBarRoute() {
  return (
    <>
      <PageHeader title="My Bar" back={{ to: "/library", label: "Back to the Library" }} />
      <MyBarView />
    </>
  );
}
