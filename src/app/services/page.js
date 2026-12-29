import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Services",
  description: "We build business websites and custom web applications.",
};

export default function ServicesPage() {
  return <PageIntro title="Services" text={metadata.description} />;
}
