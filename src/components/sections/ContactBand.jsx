import Image from "next/image";
import { ButtonLink } from "@/components/base/buttons/button";
import { Container } from "@/components/layout/Container";

const headingId = "contact-heading";

/** Ink panel that ends the page. The mark stands on the panel's bottom edge, like in the hero. */
export function ContactBand() {
  return (
    <section aria-labelledby={headingId} className="pt-8 pb-16 lg:pt-12 lg:pb-28">
      <Container>
        <div className="flex flex-col overflow-hidden rounded-3xl bg-(--afridly-ink) md:h-[400px] md:flex-row md:justify-between lg:h-[460px]">
          <div className="flex flex-col items-start p-6 pt-10 md:justify-between md:p-10 lg:p-14">
            <h2
              id={headingId}
              className="max-w-[13ch] text-[40px] leading-[1.08] font-semibold tracking-[-0.04em] text-white md:text-[44px] lg:text-[64px]"
            >
              Tell us which job takes your team too long.
            </h2>
            <ButtonLink href="/contact" className="mt-8 h-11 w-full px-4 md:mt-0 md:h-11 md:w-auto">
              Contact us
            </ButtonLink>
          </div>
          {/* The drawing has 1/8 empty space below the feet, so it moves down by that much. */}
          <Image
            src="/brand/mark-on-dark.svg"
            alt=""
            width={440}
            height={440}
            className="mt-2 w-[260px] shrink-0 translate-y-[12.5%] self-center md:mt-0 md:w-[340px] md:self-end lg:me-8 lg:w-[440px]"
          />
        </div>
      </Container>
    </section>
  );
}
