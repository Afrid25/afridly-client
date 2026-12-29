import { ButtonLink } from "@/components/base/buttons/button";
import { Container } from "@/components/layout/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { services } from "@/content/services";

export const metadata = {
  title: "Services",
  description: "We build business websites and custom web applications.",
};

function Service({ slug, name, summary, audience, includes, contactLabel }) {
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-name`}
      className="grid gap-8 border-t border-(--afridly-ink) pt-6 pb-16 md:grid-cols-2 md:gap-12 md:pt-8 lg:pb-24"
    >
      <div className="md:sticky md:top-28 md:self-start">
        <h2 id={`${slug}-name`} className="max-w-[12ch] text-display-4-semibold tracking-[-0.03em] lg:text-display-3-semibold">
          {name}
        </h2>
        <p className="mt-4 max-w-[40ch] text-headline-regular text-text-secondary">{summary}</p>
      </div>
      <div>
        <h3 className="text-title-3-semibold">Who it is for</h3>
        <p className="mt-2 max-w-[52ch] text-headline-regular text-text-secondary">{audience}</p>
        <h3 className="mt-10 text-title-3-semibold">What you get</h3>
        <ul className="mt-3 divide-y divide-(--afridly-line) border-y border-(--afridly-line)">
          {includes.map((item) => (
            <li key={item} className="py-3.5 text-headline-regular">{item}</li>
          ))}
        </ul>
        <ButtonLink href="/contact" className="mt-8 h-11 w-full px-4 sm:w-auto md:h-11">
          {contactLabel}
        </ButtonLink>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Services" text={metadata.description} />
      <Container className="pt-6 lg:pt-10">
        {services.map((service) => (
          <Service key={service.slug} {...service} />
        ))}
      </Container>
    </>
  );
}
