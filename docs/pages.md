# Pages

The copy is a first draft. The owner approves the text before launch. OPEN items are in `/DECISIONS.md`.

## Shared

**Header.** Wordmark, Products (menu), Services, Work, About, and a "Contact us" button. Transparent at the top, glass after 24 px of scroll. On mobile: wordmark and menu button that opens a drawer. First focusable item is "Skip to content". The Products menu lists each product with its status, then "All products".

**Footer.** One line about Afridly, page links, newsletter form, privacy link, real social links only, year.

## Home `/`

| Order | Section | Content |
|---|---|---|
| 1 | Hero | Headline, one sentence, two buttons, glass panel |
| 2 | Product | The first product, its status, link |
| 3 | Services | Two or three cards |
| 4 | How we work | Four steps joined by a drawn line |
| 5 | Selected work | Two or three approved projects |
| 6 | Founder note | Two or three honest sentences, link to About |
| 7 | Contact band | One sentence and the main button |

Hero draft:

- Headline: "Practical software," / "built around how" / "you work."
- Text: "Afridly is an early-stage software company in Chattogram, Bangladesh. We build web products, starting with tools for schools."
- Main button: "Contact us". Second: "See what we're building".
- Panel: a small school dashboard made in code (class list, attendance, one chart) with the visible label **"Concept preview"**. Sample data only, no real student names. Hidden from screen readers, because the text beside it carries the meaning.

How we work: 1 Understand the problem. 2 Agree on a small first version. 3 Build and show progress. 4 Launch and improve.

## Products `/products` and `/products/[slug]`

```js
// status is one of: "Concept", "In development", "Beta", "Live", "Paused", "Archived"
export const products = [
  {
    slug: "school-management",
    name: "School management",
    status: "Concept",
    summary: "One place for students, classes, attendance and results.",
    audience: "Schools",
    problem: "",    // owner writes this
    planned: ["Student and class records", "Attendance", "Marks", "Results"],
    available: [],  // features that work today
    url: null,      // only when it is usable
  },
];
```

The name is a working name. In development, an unknown `status` must throw an error, so a typing mistake is noticed.

Detail page: name and status, problem, who it is for, "Planned" and "Available now" as separate lists, newsletter form. If `available` is empty, leave that list out. No price, date or screenshot until they are real. Unknown slug is 404.

## Services `/services`

Each service: what it is, who it is for, what you get, contact button. Placeholder until O7 is answered: **Business websites** and **Custom web applications**. No prices and no fixed delivery promises.

## Work `/work`

```js
// kind is one of: "Coursework", "Hackathon", "Personal", "Community", "Client"
{
  slug: "", name: "", kind: "Coursework",
  summary: "", role: "", stack: [],
  image: null, liveUrl: null, codeUrl: null,
}
```

Always show `kind`. Coursework must never look like client work. Candidates for the owner to approve: Rentora, BazarDor, OurShop, Impact Hub, Heaven Furniture. Before adding one, open its live link and confirm its stack from its code. Leave out a link that does not work. Salah40 involves children, so it needs permission before any photo or name is shown.

## About `/about`

Why Afridly exists, how we work, the founder (name per O3, CSE student at IIUC, links), what we are building now. Say plainly that it is early stage and founder-led.

## Contact `/contact`

Short text, the form, and a direct email address once O1 and O2 are answered.

| Field | Name | Rule | Error text |
|---|---|---|---|
| Name | `name` | 2 to 80 | "Enter your name." |
| Email | `email` | valid, max 254 | "Enter a valid email address, like name@example.com." |
| Company or school (optional) | `organization` | max 120 | "Keep this under 120 characters." |
| Topic | `topic` | `project`, `product`, `other` | "Choose a topic." |
| Message | `message` | 20 to 3000 | "Write at least 20 characters so we can help." |
| Hidden trap | `website` | must be empty | none |

Under the button: "We use your details only to reply. See our privacy policy." No consent checkbox is needed for a message the visitor chose to send.

Behaviour:

1. Create `submissionId` with `crypto.randomUUID()` when the form opens. Keep the same one on retry, so a retry never saves twice.
2. On submit, validate. If invalid: show each error under its field, shake those fields once, move focus to the first one. BoardUI `Input` takes `errorMessage`; `Textarea` shows its error through `hint` with `isInvalid`.
3. While sending: the button says "Sending", ignores more clicks, keeps its width. Changes are announced with `aria-live="polite"`.
4. On success: replace the form with a check, "Message sent", and "We'll reply by email." Move focus to that heading.
5. On failure: keep everything the visitor typed.

| Code from server | What the visitor sees |
|---|---|
| `VALIDATION_ERROR` | Errors under the fields |
| `TOO_MANY_REQUESTS` | Toast: "Too many messages. Please try again later." |
| `INVALID_TOKEN` (newsletter pages) | "This link no longer works." |
| Any other code, or no network | Toast: "Your message was not sent. Please try again." |

## Newsletter form

Email field, hidden trap field `website`, button "Subscribe". Text: "Product updates only. Unsubscribe any time."

Success text is always the same: "Check your inbox to confirm." This way nobody can use the form to find out who is subscribed.

## Newsletter confirm and unsubscribe

The email link opens our page with `?token=`. The page shows a **button**, and only the click sends the POST. Email security scanners open links by themselves, so the page must not confirm on load.

- Confirm: "Confirm subscription" > "You're subscribed." Expired or invalid: "This link no longer works. Please subscribe again." plus the form.
- Unsubscribe: "Unsubscribe" > "You've been removed." Pressing again gives the same answer.
- Both pages: `noindex`, `referrer: no-referrer`, no outside scripts. They read the token in a small client component inside `<Suspense>`.

## Privacy `/privacy`

Must match reality: what the two forms store, why, where (Atlas, Railway, Resend, Vercel), for how long (`afridly-server/docs/data-model.md`), how to ask for deletion, contact address. This is a plain-language draft, not legal advice.

## 404 and error

404: "This page doesn't exist." with links to Home and Contact. Error page: "Something went wrong." with a retry button. Never show technical details.

## SEO

- Own title and description per page. One `h1` per page.
- `metadataBase` from `NEXT_PUBLIC_SITE_URL`, canonical links.
- `Organization` structured data with true facts only.
- Sitemap lists public pages, not the newsletter ones.
