import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-screen flex-col items-start justify-center gap-6">
      <p className="eyebrow">404</p>
      <h1 className="h-display text-5xl">This page is in the dark.</h1>
      <Link href="/" className="btn btn-dark">Back to the homepage</Link>
    </main>
  );
}
