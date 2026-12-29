"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import { Button, ButtonLink } from "@/components/base/buttons/button";
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/base/drawer/drawer";
import { StatusTag } from "@/components/StatusTag";
import { products } from "@/content/products";
import { mainLinks } from "@/content/site";
import { cx } from "@/utils/cx";

const DESKTOP = "(min-width: 48rem)"; // Tailwind md, where the header shows its links

const rowClass =
  "flex min-h-12 items-center justify-between gap-3 rounded-2lg px-3 text-headline-medium text-text-primary underline-offset-8 outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring";

function MenuLink({ href, pathname, onClick, children }) {
  const isCurrent = pathname === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isCurrent ? "page" : undefined}
      className={cx(rowClass, isCurrent && "text-headline-semibold underline decoration-2")}
    >
      {children}
    </Link>
  );
}

export function MobileMenu({ pathname, className }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  // Turning a tablet sideways hides the menu button, so the open menu must close too.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    const closeOnDesktop = () => desktop.matches && setIsOpen(false);
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <DrawerTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button
        iconOnly
        variant="secondary"
        leadingIcon={RiMenuLine}
        aria-label="Open menu"
        className={className}
      />
      <Drawer size="sm" className="glass">
        <div className="flex items-center pe-3">
          <DrawerHeader title="Menu" showCloseButton={false} className="flex-1" />
          {/* BoardUI's own close button is 24 px, too small for a finger */}
          <Button
            iconOnly
            variant="ghost"
            leadingIcon={RiCloseLine}
            aria-label="Close menu"
            onClick={close}
          />
        </div>
        <DrawerBody>
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            <MenuLink href="/products" pathname={pathname} onClick={close}>
              Products
            </MenuLink>
            {products.map(({ slug, name, status }) => (
              <Link
                key={slug}
                href={`/products/${slug}`}
                onClick={close}
                aria-current={pathname === `/products/${slug}` ? "page" : undefined}
                className={cx(rowClass, "ps-6")}
              >
                {name}
                <StatusTag status={status} />
              </Link>
            ))}
            {mainLinks.map(({ href, label }) => (
              <MenuLink key={href} href={href} pathname={pathname} onClick={close}>
                {label}
              </MenuLink>
            ))}
            <ButtonLink href="/contact" onClick={close} className="mt-4 w-full">
              Contact us
            </ButtonLink>
          </nav>
        </DrawerBody>
      </Drawer>
    </DrawerTrigger>
  );
}
