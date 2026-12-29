import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Work",
  description: "We are choosing which projects to show here.",
};

export default function WorkPage() {
  return <PageIntro title="Work" text={metadata.description} />;
}
