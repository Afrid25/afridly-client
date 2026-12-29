import { Container } from "./Container";

/** Page title and one sentence. */
export function PageIntro({ title, text }) {
  return (
    <Container className="pt-28 pb-10 lg:pt-40">
      <h1 className="text-display-4-semibold lg:text-display-2-semibold">{title}</h1>
      <p className="mt-4 max-w-[65ch] text-headline-regular text-text-secondary">{text}</p>
    </Container>
  );
}
