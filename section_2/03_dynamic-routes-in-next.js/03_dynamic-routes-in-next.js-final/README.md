
---

# 🚀 Nested Dynamic Routes in Next.js (Revision + Interview Notes)

### 📌 Definition

A **nested dynamic route** in Next.js is when you have a **dynamic segment (`[param]`) inside another dynamic segment**.
It lets you create **hierarchical URLs** that include multiple parameters, like `/blogs/[blogID]/comments/[commentID]`.

---

### 📌 Why It’s Used

* To represent **relationships** (e.g., blog → comments).
* To fetch/render data based on **multiple levels of identifiers**.
* Keeps URLs **clean, semantic, and SEO-friendly**.

---

### 📌 Folder Structure (Example)

```
app/
 └── blogs/
      └── [blogID]/
           └── comments/
                └── [commentID]/
                     page.js
```

➡️ This corresponds to a route like:

```
/blogs/123/comments/456
```

Where:

* `blogID = 123`
* `commentID = 456`

---

### 📌 Example (JavaScript)

#### `app/blogs/[blogID]/comments/[commentID]/page.js`

```javascript
export default async function CommentPage({ params }) {
  const { blogID, commentID } = await params; // in Next.js 15, params is a Promise

  // Example: fetch data (pseudo-code)
  const comment = await getComment(blogID, commentID);

  return (
    <div>
      <h2>Blog ID: {blogID}</h2>
      <h3>Comment ID: {commentID}</h3>
      <p>{comment.text}</p>
    </div>
  );
}
```

---

### 📌 How Params Work

* In **server components** → use `params` (must `await` in Next.js 15).
* In **client components** → use the `useParams()` hook.

```javascript
"use client";
import { useParams } from "next/navigation";

export default function CommentClient() {
  const { blogID, commentID } = useParams();
  return <p>Comment {commentID} on Blog {blogID}</p>;
}
```

---

### 📌 Interview Angle (Q&A)

**Q1. What is a nested dynamic route in Next.js?**
➡️ It’s when a dynamic segment `[param]` exists inside another dynamic segment, creating multi-level routes like `/blogs/[blogID]/comments/[commentID]`.

**Q2. How do you access dynamic params in Next.js 15?**
➡️ In server components: `const { blogID, commentID } = await params;`
➡️ In client components: `const { blogID, commentID } = useParams();`.

**Q3. Why use nested dynamic routes?**
➡️ To model hierarchical data (blogs → posts → comments) with clean, semantic URLs.

**Q4. How do you pre-render nested dynamic routes?**
➡️ Use `generateStaticParams()` at each dynamic level to supply values for `blogID` and `commentID`.

---

### 📌 Quick Analogy

Think of it like **folders inside folders**:

* A `blog` contains `comments`.
* To reach a specific comment, you must know both the `blogID` and `commentID`.

That’s exactly what a nested dynamic route expresses.

---

