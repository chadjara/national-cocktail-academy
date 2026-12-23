import { appConfig } from "~/config/app.config";
import { PageHeader } from "~/design-system";
import { CourseList } from "~/features/learn/components/course-list";

import type { Route } from "./+types/learn";

export const meta: Route.MetaFunction = () => [
  { title: `Learn · ${appConfig.academy.name}` },
  {
    name: "description",
    content:
      "Courses on bar tools, glassware, technique, garnishes, service and every family of classic cocktails.",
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
