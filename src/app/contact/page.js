import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Contact",
  description: "The contact form is not ready yet.",
};

export default function ContactPage() {
  return <PageIntro title="Contact" text={metadata.description} />;
}
