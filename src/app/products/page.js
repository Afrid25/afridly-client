import { PageIntro } from "@/components/layout/PageIntro";
import { products } from "@/content/products";

export const metadata = {
  title: "Products",
  description: "We are starting with a tool for schools.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro title="Products" text={metadata.description} />
      <ul className="mx-auto grid max-w-[1200px] gap-6 px-5 pb-20 md:px-8">
        {products.map(({ slug, name, status, summary }) => (
          <li
            key={slug}
            id={slug}
            className="rounded-3xl bg-background-primary-default p-6"
          >
            <h2 className="text-title-3-semibold">{name}</h2>
            <p className="mt-1 text-body-medium">{status}</p>
            <p className="mt-3 text-headline-regular text-text-secondary">{summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
