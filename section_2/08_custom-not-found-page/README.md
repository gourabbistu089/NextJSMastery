
---

# **Next.js 404 / Not Found Page**

## **1. Definition**

In Next.js, a **Not Found Page** (404 page) is displayed when a user navigates to a **non-existent route**.
It improves **user experience** and helps with **SEO**.

---

## **2. Key Features**

* Customizable per project.
* Works with **static and dynamic routes**.
* Can include **links back to home**, search bars, or other UI elements.
* Integrated with Next.js **App Router** (`app/`) and **Pages Router** (`pages/`).

---

## **3. Implementation in App Router (`app/`)**

### **Static 404 Page**

```javascript
// app/not-found.js
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl mt-4">Oops! Page not found.</p>
      <a href="/" className="mt-6 text-blue-500 underline">Go Back Home</a>
    </div>
  );
}
```

**Explanation:**

* Any **undefined route** will automatically render this component.
* File name must be **`not-found.js`** inside `app/` directory.

---

### **Dynamic Not Found Example**

```javascript
// app/blog/[id]/page.js
export default async function BlogPage({ params }) {
  const blog = await fetchBlog(params.id);
  if (!blog) {
    return <NotFound />; // Show Not Found component
  }
  return <div>{blog.title}</div>;
}
```

**Explanation:**

* For dynamic routes, you can **return the `NotFound` component** if data does not exist.

---

## **4. Implementation in Pages Router (`pages/`)**

```javascript
// pages/404.js
export default function Custom404() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-4">This page does not exist.</p>
      <a href="/" className="mt-6 text-blue-600 underline">Back to Home</a>
    </div>
  );
}
```

**Explanation:**

* Next.js automatically serves this page for **unknown routes**.

---

## **5. Best Practices**

* Include a **friendly message** for users.
* Provide **navigation links** to home or main sections.
* Use **consistent styling** with your website.
* For dynamic pages, always check for **invalid IDs** and render 404 if data is missing.

---

## **6. Interview Questions & Answers**

**Q1. How do you create a 404 page in Next.js?**
**A:**

* **Pages Router:** Create `pages/404.js`.
* **App Router:** Create `app/not-found.js`.

**Q2. How does Next.js handle unknown routes?**
**A:** Automatically renders the 404 page if a user navigates to a route that does not exist.

**Q3. Can you show 404 dynamically in a dynamic route?**
**A:** Yes, in dynamic pages, check if the data exists; if not, return the `NotFound` component.

**Q4. Can you customize the 404 page?**
**A:** Yes, you can add **custom styling, images, animations, or links** to guide the user.

**Q5. Difference between 404 in App Router vs Pages Router?**
**A:**

* **Pages Router:** `pages/404.js`
* **App Router:** `app/not-found.js`
* App Router supports **component-based dynamic 404** in nested routes.

---

## **7. Sample Folder Structure**

```
app/
  page.js           // Home page
  blog/
    [id]/page.js    // Blog page
  not-found.js      // Custom 404 page
pages/
  404.js            // Custom 404 page (if using Pages Router)
```

---

✅ This structure covers **definition, implementation, best practices, dynamic handling, and interview Q&A** for Next.js 404 pages.

---

If you want, I can **make a one-page revision sheet** for **Next.js Not Found Page** with **App & Pages Router examples + Q&A**, so you can **memorize it for interviews quickly**.

