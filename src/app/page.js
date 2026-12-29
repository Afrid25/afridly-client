import { ContactBand } from "@/components/sections/ContactBand";
import { Hero } from "@/components/sections/Hero";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { ProductPreview } from "@/components/sections/ProductPreview";
import { ServicesPreview } from "@/components/sections/ServicesPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductPreview />
      <ServicesPreview />
      <HowWeWork />
      <ContactBand />
    </>
  );
}
