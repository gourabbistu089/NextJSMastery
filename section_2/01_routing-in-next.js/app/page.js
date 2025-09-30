import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Home Page</h1>
      <Link className=" text-blue-700 underline italic " href="/about">About</Link>
      <Link className=" text-blue-700 underline italic " href="/services">Services</Link>
    </div>
  );
}
