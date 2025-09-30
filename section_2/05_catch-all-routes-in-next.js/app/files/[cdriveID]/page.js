
export default async function File({ params }) {
  const {  cdriveID } = await params;
  console.log("kkkk", cdriveID);
  return (
    <h1>
      This is C Drive ID: <i>/{cdriveID}</i>
    </h1>
  );
}
