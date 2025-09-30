export default async function File({ params }) {
  const { filePath } = await params;
  console.log("filePath", filePath);
  return (
    <h1>
      File <i>/{filePath?.join("/")}</i>
    </h1>
  );
}
