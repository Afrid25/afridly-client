"use client";

import { useState } from "react";
import Link from "next/link";
import { RiArrowDownSLine } from "@remixicon/react";
import {
  Dropdown,
  DropdownPopover,
  DropdownTrigger,
} from "@/components/base/dropdown/dropdown";
import { MENU_ITEM, MENU_ITEM_INTERACTIVE } from "@/components/base/dropdown/menu-styles";
import { StatusTag } from "@/components/StatusTag";
import { products } from "@/content/products";
import { cx } from "@/utils/cx";

const rowClass = cx(
  MENU_ITEM,
  MENU_ITEM_INTERACTIVE,
  "min-h-11 justify-between text-body-medium focus-visible:ring-2 focus-visible:ring-border-focus-ring",
);

/** Rows are real links, so they also open in a new tab. BoardUI's own rows are buttons. */
export function ProductsMenu({ pathname, className, currentClassName }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <Dropdown isOpen={isOpen} onOpenChange={setIsOpen}>
      <DropdownTrigger
        className={cx(className, "gap-1", pathname.startsWith("/products") && currentClassName)}
      >
        Products
        <RiArrowDownSLine
          aria-hidden
          className={cx(
            "size-4 transition-transform duration-200 ease-(--ease-brand) motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
        />
      </DropdownTrigger>
      <DropdownPopover aria-label="Products" offset={16} className="w-[300px]">
        {products.map(({ slug, name, status }) => (
          <Link
            key={slug}
            href={`/products/${slug}`}
            onClick={close}
            aria-current={pathname === `/products/${slug}` ? "page" : undefined}
            className={rowClass}
          >
            {name}
            <StatusTag status={status} />
          </Link>
        ))}
        <Link
          href="/products"
          onClick={close}
          aria-current={pathname === "/products" ? "page" : undefined}
          className={rowClass}
        >
          All products
        </Link>
      </DropdownPopover>
    </Dropdown>
  );
}
