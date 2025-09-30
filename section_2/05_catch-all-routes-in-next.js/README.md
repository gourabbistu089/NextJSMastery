

# 📘 Catch-all Routes in Next.js

## 1. What is a Catch-all Route?

A **catch-all route** lets you match **multiple URL segments** with one file.

* Syntax → `[...slug]`
* It captures everything in the path after that folder.

👉 Example:

```
app/blog/[...slug]/page.js
```

Matches:

* `/blog/a`
* `/blog/a/b`
* `/blog/a/b/c`
  … and so on.

---

## 2. Example Code

### File: `app/blog/[...slug]/page.js`

```jsx
export default function Blog({ params }) {
  return (
    <div>
      <h1>Blog Catch-all Route</h1>
      <p>Slug: {params.slug.join(" / ")}</p>
    </div>
  );
}
```

👉 If user visits `/blog/nextjs/routing`
Output:

```
Slug: nextjs / routing
```

---

## 3. Optional Catch-all Route

* Syntax → `[[...slug]]` (double brackets).
* Difference: It **also matches empty path**.

Example:

```
app/docs/[[...slug]]/page.js
```

Matches:

* `/docs`
* `/docs/intro`
* `/docs/intro/installation`

---

## 4. Folder Structure Example

```
app/
 ├── blog/
 │    ├── page.js           → /blog
 │    └── [...slug]/
 │         └── page.js      → /blog/a/b/c
```

---

## 5. Interview Quick Recap

❓ *When do you use `[...slug]`?*
👉 When you don’t know how many segments the route will have (e.g., docs, categories).

❓ *Difference between `[id]` and `[...slug]`?*
👉 `[id]` = 1 segment only (e.g., `/blog/1`)
👉 `[...slug]` = multiple segments (e.g., `/blog/2025/jan/nextjs`).

❓ *When to use `[[...slug]]`?*
👉 When you also want to handle the **base route without params**.

---

⚡ With this, you’ve covered **Catch-all routes** fully.

