

# 📘 Routing in Next.js (Using Your Folder Structure)

Your project structure:

```
01_routing-in-next.js/
 └── app/
      ├── about/
      │    └── page.js        → /about
      ├── services/
      │    └── page.js        → /services
      ├── globals.css         → Global styles
      ├── layout.js           → Root layout (wraps all pages)
      └── page.js             → /
```

---

## 1. Root Route

* `app/page.js` → This is the **homepage** (`/`).
  Example:

```jsx
export default function Home() {
  return <h1>Welcome to Home Page</h1>;
}
```

---

## 2. Nested Routes

* `app/about/page.js` → This maps to `/about`.
* `app/services/page.js` → This maps to `/services`.

👉 **Rule:** Every folder containing a `page.js` becomes a **new route**.

---

## 3. Layout

* `app/layout.js` → This is the **root layout**.
* It **wraps all routes** (`/`, `/about`, `/services`).
* Good place for **Header, Footer, Nav**.

Example:

```jsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <header>Navbar</header>
        {children}
        <footer>Footer</footer>
      </body>
    </html>
  );
}
```

---

## 4. Global Styles

* `app/globals.css` → Applies CSS to **entire app**.
* Imported automatically in `layout.js`.

---

## 5. How Routing Works (Key Points)

* **File-based routing** → folder = path.
* **`page.js`** → entry point for each route.
* **`layout.js`** → shared wrapper for nested routes.
* **`globals.css`** → app-wide styles.

---

## 6. Interview Quick Recap

❓ *How is routing handled in Next.js?*
👉 Through the **file-system** inside the `app` (or `pages`) directory.

❓ *Why don’t we need React Router?*
👉 Next.js automatically maps files/folders to routes.

❓ *What is the purpose of `layout.js`?*
👉 To define a **shared UI structure** (header/footer/sidebar).

❓ *What if we want `/about` and `/services` routes?*
👉 Just create folders with `page.js` inside them (`app/about/page.js`, `app/services/page.js`).

---

✅ This matches exactly with your project screenshot → so you can **revise quickly** before interviews.

