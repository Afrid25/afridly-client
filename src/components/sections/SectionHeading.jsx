import { cx } from "@/utils/cx";

/** Outline label, large title and an optional sentence. Each section places it in its own way. */
export function SectionHeading({ id, label, title, text, className }) {
  return (
    <div className={cx("flex flex-col items-start", className)}>
      <p className="rounded-full border border-(--afridly-ink)/40 px-3 py-1 text-body-medium">{label}</p>
      <h2
        id={id}
        className="mt-5 text-display-4-semibold leading-[1.12] tracking-[-0.03em] text-balance lg:text-display-2-semibold lg:leading-[1.08]"
      >
        {title}
      </h2>
      {text && (
        <p className="mt-5 max-w-[52ch] text-headline-regular text-pretty text-text-secondary">{text}</p>
      )}
    </div>
  );
}
