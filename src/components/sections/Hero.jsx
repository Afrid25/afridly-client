import { ButtonLink } from "@/components/base/buttons/button";
import { Container } from "@/components/layout/Container";
import { site } from "@/content/site";
import { HeroMark } from "./HeroMark";
import { HeroPanel } from "./HeroPanel";

const headingId = "hero-heading";

export function Hero() {
  return (
    <section aria-labelledby={headingId} className="overflow-x-clip pt-28 pb-18 lg:pt-30 lg:pb-30">
      <Container>
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <p className="rounded-full border border-(--afridly-ink)/40 px-3 py-1 text-body-medium text-text-primary">
            Early-stage software company
          </p>
          <h1
            id={headingId}
            className="hero-headline mt-5 text-display-4-semibold leading-[1.08] tracking-[-0.035em] text-balance text-text-primary md:text-display-2-semibold md:leading-[1.08] lg:text-large-title-semibold lg:leading-[1.06]"
          >
            <span className="font-normal sm:block">Practical software,</span>{" "}
            <span className="sm:block">built around how</span>{" "}
            <span className="sm:block">you work.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-headline-regular text-balance text-text-secondary">
            {site.description} We build web products, starting with tools for schools.
          </p>
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/contact" className="hero-cta h-11 px-4 md:h-11">
              Contact us
            </ButtonLink>
            <ButtonLink href="/products" variant="secondary" className="h-11 px-4 md:h-11">
              See what we&apos;re building
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto mt-20 max-w-[1040px] lg:mt-18">
          <HeroMark />
          <HeroPanel />
        </div>
      </Container>
    </section>
  );
}
