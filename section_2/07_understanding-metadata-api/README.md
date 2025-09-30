# **Next.js Metadata API – Complete Guide**

## **1. Definition**

The **Metadata API** in Next.js is used to define **page-specific metadata** like:

* `title`
* `description`
* `keywords`
* `robots`
* `open graph` and `twitter` metadata

It improves **SEO**, **social media sharing**, and **dynamic page rendering**.

---

## **2. Key Features**

* **Static Metadata:** Predefined for a page.
* **Dynamic Metadata:** Generated at runtime using `generateMetadata`.
* Works seamlessly with the **app directory (`app/`)** structure.
* Automatically updates the **HTML `<head>`** tags.
* Supports **Open Graph** and **Twitter Cards** for better social media sharing.

---

## **3. Where to Use**

* `app/page.js` – Home page
* `app/blog/[id]/page.js` – Dynamic blog pages
* `app/dashboard/page.js` – Admin dashboards

---

## **4. How to Implement**

### **Static Metadata**

```javascript
// app/page.js
export const metadata = {
  title: "Home Page",
  description: "Welcome to my Next.js site",
  keywords: ["Next.js", "SEO", "Meta Tags"],
};
```

**Explanation:**

* `title` → `<title>` tag
* `description` → `<meta name="description">`
* `keywords` → `<meta name="keywords">`

---

### **Dynamic Metadata**

```javascript
// app/blog/[id]/page.js
export async function generateMetadata({ params }) {
  const blog = await fetch(`https://api.example.com/blog/${params.id}`).then(res => res.json());
  return {
    title: blog.title,
    description: blog.summary,
    openGraph: {
      title: blog.title,
      description: blog.summary,
      url: `https://example.com/blog/${params.id}`,
      images: [{ url: blog.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.summary,
    },
  };
}
```

**Explanation:**

* `generateMetadata` is **async**, useful for fetching data.
* Metadata is **dynamic**, changing per blog post.

---

## **5. Common Metadata Properties**

| Property      | Purpose                                        |
| ------------- | ---------------------------------------------- |
| `title`       | Page title (`<title>`)                         |
| `description` | Meta description (`<meta name="description">`) |
| `keywords`    | SEO keywords                                   |
| `robots`      | Search engine instructions (`index, nofollow`) |
| `authors`     | Page authors                                   |
| `openGraph`   | OG tags for social sharing                     |
| `twitter`     | Twitter card metadata                          |

---

## **6. Why Metadata API is Important**

1. Improves **SEO ranking**.
2. Enhances **social media previews**.
3. Allows **dynamic metadata** for each page or blog post.
4. Works with **Next.js 13+ App Router**.

---

## **7. Best Practices**

* Use `metadata` for **static pages**.
* Use `generateMetadata` for **dynamic pages**.
* Always provide **Open Graph** and **Twitter metadata** for social media sharing.
* Keep `description` concise (50–160 characters) for SEO.

---

## **8. Sample Folder Structure**

```
app/
  page.js           // Home page with static metadata
  blog/
    [id]/page.js    // Dynamic blog page with generateMetadata
  dashboard/page.js // Admin dashboard
```

---

## **9. Interview Questions & Answers**

**Q1. What is Metadata API in Next.js?**
**A:** Metadata API allows you to define **page-specific metadata** (title, description, keywords, open graph, etc.) to improve **SEO and social sharing**.

**Q2. What is the difference between `metadata` and `generateMetadata`?**
**A:**

* `metadata` → static, predefined metadata.
* `generateMetadata` → dynamic, async, can fetch data and generate metadata per page.

**Q3. Where is Metadata API used?**
**A:** Inside the **app directory** in Next.js 13+ for pages like `app/page.js` or dynamic routes like `app/blog/[id]/page.js`.

**Q4. How do you implement dynamic Open Graph tags?**
**A:** Use `generateMetadata` to fetch page data and return an `openGraph` object with title, description, image, and URL.

**Q5. Why is Metadata API important for SEO?**
**A:** It ensures that each page has **unique and relevant metadata**, improving search engine ranking and social media previews.

**Q6. Can you use Metadata API in the `pages/` directory?**
**A:** No, Metadata API is meant for the **app directory** in Next.js 13+.

**Q7. Give an example of Twitter card metadata.**

```javascript
twitter: {
  card: "summary_large_image",
  title: "Page Title",
  description: "Page description",
}
```

---

This structure covers **concept, examples, properties, best practices, and interview Q&A** in a single organized way.

---
