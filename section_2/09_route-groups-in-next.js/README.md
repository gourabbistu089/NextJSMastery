
# 📘 Next.js Route Groups (App Router)

## 🔹 Definition (Interview Friendly)
- Route Groups in Next.js allow you to **organize routes into folders** without affecting the **URL path**.  
- They are created using **parentheses `( )`** around a folder name.  
- Useful for **code organization** and **separating layouts**.

---

## 🔹 Why Use Route Groups?
1. Organize routes in large apps.
2. Apply different `layout.js` for different sections.
3. Keep clean and simple URLs.

---

## 🔹 Example Folder Structure
```plaintext
app/
 ┣ (application)/
 ┃ ┣ blogs/page.js     → /blogs
 ┃ ┣ files/page.js     → /files
 ┃ ┗ layout.js         → Layout only for application routes
 ┣ (marketing)/
 ┃ ┣ about/page.js     → /about
 ┃ ┣ services/page.js  → /services
 ┃ ┗ layout.js         → Layout only for marketing routes
 ┣ layout.js            → Root layout for entire app

---

## 🔹 How it Works

* `(application)/blogs/page.js` → URL: `/blogs`
* `(marketing)/about/page.js` → URL: `/about`
* `layout.js` inside `(application)` applies **only** to `/blogs`, `/files`, etc.
* `layout.js` inside `(marketing)` applies **only** to `/about`, `/services`.

👉 The folder name `(application)` or `(marketing)` **does not appear in the URL**.

---

## 🔹 Example Code

### `app/(application)/layout.js`

```jsx
export default function ApplicationLayout({ children }) {
  return (
    <div>
      <h2>📂 Application Section</h2>
      <main>{children}</main>
    </div>
  )
}
```

### `app/(marketing)/layout.js`

```jsx
export default function MarketingLayout({ children }) {
  return (
    <div>
      <h2>📢 Marketing Section</h2>
      <main>{children}</main>
    </div>
  )
}
```

### `app/(application)/blogs/page.js`

```jsx
export default function BlogsPage() {
  return <h1>📝 Blogs Page</h1>;
}
```

➡ URL: `/blogs`
➡ Wrapped inside **Application Layout**.

---

## 🔹 Key Points to Remember

* `( )` folders = **do not affect URL**.
* Use them for **organization + layouts**.
* Each group can have its **own `layout.js`**.
* The root `layout.js` applies to everything.

---

✅ **Quick Revision**

* `(group)` → invisible in URL.
* Useful for **organization** & **separate layouts**.
* Example: `(marketing)/about/page.js` → `/about`.

```

---

Would you like me to also **add diagrams (folder tree + URL mapping)** inside the `.md` file for more visual clarity?
```
