
# 🚀 Nested Routing in Next.js (App Router)

This project demonstrates **nested routes** in Next.js using the **App Router** (`app/` directory).

---

## 📂 Project Structure

```
app
 ┣ about
 ┃ ┗ page.js
 ┣ services
 ┃ ┣ seo
 ┃ ┃ ┗ page.js
 ┃ ┣ web-dev
 ┃ ┃ ┗ page.js
 ┃ ┣ layout.js
 ┃ ┗ page.js
```

---

## 🌐 Routes Explained

### 1. **About Page**

* File: `app/about/page.js`
* URL:

  ```
  http://localhost:3000/about
  ```

---

### 2. **Services Page**

* File: `app/services/page.js`
* URL:

  ```
  http://localhost:3000/services
  ```

---

### 3. **Nested: SEO Service**

* File: `app/services/seo/page.js`
* URL:

  ```
  http://localhost:3000/services/seo
  ```

---

### 4. **Nested: Web Development Service**

* File: `app/services/web-dev/page.js`
* URL:

  ```
  http://localhost:3000/services/web-dev
  ```

---

## 📑 Layouts in Nested Routes

* `app/services/layout.js`

  * This acts as a **shared layout** for all routes under `/services`.
  * Example: Header, sidebar, or navigation specific to services pages can be added here.

**Flow Example**

* Visit `/services/seo` → It will render:

  1. `layout.js` (services layout)
  2. `seo/page.js` (specific page content)

---

## ⚡ Key Points

* Each folder inside `app/` automatically becomes a **route segment**.
* `page.js` → defines the UI for that route.
* `layout.js` → defines persistent UI across nested routes.
* You can keep nesting as deep as you want.

---

✅ With this setup:

* `/about` → renders About page.
* `/services` → renders Services main page.
* `/services/seo` → renders SEO page.
* `/services/web-dev` → renders Web Development page.

---


