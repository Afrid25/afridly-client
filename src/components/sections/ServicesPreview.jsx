import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/base/buttons/TextLink";
import { Container } from "@/components/layout/Container";
import { services } from "@/content/services";
import { SectionHeading } from "./SectionHeading";
import { WebAppPicture, WebsitePicture } from "./ServicePictures";

const headingId = "services-heading";

const pictures = {
  "business-websites": WebsitePicture,
  "custom-web-applications": WebAppPicture,
};

export function ServicesPreview() {
  return (
    <section aria-labelledby={headingId} className="py-16 lg:py-24">
      <Container>
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <SectionHeading id={headingId} label="Services" title="We also build for your business" />
          <TextLink href="/services" showArrow className="shrink-0">
            See what you get
          </TextLink>
        </div>
        <ul className="mt-10 grid gap-12 md:grid-cols-[1.55fr_1fr] md:gap-6 lg:mt-14">
          {services.map(({ slug, name, summary }) => {
            const Picture = pictures[slug];
            return (
              <li key={slug}>
                <Reveal>
                  {Picture && <Picture />}
                  <h3 className="mt-6 text-title-1-semibold tracking-[-0.02em]">{name}</h3>
                  <p className="mt-2 max-w-[44ch] text-headline-regular text-text-secondary">{summary}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
