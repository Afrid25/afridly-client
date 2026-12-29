/** Product status: always a dot and the word, never color alone. */
export function StatusTag({ status }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-(--afridly-line) bg-background-primary-default px-2 py-0.5 text-body-medium text-text-primary">
      <span aria-hidden className="size-1.5 rounded-full bg-(--afridly-ink)" />
      {status}
    </span>
  );
}
