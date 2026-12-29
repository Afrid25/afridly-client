import { cx } from "@/utils/cx";

const windowClass = "bg-background-primary-default shadow-[0_16px_40px_rgb(11_15_14/0.12)]";

/** A small company site: a wide browser page from tablet up, a phone screen on phones. */
export function WebsitePicture() {
  return (
    <div
      aria-hidden
      className="flex h-[340px] justify-center overflow-hidden rounded-3xl bg-(--afridly-line) px-6 pt-8 md:h-[400px] md:px-10 md:pt-12"
    >
      <div className={cx(windowClass, "h-[440px] w-[232px] overflow-hidden rounded-t-[28px] border-x-4 border-t-4 border-(--afridly-ink) md:w-full md:rounded-t-xl md:border-0")}>
        <div className="hidden h-9 items-center gap-1.5 border-b border-(--afridly-line) px-4 md:flex">
          {[1, 2, 3].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-(--afridly-line)" />
          ))}
          <span className="ms-3 rounded-full bg-background-secondary-default px-3 text-body-regular text-text-secondary">
            yourbusiness.com
          </span>
        </div>
        <div className="p-4 md:p-7">
          <div className="flex items-center justify-between text-body-medium">
            <span className="text-headline-medium">Your business</span>
            <span className="hidden gap-5 text-text-secondary lg:flex">
              <span>Services</span>
              <span>About</span>
            </span>
            <span className="rounded-md bg-(--afridly-ink) px-2.5 py-1 text-white">Contact</span>
          </div>
          <div className="mt-7 grid gap-5 lg:mt-9 lg:grid-cols-[1.2fr_1fr] lg:gap-7">
            <div>
              <p className="text-title-1-semibold leading-[1.15] tracking-[-0.03em] lg:text-display-4-semibold lg:leading-[1.1]">
                What you do, in one clear line.
              </p>
              <p className="mt-3 text-body-regular text-text-secondary">Open Saturday to Thursday</p>
            </div>
            <div className="rounded-xl bg-background-secondary-default p-4 text-body-medium">
              <p>Send a message</p>
              <p className="mt-3 rounded-md border border-(--afridly-line) bg-white px-2.5 py-1.5 text-text-secondary">Name</p>
              <p className="mt-2 rounded-md border border-(--afridly-line) bg-white px-2.5 py-1.5 text-text-secondary">Message</p>
              <p className="mt-2 rounded-md bg-(--afridly-lime) px-2.5 py-1.5 text-center">Send</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const requests = [
  { name: "Projector, room 4", status: "New", dot: "bg-(--afridly-lime)" },
  { name: "Printer paper", status: "Approved", dot: "bg-(--afridly-ink)" },
  { name: "Desk repair", status: "Done", dot: "bg-white" },
  { name: "Two whiteboards", status: "New", dot: "bg-(--afridly-lime)" },
];

/** A small team tool: a list of requests with their status. */
export function WebAppPicture() {
  return (
    <div
      aria-hidden
      className="flex h-[340px] items-end overflow-hidden rounded-3xl bg-(--afridly-lime) ps-6 pt-8 md:h-[400px] md:ps-8 md:pt-12"
    >
      <div className={cx(windowClass, "h-full w-full rounded-ss-2xl p-5")}>
        <div className="flex items-center justify-between">
          <p className="text-title-3-semibold">Requests</p>
          <p className="rounded-md bg-(--afridly-ink) px-2.5 py-1 text-body-medium text-white">Add</p>
        </div>
        <p className="mt-4 rounded-md border border-(--afridly-line) px-3 py-1.5 text-body-regular text-text-secondary">Search</p>
        <ul className="mt-2 divide-y divide-(--afridly-line)">
          {requests.map(({ name, status, dot }) => (
            <li key={name} className="flex h-13 items-center justify-between gap-3 text-body-medium">
              <span>{name}</span>
              <span className="flex w-22 shrink-0 items-center gap-2 text-text-secondary">
                <span className={cx("size-2.5 rounded-full border-2 border-(--afridly-ink)", dot)} />
                {status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
