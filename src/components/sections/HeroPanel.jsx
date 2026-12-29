import {
  RiBarChartBoxLine,
  RiCalendarCheckLine,
  RiFileList3Line,
  RiGroupLine,
  RiHome5Line,
} from "@remixicon/react";
import { cx } from "@/utils/cx";

/* Sample data for the concept preview. 184 of 200 is the sum of the four classes. */
const menu = [
  { label: "Today", Icon: RiHome5Line, isActive: true },
  { label: "Attendance", Icon: RiCalendarCheckLine },
  { label: "Classes", Icon: RiGroupLine },
  { label: "Marks", Icon: RiFileList3Line },
  { label: "Results", Icon: RiBarChartBoxLine },
];

const classes = [
  { name: "Class 6", present: 47, total: 50 },
  { name: "Class 7", present: 45, total: 50 },
  { name: "Class 8", present: 46, total: 50 },
  { name: "Class 9", present: 46, total: 50 },
];

const week = [
  { day: "Sun", percent: 88 },
  { day: "Mon", percent: 76 },
  { day: "Tue", percent: 94 },
  { day: "Wed", percent: 83 },
  { day: "Thu", percent: 92 },
];

const roll = [
  { number: "Roll 01", status: "Present" },
  { number: "Roll 02", status: "Present" },
  { number: "Roll 03", status: "Late" },
  { number: "Roll 04", status: "Absent" },
];

const statusDot = {
  Present: "bg-(--afridly-ink)",
  Late: "border-2 border-(--afridly-ink) bg-(--afridly-lime)",
  Absent: "border-2 border-(--afridly-ink)",
};

const cardClass = "rounded-2xl bg-background-secondary-default p-4 md:bg-white/60";

function Sidebar() {
  return (
    <div className="hidden w-[200px] shrink-0 rounded-2xl bg-white/45 p-3 lg:block">
      <p className="px-3 pt-2 pb-4 text-headline-semibold text-text-primary">School</p>
      <ul className="flex flex-col gap-1">
        {menu.map(({ label, Icon, isActive }) => (
          <li
            key={label}
            className={cx(
              "flex h-10 items-center gap-2.5 rounded-xl px-3 text-body-medium",
              isActive
                ? "bg-(--afridly-ink)/8 text-text-primary"
                : "text-text-secondary",
            )}
          >
            <Icon className="size-[18px]" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AttendanceCard() {
  return (
    <div className="flex flex-col rounded-2xl bg-(--afridly-ink) p-5 text-white md:row-span-2">
      <p className="text-body-medium text-white/75">Attendance today</p>
      <p className="mt-2 text-[80px] leading-none font-semibold tracking-[-0.05em] tabular-nums md:text-[104px]">
        92<span className="text-[0.5em] text-(--afridly-lime)">%</span>
      </p>
      <p className="mt-2 text-body-regular text-white/75">184 of 200 students are here</p>
      <ul className="flex flex-1 flex-col justify-between gap-4 pt-8">
        {classes.map(({ name, present, total }) => (
          <li key={name}>
            <div className="flex justify-between text-body-medium">
              <span>{name}</span>
              <span className="text-white/75 tabular-nums">
                {present} of {total}
              </span>
            </div>
            <div className="mt-2 h-1 rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-(--afridly-lime)"
                style={{ width: `${(present / total) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WeekCard() {
  return (
    <div className={cx(cardClass, "hidden md:block")}>
      <p className="text-body-medium text-text-primary">This week</p>
      <ul className="mt-4 flex justify-between gap-3">
        {week.map(({ day, percent }, index) => {
          const isToday = index === week.length - 1;
          return (
            <li key={day} className="flex flex-1 flex-col items-center gap-1.5 text-body-medium">
              <span className="text-text-secondary tabular-nums">{percent}%</span>
              <div className="flex h-24 w-full max-w-9 items-end overflow-hidden rounded-lg bg-(--afridly-ink)/8">
                <div
                  className={cx(
                    "w-full rounded-lg",
                    isToday ? "border-2 border-(--afridly-ink) bg-(--afridly-lime)" : "bg-(--afridly-ink)",
                  )}
                  style={{ height: `${percent}%` }}
                />
              </div>
              <span className={isToday ? "text-text-primary" : "text-text-secondary"}>{day}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ClassListCard() {
  return (
    <div className={cardClass}>
      <div className="flex justify-between text-body-medium">
        <p className="text-text-primary">Class list</p>
        <p className="text-text-secondary">Class 8</p>
      </div>
      <ul className="mt-2 divide-y divide-(--afridly-line)">
        {roll.map(({ number, status }) => (
          <li key={number} className="flex h-10 items-center justify-between text-body-medium">
            <span className="text-text-primary tabular-nums">{number}</span>
            <span className="flex w-20 items-center gap-2 text-text-secondary">
              <span className={cx("size-2.5 rounded-full", statusDot[status])} />
              {status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A picture of a school dashboard, made in code. Hidden from screen readers: the hero text says it. */
export function HeroPanel() {
  return (
    <div aria-hidden className="hero-panel relative flex gap-2 rounded-3xl p-2">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-col-reverse items-start gap-3 rounded-2xl bg-white/45 p-3 sm:flex-row sm:justify-between">
          <div>
            <p className="text-title-1-semibold tracking-[-0.02em] text-text-primary">Good morning</p>
            <p className="text-body-regular text-text-primary">Four classes have marked attendance.</p>
          </div>
          <p className="rounded-full border border-(--afridly-ink)/40 px-3 py-1 text-body-medium text-text-primary">
            Concept preview
          </p>
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          <AttendanceCard />
          <WeekCard />
          <ClassListCard />
        </div>
      </div>
    </div>
  );
}
