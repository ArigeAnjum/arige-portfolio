import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="font-display text-7xl font-bold text-gradient">404</p>
        <h1 className="mt-3 text-xl font-semibold">This page doesn&apos;t exist.</h1>
        <Link href="/" className="btn btn-primary mt-6">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
