import { StatusTag } from "@/components/StatusTag";
import { TiltCard } from "@/components/TiltCard";
import { TextLink } from "@/components/base/buttons/TextLink";

/** One product in the list. The link covers the whole card. */
export function ProductCard({ slug, name, status, summary, audience, planned }) {
  return (
    <TiltCard className="relative grid gap-8 rounded-3xl bg-background-primary-default p-6 md:grid-cols-[1.4fr_1fr] md:gap-12 md:p-10">
      <div className="flex flex-col items-start">
        <StatusTag status={status} />
        <h2 className="mt-5 text-title-1-semibold tracking-[-0.02em] md:text-display-4-semibold">{name}</h2>
        <p className="mt-3 max-w-[42ch] text-headline-regular text-text-secondary">{summary}</p>
        <div className="mt-6 md:mt-auto md:pt-10">
          <TextLink
            href={`/products/${slug}`}
            showArrow
            aria-label={`See the plan for ${name}`}
            className="after:absolute after:inset-0 after:rounded-3xl"
          >
            See the plan
          </TextLink>
        </div>
      </div>
      <dl className="grid content-start gap-6 border-t border-(--afridly-line) pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-12">
        <div>
          <dt className="text-body-medium text-text-secondary">Made for</dt>
          <dd className="mt-1 text-headline-medium">{audience}</dd>
        </div>
        <div>
          <dt className="text-body-medium text-text-secondary">Planned</dt>
          <dd>
            <ul className="mt-1 text-headline-medium">
              {planned.map((item) => (
                <li key={item} className="py-1">{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </TiltCard>
  );
}
