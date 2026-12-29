import { cx } from "@/utils/cx";

/* Sample data. The three "Roll 12" rows are the same student, and the record repeats their values. */
const STUDENT = "Roll 12";

const registers = [
  {
    title: "Attendance register",
    rows: [["Roll 11", "P P P A P"], [STUDENT, "P P A P P"], ["Roll 13", "P P P P P"]],
  },
  {
    title: "Marks register",
    rows: [["Roll 11", "64"], [STUDENT, "78"], ["Roll 13", "71"]],
  },
  {
    title: "Results file",
    rows: [["Roll 11", "A-"], [STUDENT, "A"], ["Roll 13", "A"]],
  },
];

const record = [
  { label: "Attendance", value: "4 of 5 days" },
  { label: "Marks", value: "78 of 100" },
  { label: "Result", value: "Grade A" },
];

/** On phones a register shows only the student's own row. */
function Register({ title, rows }) {
  return (
    <div className="overflow-hidden rounded-xl border border-(--afridly-line) bg-background-primary-default md:h-[134px]">
      <p className="flex h-9 items-center px-3 text-body-medium">{title}</p>
      {rows.map(([roll, value]) => {
        const isStudent = roll === STUDENT;
        return (
          <p
            key={roll}
            className={cx(
              "h-8 items-center justify-between border-t border-(--afridly-line) px-3 text-body-medium tabular-nums",
              isStudent ? "flex bg-(--afridly-lime)" : "hidden text-text-secondary md:flex",
            )}
          >
            <span>{roll}</span>
            <span>{value}</span>
          </p>
        );
      })}
    </div>
  );
}

/* From tablet up: a line from each "Roll 12" row to its place in the record. Both sides have fixed
 * heights (434 px), so the points below are real pixels from the top. */
function Lines() {
  return (
    <svg viewBox="0 0 80 434" preserveAspectRatio="none" className="hidden h-[434px] w-full md:block">
      <g fill="none" stroke="var(--afridly-ink)" strokeWidth="2">
        <path vectorEffect="non-scaling-stroke" d="M0 85 C44 85 36 189 80 189" />
        <path vectorEffect="non-scaling-stroke" d="M0 235 C44 235 36 287 80 287" />
        <path vectorEffect="non-scaling-stroke" d="M0 385 H80" />
      </g>
    </svg>
  );
}

function StudentRecord() {
  return (
    <div className="rounded-2xl bg-(--afridly-ink) px-5 text-white md:h-[434px]">
      <div className="flex h-[132px] flex-col justify-center md:h-[140px]">
        <p className="text-body-medium text-white/75">Class 8</p>
        <p className="mt-1 text-[44px] leading-none font-semibold tracking-[-0.04em]">{STUDENT}</p>
      </div>
      {record.map(({ label, value }) => (
        <div
          key={label}
          className="flex h-16 items-center justify-between gap-3 border-t border-white/20 md:h-[98px] md:flex-col md:items-start md:justify-center md:gap-1"
        >
          <p className="text-body-medium text-white/75">{label}</p>
          <p className="text-title-3-semibold text-(--afridly-lime) tabular-nums md:text-title-1-semibold">{value}</p>
        </div>
      ))}
    </div>
  );
}

const captionClass = "mb-3 text-headline-medium";

/** Three registers that become one student record. Hidden from screen readers: the text says it. */
export function RecordPicture() {
  return (
    <div aria-hidden className="grid md:grid-cols-[1.05fr_72px_1fr]">
      <div>
        <p className={captionClass}>Now: three places to look</p>
        <div className="grid gap-2 md:gap-4">
          {registers.map((register) => (
            <Register key={register.title} {...register} />
          ))}
        </div>
      </div>
      <div className="md:pt-[34px]">
        <Lines />
        <div className="mx-auto h-10 w-0.5 bg-(--afridly-ink) md:hidden" />
      </div>
      <div className="flex flex-col-reverse md:block">
        <p className={cx(captionClass, "mt-3 mb-0 md:mt-0 md:mb-3")}>The plan: one record</p>
        <StudentRecord />
      </div>
    </div>
  );
}
