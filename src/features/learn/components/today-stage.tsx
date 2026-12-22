import { Settings } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { appConfig } from "~/config/app.config";
import { listCourses } from "~/content/curriculum";
import { scenePhotoSrc } from "~/content/photos";
import { Button, DrinkIllustration, ICON_STROKE, Stage } from "~/design-system";
import { useCertificate } from "~/features/certificate/hooks/use-certificate";
import { drinkArt } from "~/features/library/services/drink-art";
import { useCapstoneStatus } from "~/features/practice/hooks/use-capstone";

import { useExamStatuses } from "../hooks/use-exams";
import { useProgress } from "../hooks/use-progress";
import { courseArt } from "../services/course-art";
import { passedExamIds } from "../services/exam-status";
import { lessonArt } from "../services/lesson-art";
import { courseProgress, recommendNext } from "../services/progress";

function TopBar() {
  return (
    <>
      <p className="font-display-optical text-heading-sm text-on-image lg:invisible">
        {appConfig.academy.name}
      </p>
      <Link
        to="/settings"
        viewTransition
        aria-label="Settings and your data"
        className="-mr-1 inline-flex size-5.5 press items-center justify-center rounded-full text-on-image"
      >
        <Settings aria-hidden size={22} strokeWidth={ICON_STROKE} />
      </Link>
    </>
  );
}

function Message({
  context,
  title,
  to,
  action,
}: {
  context: string;
  title: string;
  to: string;
  action: string;
}) {
  return (
    <>
      <div className="flex flex-col gap-0.5">
        <p className="text-base text-on-image/85">{context}</p>
        <h2 className="font-display-optical text-display-lg font-normal tracking-[-0.025em] text-on-image">
          {title}
        </h2>
      </div>
      <Button variant="on-image" size="xl" asChild className="sm:self-start sm:px-6">
        <Link to={to} viewTransition>
          {action}
        </Link>
      </Button>
    </>
  );
}

/** Today's lead: the one thing to do next, over its own picture. */
export function TodayStage() {
  const progress = useProgress();
  const exams = useExamStatuses();
  const capstone = useCapstoneStatus();
  const { certificate } = useCertificate();

  if (
    progress.status !== "ready" ||
    exams.status !== "ready" ||
    capstone.status !== "ready" ||
    certificate.status !== "ready"
  ) {
    // Holds the space, in the dark of the picture that's coming.
    return <Stage tone="charcoal" top={<TopBar />} />;
  }

  const next = recommendNext(listCourses(), progress.data, passedExamIds(exams));
  let picture: { image?: string | undefined; tone: Parameters<typeof Stage>[0]["tone"] };
  let illustration: ReactNode;
  let message: ReactNode;

  if (next?.kind === "lesson") {
    const art = lessonArt(next.course, next.lesson);
    const { done, total } = courseProgress(next.course, progress.data);
    picture = art;
    if (art.cocktail && art.image === undefined) {
      illustration = <DrinkIllustration art={drinkArt(art.cocktail)} className="h-full" />;
    }
    message = (
      <Message
        context={`${next.course.title}, lesson ${String(done + 1)} of ${String(total)}`}
        title={next.lesson.title}
        to={`/learn/${next.course.id}/${next.lesson.id}`}
        action={next.started ? "Continue" : "Start"}
      />
    );
  } else if (next?.kind === "exam") {
    const art = courseArt(next.course);
    picture = { tone: art.tone, image: art.photo?.src };
    message = (
      <Message
        context="Every lesson finished"
        title={`${next.course.title} exam`}
        to={`/learn/${next.course.id}/exam`}
        action="Take the exam"
      />
    );
  } else {
    picture = { tone: "oxblood", image: scenePhotoSrc("today") };
    message = !capstone.data.passed ? (
      <Message
        context="Every exam passed"
        title="Work the Service Sim"
        to="/capstone"
        action="Start the shift"
      />
    ) : (
      <Message
        context="Program complete"
        title="Your certificate"
        to="/certificate"
        action={certificate.data === undefined ? "Add your name" : "View it"}
      />
    );
  }

  return (
    <Stage {...picture} illustration={illustration} top={<TopBar />}>
      {message}
    </Stage>
  );
}
