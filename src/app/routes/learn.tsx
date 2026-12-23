import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { CourseList } from "~/features/learn/components/course-list";

import type { Route } from "./+types/learn";

export const meta: Route.MetaFunction = () => [
  { title: `Learn · ${appConfig.academy.name}` },
  {
    name: "description",
    content: "The essentials, forty core cocktails, and optional courses to go deeper.",
  },
];

export default function LearnRoute() {
  return (
    <>
      <PageHeader title="Learn" />
      <CourseList />
    </>
  );
}
