export default async function Blog({ params }) {
  // console.log(params);
  const { blogID } = await params;
  return <div>Blog {blogID}</div>;
}
