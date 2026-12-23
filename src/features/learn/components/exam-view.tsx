import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { appConfig } from "~/config/app.config";
import type { Course } from "~/content/curriculum";
import {
  AnswerMark,
  Button,
  CountUp,
  Dialog,
  Disclosure,
  ICON_STROKE,
  IconButton,
  Medal,
  PickOne,
  ResultHeader,
  Row,
  RowList,
  StepFooter,
  StepHeading,
  StepScreen,
} from "~/design-system";
import { useUnits } from "~/features/library/hooks/use-units";
import { selectFeedback, successFeedback, tapFeedback } from "~/lib/native";

import { useExamStatuses, useSaveExam } from "../hooks/use-exams";
import { useProgress } from "../hooks/use-progress";
import {
  buildExam,
  EXAM_SIZE,
  examPool,
  examUnlock,
  gradeExam,
  type ExamQuestion,
  type ExamResult,
} from "../services/exam";

type Exam = { seed: string; startedAt: string; questions: ExamQuestion[] };

const passMark = `${String(appConfig.assessment.passMarkPercent)}%`;

function lessonTitle(course: Course, lessonId: string): string {
  return course.lessons.find((lesson) => lesson.id === lessonId)?.title ?? lessonId;
}

function Results({
  course,
  result,
  onRetake,
}: {
  course: Course;
  result: ExamResult;
  onRetake: () => void;
}) {
  const weak = result.topics.filter((topic) => topic.right < topic.total);
  return (
    <div className="flex flex-col gap-4">
      <ResultHeader
        mark={
          result.passed && (
            <Medal>
              <AnswerMark kind="right" size={44} className="text-canvas" />
            </Medal>
          )
        }
        score={<CountUp value={result.percent} suffix="%" />}
        title={result.passed ? "You passed" : "Not passed yet"}
      >
        {result.passed
          ? `${course.title} is finished. ${String(result.score)} of ${String(result.total)} right.`
          : `${String(result.score)} of ${String(result.total)} right. You need ${passMark}. Go over these lessons, then take a new set of questions.`}
      </ResultHeader>

      {weak.length > 0 && (
        <section aria-labelledby="topics-heading">
          <h2 id="topics-heading" className="text-lg font-semibold text-ink">
            Worth another look
          </h2>
          <RowList labelledBy="topics-heading">
            {weak.map((topic) => (
              <Row
                key={topic.lessonId}
                to={`/learn/${course.id}/${topic.lessonId}`}
                title={lessonTitle(course, topic.lessonId)}
                value={`${String(topic.right)} of ${String(topic.total)}`}
              />
            ))}
          </RowList>
        </section>
      )}

      {result.missed.length > 0 && (
        <div className="border-t border-line">
          <Disclosure title={`What you missed (${String(result.missed.length)})`}>
            <ol className="flex flex-col gap-3">
              {result.missed.map(({ question, chosen }) => (
                <li key={question.id} className="flex flex-col gap-0.5">
                  <p className="text-lg font-medium text-ink">{question.prompt}</p>
                  {chosen !== undefined && (
                    <p>
                      You said <span className="line-through">{question.options[chosen]}</span>
                    </p>
                  )}
                  <p className="font-medium text-success">{question.options[question.answer]}</p>
                  <p>{question.explanation}</p>
                </li>
              ))}
            </ol>
          </Disclosure>
        </div>
      )}

      <StepFooter>
        <div className="flex flex-col gap-1">
          {result.passed ? (
            <>
              <Button size="xl" fullWidth asChild>
                <Link to="/learn" data-nav="back" viewTransition>
                  Back to Learn
                </Link>
              </Button>
              <Button size="lg" variant="ghost" fullWidth onClick={onRetake}>
                Take it again for practice
              </Button>
            </>
          ) : (
            <Button size="xl" fullWidth onClick={onRetake}>
              Take a new exam
            </Button>
          )}
        </div>
      </StepFooter>
    </div>
  );
}

/**
 * A course exam: opens once every lesson is finished, answered one question at
 * a time without feedback, then graded with the lessons worth another look.
 * Every attempt deals new questions, and a retake is available right away.
 */
export function ExamView({ course }: { course: Course }) {
  const { units } = useUnits();
  const progress = useProgress();
  const statuses = useExamStatuses();
  const saveExam = useSaveExam();
  const navigate = useNavigate();
  const [exam, setExam] = useState<Exam | null>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">();
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [leaving, setLeaving] = useState(false);

  const home = `/learn/${course.id}`;
  const close = { to: home, label: `Back to ${course.title}` };

  function start() {
    tapFeedback();
    const seed = String(Date.now());
    setExam({
      seed,
      startedAt: new Date().toISOString(),
      questions: buildExam(course, units, seed),
    });
    setIndex(0);
    setDirection("forward");
    setAnswers([]);
    setResult(null);
  }

  function go(by: 1 | -1) {
    selectFeedback();
    setDirection(by === 1 ? "forward" : "back");
    setIndex(index + by);
  }

  function submit() {
    if (!exam) return;
    const graded = gradeExam(exam.questions, answers, course);
    if (graded.passed) successFeedback();
    else tapFeedback();
    setDirection("forward");
    setResult(graded);
    void saveExam({
      courseId: course.id,
      seed: exam.seed,
      questionIds: exam.questions.map((q) => q.id),
      score: graded.score,
      total: graded.total,
      passed: graded.passed,
      topics: graded.topics,
      startedAt: exam.startedAt,
      submittedAt: new Date().toISOString(),
    });
  }

  if (result) {
    return (
      <StepScreen close={close} stepKey={`result-${exam?.seed ?? ""}`} direction={direction}>
        <Results course={course} result={result} onRetake={start} />
      </StepScreen>
    );
  }

  const question = exam?.questions[index];
  if (exam && question) {
    const total = exam.questions.length;
    const last = index === total - 1;
    return (
      <StepScreen
        close={{ label: "Leave the exam", onClose: () => setLeaving(true) }}
        progress={{ label: "Exam progress", value: index + 1, max: total }}
        meta={
          <>
            <span className="sr-only">Question </span>
            {index + 1}
            <span aria-hidden>/</span>
            <span className="sr-only"> of </span>
            {total}
          </>
        }
        stepKey={question.id}
        direction={direction}
      >
        <div className="flex flex-col gap-3">
          <StepHeading id="exam-question" size="sm">
            {question.prompt}
          </StepHeading>
          <PickOne
            labelledBy="exam-question"
            options={question.options}
            value={answers[index]}
            onChange={(value) => {
              selectFeedback();
              const next = [...answers];
              next[index] = value;
              setAnswers(next);
            }}
          />
        </div>
        <StepFooter>
          <div className="flex gap-1">
            {index > 0 && (
              <IconButton
                label="Previous question"
                onClick={() => go(-1)}
                icon={<ArrowLeft aria-hidden size={22} strokeWidth={ICON_STROKE} />}
                className="size-7 rounded-lg"
              />
            )}
            <Button
              size="xl"
              className="flex-1"
              disabled={answers[index] === undefined}
              onClick={last ? submit : () => go(1)}
            >
              {last ? "Finish the exam" : "Next"}
            </Button>
          </div>
        </StepFooter>
        <Dialog
          open={leaving}
          onOpenChange={setLeaving}
          title="Leave the exam?"
          description="Your answers so far won't be saved. You can start a new exam any time."
          actions={
            <>
              <Button variant="secondary" onClick={() => setLeaving(false)}>
                Keep going
              </Button>
              <Button variant="danger" onClick={() => void navigate(home)}>
                Leave
              </Button>
            </>
          }
        >
          {null}
        </Dialog>
      </StepScreen>
    );
  }

  if (progress.status !== "ready" || statuses.status === "loading") {
    return (
      <StepScreen close={close} stepKey="intro">
        {null}
      </StepScreen>
    );
  }

  const status = statuses.status === "ready" ? statuses.data.get(course.id) : undefined;
  const { unlocked, remaining } = examUnlock(course, progress.data, status?.passed);
  const best = status?.best && Math.round((status.best.score / status.best.total) * 100);
  const count = Math.min(EXAM_SIZE, examPool(course, units, "count").length);
  const [nextLesson] = remaining;

  return (
    <StepScreen close={close} stepKey="intro">
      <div className="flex flex-1 flex-col justify-center gap-1.5">
        <StepHeading size="xl">{course.title} exam</StepHeading>
        {unlocked ? (
          <>
            <p className="text-heading-md leading-[1.5] text-ink-muted">
              {count} questions. You need {passMark}. Answers and explanations come at the end.
            </p>
            {status?.credited && (
              <p className="text-lg text-ink">
                Already passed, thanks to the exams you&apos;d taken before.
              </p>
            )}
            {best !== undefined && (
              <p className="text-lg text-ink">
                {status?.passed && !status.credited ? "Already passed. " : ""}Your best is {best}%.
              </p>
            )}
          </>
        ) : (
          <p className="text-heading-md leading-[1.5] text-ink-muted">
            Opens after {remaining.length} more {remaining.length === 1 ? "lesson" : "lessons"}.
          </p>
        )}
      </div>
      <StepFooter>
        {unlocked ? (
          <Button size="xl" fullWidth onClick={start}>
            Start the exam
          </Button>
        ) : (
          nextLesson && (
            <Button size="xl" fullWidth asChild>
              <Link to={`/learn/${course.id}/${nextLesson.id}`} viewTransition>
                Next lesson: {nextLesson.title}
              </Link>
            </Button>
          )
        )}
      </StepFooter>
    </StepScreen>
  );
}
