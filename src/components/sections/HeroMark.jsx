/**
 * The large logo mark behind the hero panel. Decoration only, and the one place where the mark
 * stands on the light page without its ink tile. The shapes are those of
 * public/brand/mark-on-dark.svg, with ink instead of white. The pale highlight is left out, because
 * it would fade into the page. See docs/design-system.md, "Hero backdrop".
 */
export function HeroMark() {
  return (
    <div aria-hidden className="hero-mark-frame">
      <svg viewBox="4 6 40 36" className="hero-mark">
        <polygon points="4,42 19,6 28,6 13,42" fill="var(--afridly-ink)" />
        <polygon points="4,42 19,6 21.4,6 6.4,42" fill="#39423E" />
        <polygon points="30,8.4 39.5,31.2 35,42 25.5,19.2" fill="var(--afridly-lime)" />
        <polygon points="41,34.8 44,42 38,42" fill="var(--afridly-lime)" />
        <polygon points="30,8.4 32,13.2 27.5,24 25.5,19.2" fill="#96C41E" />
      </svg>
    </div>
  );
}
