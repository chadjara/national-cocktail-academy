import { Settings } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";

import { appConfig } from "~/config/app.config";
import { listProgramCourses } from "~/content/curriculum";
import { scenePhotoSrc } from "~/content/photos";
import { Button, ICON_STROKE, Logo, Stage, type Tone } from "~/design-system";
import { rememberStartPicture, startPicture } from "~/features/app-shell/start-page";
import { useCertificate } from "~/features/certificate/hooks/use-certificate";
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
      <p className="flex items-center gap-1 font-display-optical text-heading-sm text-on-image lg:invisible">
        <Logo tone="on-image" className="size-3.5" />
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
    return <Stage opening tone="charcoal" top={<TopBar />} />;
  }

  const next = recommendNext(listProgramCourses(), progress.data, passedExamIds(exams));
  let picture: { image: string; tone: Tone };
  let message: ReactNode;

  if (next?.kind === "lesson") {
    const { done, total } = courseProgress(next.course, progress.data);
    picture = lessonArt(next.course, next.lesson);
    message = (
      <Message
        context={`${next.course.title}, lesson ${String(done + 1)} of ${String(total)}`}
        title={next.lesson.title}
        to={`/learn/${next.course.id}/${next.lesson.id}`}
        action={next.started ? "Continue lesson" : "Start lesson"}
      />
    );
  } else if (next?.kind === "exam") {
    picture = courseArt(next.course);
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

  return <Picture {...picture}>{message}</Picture>;
}

function Picture({ image, tone, children }: { image: string; tone: Tone; children: ReactNode }) {
  // The picture the app opened on, before this one takes its place for next time.
  const [opened] = useState(startPicture);
  useEffect(() => {
    rememberStartPicture(image);
  }, [image]);
  return (
    <Stage image={image} opening={image === opened} tone={tone} top={<TopBar />}>
      {children}
    </Stage>
  );
}
