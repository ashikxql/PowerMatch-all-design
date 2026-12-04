import Link from "next/link";
export default function NotFound() {
  return (
    <main>
      <h1>Project not found</h1>
      <Link className="back" href="/">‹ All projects</Link>
    </main>
  );
}
