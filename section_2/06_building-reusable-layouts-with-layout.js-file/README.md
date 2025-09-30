## Next.js App Router – Reusable Layouts, Dynamic Routes, and Catch‑All Routes

This project demonstrates core App Router concepts in Next.js 15: a root layout, nested layouts, static and dynamic routes, and an optional catch‑all route. It’s designed as a quick reference for interviews and revision.

### Tech Stack
- **Next.js**: 15.1.4 (App Router)
- **React**: 19
- Tailwind/PostCSS present but not used in samples

---

## 1) Folder Structure (App Router)

```
app/
  layout.js                 # Root layout applied to the entire app
  page.js                   # Home route (/)

  about/
    page.js                 # /about

  blogs/
    page.js                 # /blogs
    [blogID]/               # Dynamic segment
      page.js               # /blogs/:blogID
      comments/
        page.js             # /blogs/:blogID/comments
        [commentID]/
          page.js           # /blogs/:blogID/comments/:commentID

  files/
    [[...filePath]]/
      page.js               # Optional catch-all: /files, /files/a, /files/a/b, ...

  services/
    layout.js               # Nested layout for all /services/* routes
    page.js                 # /services
    seo/
      page.js               # /services/seo
    web-dev/
      page.js               # /services/web-dev
```

Key files outside `app/`:
- `next.config.mjs`: Next.js config
- `jsconfig.json`: path alias `@/* -> ./*`
- `package.json`: scripts and deps

---

## 2) Root Layout and Nested Layouts

- `app/layout.js` defines the global HTML shell shared by every route.
```1:14:app/layout.js
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header style={{ background: "teal" }}>
    <h1>Header</h1>

        </header>
        {children}
        <footer style={{ background: "brown" }}>Footer</footer>
      </body>
    </html>
  );
}
```
- `app/services/layout.js` is a nested layout that wraps only the `/services/*` section.
```1:10:app/services/layout.js
export default function ServicesLayout({ children }) {
  return (
    <body>
      <section>
        <h3>Services Layout</h3>
        {children}
      </section>
    </body>
  );
}
```

Notes:
- Root layouts must return full HTML structure. Nested layouts usually return fragments/sections that wrap `children`.
- All pages under `services/` inherit `ServicesLayout` in addition to the global `RootLayout`.

---

## 3) Static Routes

- Home: `app/page.js` → `/`
```1:21:app/page.js
import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Technical Agency</h1>
      <p>
        <Link href="/blogs">Blogs</Link>
      </p>{" "}
      <p>
        <Link href="/about">About</Link>
      </p>{" "}
      <p>
        <Link href="/services">Services</Link>
      </p>
      <p>
        <Link href="/files">Files</Link>
      </p>
    </>
  );
}
```
- About: `app/about/page.js` → `/about`
```1:10:app/about/page.js
import Link from "next/link";

export default function About() {
  return (
    <>
      <h1>About Page</h1>
      <Link href="/">Home</Link>
    </>
  );
}
```
- Services index: `app/services/page.js` → `/services`
```1:16:app/services/page.js
import Link from "next/link";

export default function Services() {
  return (
    <>
      <h1>All Services</h1>
      <p>
        <Link href="/services/web-dev">Web Development</Link>
      </p>
      <p>
        <Link href="/services/seo">SEO</Link>
      </p>
    </>
  );
}
```

---

## 4) Dynamic Routes with `params`

- File: `app/blogs/[blogID]/page.js` → `/blogs/:blogID`
```1:4:app/blogs/[blogID]/page.js
export default async function Blog({ params }) {
  const { blogID } = await params;
  return <div>Blog {blogID}</div>;
}
```
- Nested dynamic: `app/blogs/[blogID]/comments/[commentID]/page.js`
```1:10:app/blogs/[blogID]/comments/[commentID]/page.js
export default async function Comment({ params }) {
  const paramsObj = await params;
  const { blogID, commentID } = paramsObj;
  console.log(paramsObj);
  return (
    <div>
      Comment No. <i>{commentID}</i> on <b>{blogID}</b> page
    </div>
  );
}
```
- Segment parent example: `app/blogs/[blogID]/comments/page.js`
```1:11:app/blogs/[blogID]/comments/page.js
export default async function Comments({ params }) {
  const paramsObj = await params;
  const { blogID } = paramsObj;
  console.log(paramsObj);
  return (
    <div>
      All Comments on <b>{blogID}</b> page
    </div>
  );
}
```

Notes and tips:
- In the App Router, `params` is passed from the segment names. It can be accessed directly in a server component. The `await` usage shown here mirrors your code style; in practice, `params` itself is synchronous.
- Each dynamic folder name in square brackets contributes a key in `params`.

---

## 5) Optional Catch‑All Route `[[...filePath]]`

- File: `app/files/[[...filePath]]/page.js`
```1:8:app/files/[[...filePath]]/page.js
export default async function File({ params }) {
  const { filePath } = await params;
  return (
    <h1>
      File <i>/{filePath?.join("/")}</i>
    </h1>
  );
}
```
Behavior:
- Matches `/files` (no segments) as well as `/files/a`, `/files/a/b`, etc.
- `filePath` is undefined for `/files`, and an array of path parts for deeper paths.
- Use `filePath?.join("/")` to render the captured path safely.

---

## 6) Section Layouts (`services` example)

- `app/services/layout.js` wraps all pages under `/services/*` with an extra section header.
- Pages like `app/services/seo/page.js` and `app/services/web-dev/page.js` render inside that layout.
```1:8:app/services/seo/page.js
export default function WebDev() {
  return (
    <>
      <h1>SEO Services</h1>
    </>
  );
}
```
```1:8:app/services/web-dev/page.js
export default function WebDev() {
  return (
    <>
      <h1>Web Development Services</h1>
    </>
  );
}
```

---

## 7) Common Interview Questions (with short answers)

- **What is the purpose of `app/layout.js`?**
  - Defines the root HTML shell. Shared header/footer and providers live here.
- **How do nested layouts work?**
  - Add a `layout.js` inside a folder. All routes under that folder are wrapped by it, in addition to the root layout.
- **Explain dynamic routes in the App Router.**
  - Use folder names like `[id]`. The name becomes a key in `params` inside the page.
- **Difference between catch‑all `[...slug]` and optional catch‑all `[[...slug]]`?**
  - `[...slug]` requires at least one segment; `[[...slug]]` also matches no segments.
- **How to link between routes?**
  - Use `next/link`’s `Link` for client-side navigation.
- **Can layouts return `<html>` and `<body>`?**
  - The root layout should return full HTML structure. Nested layouts typically return fragments.
- **Where to place shared UI (header/footer)?**
  - In `app/layout.js` so it wraps the entire app.

---

## 8) Quick Revision Cheatsheet

- **Static page**: `app/route/page.js` → `/route`
- **Dynamic page**: `app/users/[userId]/page.js` → `/users/:userId` → `params.userId`
- **Nested dynamic**: `app/a/[x]/b/[y]/page.js` → `/a/:x/b/:y` → `params.x`, `params.y`
- **Catch‑all**: `app/docs/[...parts]/page.js` → `/docs/a/b` → `params.parts` as array
- **Optional catch‑all**: `app/docs/[[...parts]]/page.js` → `/docs` or deeper
- **Root layout**: `app/layout.js` returns `<html><body>{children}</body></html>`
- **Section layout**: `app/section/layout.js` wraps only `app/section/*`
- **Links**: `import Link from "next/link"; <Link href="/path">Go</Link>`

---

## 9) Scripts

- `npm run dev` – start dev server (Turbopack)
- `npm run build` – build for production
- `npm run start` – run production server

---

## 10) Notes

- The sample components are server components by default. Access `params` via function props in `page.js`.
- For production apps, consider adding metadata files, error/loading UI, and route handlers as needed.
