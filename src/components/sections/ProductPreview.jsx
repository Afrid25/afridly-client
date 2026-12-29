import { StatusTag } from "@/components/StatusTag";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/base/buttons/TextLink";
import { Container } from "@/components/layout/Container";
import { products } from "@/content/products";
import { RecordPicture } from "./RecordPicture";
import { SectionHeading } from "./SectionHeading";

const headingId = "product-heading";

export function ProductPreview() {
  const { slug, name, status, problem } = products[0];

  return (
    <section aria-labelledby={headingId} className="py-16 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id={headingId}
            label="What we're building"
            title="One full record for each student"
            text={problem}
          />
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-(--afridly-line) pt-5">
            <p className="text-headline-medium">{name}</p>
            <StatusTag status={status} />
          </div>
          <TextLink href={`/products/${slug}`} showArrow className="mt-4">
            See the plan
          </TextLink>
        </div>
        <Reveal>
          <RecordPicture />
          <p className="mt-5 text-body-regular text-text-secondary">Concept preview with sample data</p>
        </Reveal>
      </Container>
    </section>
  );
}
