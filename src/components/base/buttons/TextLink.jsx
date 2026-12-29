import Link from "next/link";
import { RiArrowRightLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/** Text link. On hover and keyboard focus the underline grows and the arrow moves. */
export function TextLink({ href, showArrow = false, className, children, ...props }) {
  return (
    <Link
      href={href}
      className={cx(
        "group/link inline-flex min-h-11 items-center gap-1 rounded-sm text-headline-medium text-text-primary",
        "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2",
        "md:min-h-0 pointer-coarse:min-h-11",
        className,
      )}
      {...props}
    >
      <span className="text-link-underline">{children}</span>
      {showArrow && (
        <RiArrowRightLine
          aria-hidden
          className="size-5 shrink-0 transition-transform duration-200 ease-(--ease-brand) motion-safe:group-hover/link:translate-x-1 motion-safe:group-focus-visible/link:translate-x-1"
        />
      )}
    </Link>
  );
}
