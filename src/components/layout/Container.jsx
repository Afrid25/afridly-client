import { cx } from "@/utils/cx";

/** Page width: 1200 px at most, with side padding. */
export function Container({ className, children }) {
  return (
    <div className={cx("mx-auto w-full max-w-[1200px] px-5 md:px-8", className)}>
      {children}
    </div>
  );
}
