import type { RouteHandle } from "~/app/chrome";
import { appConfig } from "~/config/app.config";
import { ProgramProgress } from "~/features/learn/components/program-progress";
import { TodayStage } from "~/features/learn/components/today-stage";
import { TodayReview } from "~/features/practice/components/today-review";

import type { Route } from "./+types/today";

export const handle: RouteHandle = { chrome: "bleed" };

export const meta: Route.MetaFunction = () => [
  { title: appConfig.academy.name },
  { name: "description", content: appConfig.academy.tagline },
];

export default function TodayRoute() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">Today</h1>
      <TodayStage />
      <div className="flex flex-col gap-4 px-0.5 sm:grid sm:grid-cols-2 sm:items-start sm:gap-6 sm:px-1">
        <TodayReview />
        <ProgramProgress />
      </div>
    </div>
  );
}
