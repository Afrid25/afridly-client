import { StatusTag } from "@/components/StatusTag";
import { Container } from "@/components/layout/Container";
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
      <Container className="pb-20">
        <ul className="grid gap-6">
          {products.map(({ slug, name, status, summary }) => (
            <li
              key={slug}
              id={slug}
              className="rounded-3xl bg-background-primary-default p-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-title-3-semibold">{name}</h2>
                <StatusTag status={status} />
              </div>
              <p className="mt-3 text-headline-regular text-text-secondary">{summary}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
