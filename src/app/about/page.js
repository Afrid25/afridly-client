import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "About",
  description: "Afridly is an early-stage, founder-led software company in Chattogram, Bangladesh.",
};

export default function AboutPage() {
  return <PageIntro title="About" text={metadata.description} />;
}
