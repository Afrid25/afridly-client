import { PageIntro } from "@/components/layout/PageIntro";
import { site } from "@/content/site";

export default function Home() {
  return <PageIntro title={site.name} text={site.description} />;
}
