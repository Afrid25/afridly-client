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
    problem:
      "Many schools keep attendance, marks and results in separate registers and files, so finding one student's full record takes time.",
    planned: ["Student and class records", "Attendance", "Marks", "Results"],
    available: [], // features that work today
    url: null, // only when it is usable
  },
];

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}

if (process.env.NODE_ENV !== "production") {
  const wrong = products.find(({ status }) => !PRODUCT_STATUSES.includes(status));
  if (wrong) {
    throw new Error(`Unknown status "${wrong.status}" for product "${wrong.slug}"`);
  }
}
