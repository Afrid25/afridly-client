export const PRODUCT_STATUSES = [
  "Concept",
  "In development",
  "Beta",
  "Live",
  "Paused",
  "Archived",
];

export const products = [
  {
    slug: "school-management",
    name: "School management",
    status: "Concept",
    summary: "One place for students, classes, attendance and results.",
    audience: "Schools",
    problem: "", // owner writes this
    planned: ["Student and class records", "Attendance", "Marks", "Results"],
    available: [], // features that work today
    url: null, // only when it is usable
  },
];

if (process.env.NODE_ENV !== "production") {
  const wrong = products.find(({ status }) => !PRODUCT_STATUSES.includes(status));
  if (wrong) {
    throw new Error(`Unknown status "${wrong.status}" for product "${wrong.slug}"`);
  }
}
