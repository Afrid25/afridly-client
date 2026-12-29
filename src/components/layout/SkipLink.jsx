/** First thing the Tab key reaches. Hidden until it has focus. */
export function SkipLink() {
  return (
    <a
      href="#content"
      className="sr-only rounded-2lg bg-(--afridly-ink) text-body-medium text-text-white outline-none focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:ring-2 focus:ring-(--afridly-lime)"
    >
      Skip to content
    </a>
  );
}
