"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/base/buttons/button";
import { mainLinks } from "@/content/site";
import { cx } from "@/utils/cx";
import { MobileMenu } from "./MobileMenu";
import { ProductsMenu } from "./ProductsMenu";

const SCROLL_START = 24;

const linkClass =
  "inline-flex min-h-11 items-center rounded-lg px-3 text-body-medium text-text-primary underline-offset-8 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-border-focus-ring";
const currentClass = "text-body-semibold underline decoration-2";

function subscribeToScroll(onChange) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function useIsScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_START,
    () => false,
  );
}

export function Header() {
  const pathname = usePathname();
  const isScrolled = useIsScrolled();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-5 md:px-8">
      <div
        data-scrolled={isScrolled}
        className="site-header glass pointer-events-auto mx-auto flex h-16 items-center justify-between rounded-2xl px-3 md:rounded-3xl"
      >
        <Link
          href="/"
          className="shrink-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
        >
          <Image
            src="/brand/logo-on-light.svg"
            alt="Afridly home"
            width={138}
            height={40}
            loading="eager"
            unoptimized
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <ProductsMenu
            pathname={pathname}
            className={linkClass}
            currentClassName={currentClass}
          />
          {mainLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cx(linkClass, pathname === href && currentClass)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/contact" className="max-md:hidden">
          Contact us
        </ButtonLink>
        <MobileMenu pathname={pathname} className="md:hidden" />
      </div>
    </header>
  );
}
