export default async function Comment({ params }) {
  const paramsObj = await params;
  console.log("paramsObj", paramsObj);
  const { blogID, commentID } = paramsObj;
  console.log(paramsObj);
  return (
    <div>
      Comment No. <i>{commentID}</i> on <b>{blogID}</b> page
    </div>
  );
}
