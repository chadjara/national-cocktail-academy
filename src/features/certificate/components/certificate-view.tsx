import { Download } from "lucide-react";
import { useState } from "react";

import { appConfig } from "~/config/app.config";
import { listProgramCourses } from "~/content/curriculum";
import {
  AnswerMark,
  Button,
  Confetti,
  Disclosure,
  Field,
  Heading,
  ICON_STROKE,
  Input,
  Logo,
  ProgressLine,
  Row,
  RowList,
  Text,
  cn,
  useToast,
} from "~/design-system";
import { useExamStatuses } from "~/features/learn/hooks/use-exams";
import { useCapstoneStatus } from "~/features/practice/hooks/use-capstone";
import type { CertificateRecord } from "~/lib/db/records";
import { saveFile } from "~/lib/files";
import { successFeedback, tapFeedback } from "~/lib/native";

import { useCertificate } from "../hooks/use-certificate";
import {
  CERTIFICATE_DISCLAIMER,
  certificateStatement,
  certificateDateFormat,
  issueCertificate,
} from "../services/certificate";
import { certificateEligibility, type Eligibility } from "../services/eligibility";

/** The certificate as it prints, laid out to mirror the PDF. It rises, then the seal lands. */
function CertificatePreview({
  certificate,
  arriving,
}: {
  certificate: CertificateRecord;
  /** Just issued, on this screen. */
  arriving: boolean;
}) {
  return (
    <figure
      aria-label="Certificate preview"
      className={cn(
        "flex flex-col items-center gap-1.5 rounded-base border-2 border-accent bg-raised p-1 text-center",
        arriving && "animate-present",
      )}
    >
      <div className="flex w-full flex-col items-center gap-1.5 rounded-base border border-brass px-2 py-4">
        <p className="text-caption font-semibold tracking-(--text-caption--letter-spacing) text-accent-text uppercase">
          {appConfig.academy.name}
        </p>
        <p className="font-display-optical text-display-sm text-ink">Certificate of Completion</p>
        <p className="text-sm text-ink-muted italic">This certifies that</p>
        <p className="border-b border-brass px-2 pb-0.5 font-display-optical text-display-sm text-ink">
          {certificate.displayName}
        </p>
        <p className="max-w-60 text-base text-ink">{certificateStatement(certificate)}</p>
        <span
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-full border border-brass outline-1 outline-offset-2 outline-brass",
            arriving && "animate-stamp",
          )}
        >
          <Logo className="size-7" />
        </span>
        <p className="pt-1 text-sm text-ink">
          Issued {certificateDateFormat.format(new Date(certificate.issuedAt))}
        </p>
        <p className="text-caption text-ink-muted tabular">
          Certificate ID {certificate.certificateId} · App version {certificate.appVersion}
        </p>
        <figcaption className="max-w-70 pt-1 text-caption text-ink-subtle">
          {CERTIFICATE_DISCLAIMER}
        </figcaption>
      </div>
    </figure>
  );
}

function Requirements({ eligibility }: { eligibility: Eligibility }) {
  const outstanding = eligibility.requirements.filter((requirement) => !requirement.done);
  const done = eligibility.requirements.filter((requirement) => requirement.done);
  return (
    <section aria-labelledby="requirements-heading" className="flex flex-col gap-2">
      <div className="flex flex-col gap-1.5">
        <Heading as="h2" size="lg" id="requirements-heading">
          {`${String(eligibility.done)} of ${String(eligibility.total)} done`}
        </Heading>
        <ProgressLine
          label={`${String(eligibility.done)} of ${String(eligibility.total)} complete`}
          value={eligibility.done}
          max={eligibility.total}
        />
      </div>
      {outstanding.length > 0 && (
        <RowList label="Still to pass">
          {outstanding.map((requirement) => (
            <Row key={requirement.id} to={requirement.to} title={requirement.label} />
          ))}
        </RowList>
      )}
      {done.length > 0 && (
        <div className="border-t border-line">
          <Disclosure title="Passed">
            <ul className="flex flex-col gap-1.5">
              {done.map((requirement) => (
                <li key={requirement.id} className="flex items-center gap-1.5 text-ink">
                  <AnswerMark kind="right" size={20} />
                  {requirement.label}
                </li>
              ))}
            </ul>
          </Disclosure>
        </div>
      )}
    </section>
  );
}

function NameForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial: string;
  submitLabel: string;
  onSubmit: (name: string) => void;
}) {
  const [name, setName] = useState(initial);
  const [error, setError] = useState<string | undefined>(undefined);
  return (
    <form
      noValidate
      className="flex flex-col gap-1.5"
      onSubmit={(event) => {
        event.preventDefault();
        const trimmed = name.trim();
        if (trimmed === "") {
          setError("Enter the name to print on your certificate.");
          return;
        }
        if (trimmed.length > 80) {
          setError("Keep the name to 80 characters or fewer.");
          return;
        }
        setError(undefined);
        onSubmit(trimmed);
      }}
    >
      <Field
        label="Name on your certificate"
        hint="As you'd like it printed. It's stored only on this device."
        error={error}
      >
        <Input
          value={name}
          autoComplete="name"
          maxLength={80}
          onChange={(event) => setName(event.target.value)}
        />
      </Field>
      <Button type="submit" size="xl">
        {submitLabel}
      </Button>
    </form>
  );
}

/**
 * The Certificate of Completion: the requirements while they're outstanding,
 * then a name, a preview, and a PDF made on the device.
 */
export function CertificateView() {
  const exams = useExamStatuses();
  const capstone = useCapstoneStatus();
  const { certificate, save } = useCertificate();
  const { show } = useToast();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  if (
    exams.status === "loading" ||
    capstone.status === "loading" ||
    certificate.status === "loading"
  ) {
    return null;
  }
  if (exams.status === "error" || capstone.status === "error" || certificate.status === "error") {
    return (
      <Text tone="muted">
        Your progress couldn't be loaded. Close and reopen the app to try again.
      </Text>
    );
  }

  const eligibility = certificateEligibility(listProgramCourses(), exams.data, capstone.data);
  const issued = certificate.data;

  async function issue(name: string) {
    const first = issued === undefined;
    if (first) successFeedback();
    else tapFeedback();
    setCelebrating(first);
    await save(issueCertificate(name, issued));
    setEditing(false);
  }

  async function savePdf(record: CertificateRecord) {
    setSaving(true);
    const { certificatePdf } = await import("../services/certificate-pdf");
    const bytes = await certificatePdf(record);
    const saved = await saveFile(
      `NCA-Certificate-${record.certificateId}.pdf`,
      bytes,
      "application/pdf",
    );
    setSaving(false);
    if (!saved)
      show({ title: "The certificate wasn't saved", description: "Try again.", tone: "danger" });
  }

  return (
    <div className="flex flex-col gap-4">
      {issued ? (
        <section aria-label="Your certificate" className="flex flex-col gap-2.5">
          {celebrating && <Confetti />}
          <CertificatePreview certificate={issued} arriving={celebrating} />
          <Button
            size="xl"
            disabled={saving}
            onClick={() => void savePdf(issued)}
            leadingIcon={<Download aria-hidden size={20} strokeWidth={ICON_STROKE} />}
          >
            {saving ? "Preparing…" : "Save or share PDF"}
          </Button>
          {editing ? (
            <div className="flex flex-col gap-1.5 pt-2">
              <p className="text-base text-ink-muted">
                The certificate keeps its ID and is reissued with today's date.
              </p>
              <NameForm
                initial={issued.displayName}
                submitLabel="Reissue certificate"
                onSubmit={(n) => void issue(n)}
              />
            </div>
          ) : (
            <Button variant="ghost" size="lg" onClick={() => setEditing(true)}>
              Correct the name
            </Button>
          )}
        </section>
      ) : eligibility.eligible ? (
        <section aria-labelledby="issue-heading" className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-0.5">
            <Heading as="h2" size="lg" id="issue-heading">
              You've earned it
            </Heading>
            <p className="text-lg text-ink-muted">
              Every exam and the Service Sim, passed. Add your name to issue it.
            </p>
          </div>
          <NameForm initial="" submitLabel="Issue certificate" onSubmit={(n) => void issue(n)} />
        </section>
      ) : (
        <p className="text-lg text-ink-muted">
          Pass every exam in Essentials and Core Cocktails, then the Service Sim. Your certificate
          is made on this device, with your name and the date.
        </p>
      )}

      {!issued && <Requirements eligibility={eligibility} />}
    </div>
  );
}
