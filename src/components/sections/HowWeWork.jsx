import { Reveal } from "@/components/Reveal";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "./SectionHeading";

const headingId = "how-heading";

const steps = [
  { title: "Understand the problem", text: "You show us how the work is done today." },
  { title: "Agree on a small first version", text: "We write down what it does and what can wait." },
  { title: "Build and show progress", text: "You see working pages early and tell us what to change." },
  { title: "Launch and improve", text: "We put it online, then improve it with your feedback." },
];

/** The line through the steps: down on phones and tablets, across on desktop. Reveal draws it once. */
function StepLine() {
  return (
    <>
      <svg aria-hidden className="absolute start-[5px] top-8 h-[calc(100%-2rem)] w-0.5 lg:hidden">
        <line className="step-line" pathLength="1" x1="1" y1="0" x2="1" y2="100%" />
      </svg>
      <svg aria-hidden className="absolute inset-x-0 top-[119px] hidden h-0.5 w-full lg:block">
        <line className="step-line" pathLength="1" x1="0" y1="1" x2="100%" y2="1" />
      </svg>
    </>
  );
}

export function HowWeWork() {
  return (
    <section aria-labelledby={headingId} className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          id={headingId}
          label="How we work"
          title="Four steps, one small version first"
          className="lg:items-center lg:text-center"
        />
        <Reveal className="relative mt-12 lg:mt-16">
          <StepLine />
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="relative ps-10 md:grid md:grid-cols-[96px_1fr] md:gap-x-6 lg:block lg:ps-0">
                <span
                  aria-hidden
                  className="absolute start-0 top-7 size-3 rounded-full border-2 border-(--afridly-ink) bg-(--afridly-lime) lg:top-[114px]"
                />
                <p aria-hidden className="text-[72px] leading-none font-semibold tracking-[-0.05em] tabular-nums lg:text-[96px]">
                  {index + 1}
                </p>
                <div className="mt-3 md:mt-2 lg:mt-14">
                  <h3 className="text-title-3-semibold">{title}</h3>
                  <p className="mt-2 text-headline-regular text-pretty text-text-secondary lg:max-w-[34ch]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
