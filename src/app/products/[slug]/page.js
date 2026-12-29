import { notFound } from "next/navigation";
import { StatusTag } from "@/components/StatusTag";
import { ButtonLink } from "@/components/base/buttons/button";
import { TextLink } from "@/components/base/buttons/TextLink";
import { Container } from "@/components/layout/Container";
import { getProduct, products } from "@/content/products";

/* Wait for the finished page before answering, so an unknown slug is a real 404, not a 200. */
export const ensureStatic = "navigation";

/* The whole page depends on the slug, so there is no shared part to show before it. */
export const instant = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  return product ? { title: product.name, description: product.summary } : {};
}

/** A ring means planned, a filled dot means it works today. The heading says it in words too. */
function FeatureList({ title, items, isAvailable = false }) {
  if (items.length === 0) return null;

  return (
    <div>
      <h2 className="text-title-3-semibold">{title}</h2>
      <ul className="mt-3 divide-y divide-(--afridly-line) border-y border-(--afridly-line)">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 py-3.5 text-headline-regular">
            <span
              aria-hidden
              className={`size-2.5 shrink-0 rounded-full border-2 border-(--afridly-ink) ${isAvailable ? "bg-(--afridly-ink)" : ""}`}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const { name, status, summary, problem, audience, planned, available } = product;

  return (
    <Container className="pt-28 pb-20 lg:pt-40 lg:pb-28">
      <StatusTag status={status} />
      <h1 className="mt-5 text-display-4-semibold lg:text-display-2-semibold">{name}</h1>
      <p className="mt-4 max-w-[65ch] text-headline-regular text-text-secondary">{summary}</p>

      <div className="mt-14 grid gap-14 md:grid-cols-[1.4fr_1fr] md:gap-16 lg:mt-20">
        <div>
          <h2 className="text-title-3-semibold">The problem</h2>
          <p className="mt-3 max-w-[34ch] text-title-1-regular tracking-[-0.01em] text-pretty">{problem}</p>
          <h2 className="mt-10 text-title-3-semibold">Who it is for</h2>
          <p className="mt-2 text-headline-regular text-text-secondary">{audience}</p>
        </div>
        <div className="grid content-start gap-10">
          <FeatureList title="Available now" items={available} isAvailable />
          <FeatureList title="Planned" items={planned} />
        </div>
      </div>

      <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-20">
        <ButtonLink href="/contact" className="h-11 w-full px-4 sm:w-auto md:h-11">Contact us</ButtonLink>
        <TextLink href="/products">All products</TextLink>
      </div>
    </Container>
  );
}
