import { notFound } from "next/navigation";
import { RiAddLine } from "@remixicon/react";
import { Button, ButtonLink } from "@/components/base/buttons/button";
import { TextLink } from "@/components/base/buttons/TextLink";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { Input } from "@/components/base/input/input";
import { Textarea } from "@/components/base/textarea/textarea";
import { ToastDemo } from "./ToastDemo";

export const metadata = { title: "UI preview", robots: { index: false } };

const VARIANTS = ["primary", "secondary", "ghost", "danger"];

function Group({ title, children }) {
  return (
    <section className="rounded-3xl bg-background-primary-default p-5">
      <h2 className="mb-4 text-title-3-semibold">{title}</h2>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </section>
  );
}

/** Development only. Step 13 deletes it. */
export default function UiPreview() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto grid max-w-[1200px] gap-6 px-5 py-28 md:px-8">
      <h1 className="text-display-4-semibold">UI preview</h1>
      <Group title="Buttons">
        {VARIANTS.map((variant) => (
          <Button key={variant} variant={variant}>{variant}</Button>
        ))}
        <Button iconOnly variant="secondary" leadingIcon={RiAddLine} aria-label="Add" />
      </Group>
      <Group title="Disabled buttons">
        {VARIANTS.map((variant) => (
          <Button key={variant} variant={variant} disabled>{variant}</Button>
        ))}
      </Group>
      <Group title="Links">
        <ButtonLink href="/">Link button</ButtonLink>
        <ButtonLink href="/" variant="secondary">Secondary link button</ButtonLink>
        <TextLink href="/">Text link</TextLink>
        <TextLink href="/" showArrow>Text link with arrow</TextLink>
      </Group>
      <Group title="Fields">
        <Input className="w-full" label="Name" placeholder="Your name" />
        <Input
          className="w-full"
          label="Email"
          defaultValue="name@"
          isInvalid
          errorMessage="Enter a valid email address, like name@example.com."
        />
        <Input className="w-full" label="Disabled" placeholder="Not available" isDisabled />
        <Textarea className="w-full" label="Message" rows={4} />
        <Checkbox defaultSelected>Checked</Checkbox>
        <Checkbox>Not checked</Checkbox>
      </Group>
      <Group title="Toasts">
        <ToastDemo />
      </Group>
    </main>
  );
}
