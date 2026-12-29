import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Privacy",
  description: "This website has no forms yet, so it does not ask for your personal details.",
};

export default function PrivacyPage() {
  return <PageIntro title="Privacy" text={metadata.description} />;
}
