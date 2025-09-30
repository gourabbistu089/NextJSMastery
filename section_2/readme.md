


# 📘 Next.js Routing (Interview + Revision Notes)

## 1. What is Routing in Next.js?

Routing in Next.js is **file-system based**.

* The **`app` or `pages` directory** automatically becomes the routing layer.
* The **folder and file names = route paths**.
* No need for external routers (like React Router).

👉 **Interview Definition:**
*"Next.js uses a file-system-based router where the folder and file names inside `app/` (or `pages/` in older versions) automatically map to routes in your application."*

---

## 2. Folder Structure Example

```
my-app/
 └── app/
      ├── page.js          →  /
      ├── about/
      │    └── page.js     →  /about
      ├── contact/
      │    └── page.js     →  /contact
      ├── blog/
      │    ├── page.js     →  /blog
      │    └── [id]/
      │         └── page.js → /blog/123 (Dynamic Route)
      └── layout.js        →  Wraps all child routes
```

---

## 3. Types of Routes in Next.js

### ✅ Static Routes

* Direct file/folder mapping.
  Example:
  `app/about/page.js` → `/about`

---

### ✅ Nested Routes

* Create folders inside folders.
  Example:

```
app/dashboard/settings/page.js → /dashboard/settings
```

---

### ✅ Dynamic Routes

* Use square brackets `[ ]`.
  Example:

```
app/blog/[id]/page.js → /blog/1 , /blog/2
```

Code Example:

```jsx
export default function Blog({ params }) {
  return <h1>Blog ID: {params.id}</h1>;
}
```

---

### ✅ Catch-all Routes

* Use `[...slug]` for multiple segments.
  Example:

```
app/docs/[...slug]/page.js → /docs/a/b/c
```

---

### ✅ Route Groups

* Use `( )` to group folders **without affecting URL**.
  Example:

```
app/(marketing)/about/page.js → /about
app/(dashboard)/settings/page.js → /settings
```

---

### ✅ Private Folders

* Prefix with `_` (like `_components`) → not treated as a route.
  Example:

```
app/_components/Header.js  (not a route, only for reuse)
```

---

## 4. Special Files in Routing

* **`page.js`** → Defines UI for the route.
* **`layout.js`** → Defines shared layout for child routes.
* **`loading.js`** → Loading state for route.
* **`error.js`** → Error UI for route.
* **`not-found.js`** → Custom 404 for route.

---

## 5. Key Interview FAQs

❓ *Why doesn’t Next.js need React Router?*
👉 Because routing is **built-in and file-based**.

❓ *Difference between dynamic `[id]` and catch-all `[...slug]`?*
👉 `[id]` → matches one segment (`/blog/123`)
👉 `[...slug]` → matches multiple (`/docs/a/b/c`)

❓ *What is the use of route groups `( )`?*
👉 Organize routes without changing the URL structure.

❓ *Why use `_components` folder?*
👉 To store reusable files without making them routes.

---

✅ With this, you’ll be able to quickly revise + answer interview questions confidently.

---

