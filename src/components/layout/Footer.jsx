import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { mainLinks, site, socialLinks } from "@/content/site";
import { Container } from "./Container";

const pageLinks = [
  { href: "/products", label: "Products" },
  ...mainLinks,
  { href: "/contact", label: "Contact" },
];

const linkClass =
  "inline-flex min-h-11 items-center rounded-lg text-body-medium text-text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2";

/** Cached for a day, so the year changes by itself without a new deploy. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function SocialLinks() {
  if (socialLinks.length === 0) return null;
  return (
    <nav aria-label="Social profiles">
      <ul className="flex flex-wrap gap-x-6">
        {socialLinks.map(({ href, label }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-(--afridly-line)">
      <Container className="py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Image
              src="/brand/logo-on-light.svg"
              alt={site.name}
              width={138}
              height={40}
              unoptimized
            />
            <p className="mt-4 max-w-[45ch] text-headline-regular text-text-secondary">
              {site.description}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {pageLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 border-t border-(--afridly-line) pt-4">
          <p className="text-body-regular text-text-secondary">
            © <CurrentYear /> {site.name}
          </p>
          <SocialLinks />
          <Link href="/privacy" className={linkClass}>
            Privacy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
