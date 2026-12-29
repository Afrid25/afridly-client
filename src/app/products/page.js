import { ProductCard } from "@/components/ProductCard";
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
      <Container className="pb-20 lg:pb-28">
        <ul className="grid gap-6">
          {products.map((product) => (
            <li key={product.slug}>
              <ProductCard {...product} />
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
