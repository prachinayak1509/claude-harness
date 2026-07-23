import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="font-body max-w-2xl mx-auto px-4 py-20 text-center">
      <h1 className="text-3xl font-bold mb-4">Page not found</h1>
      <p className="text-[var(--color-brown)]/70 mb-6">
        That page doesn't exist. Let's get you back to something tasty.
      </p>
      <Link to="/" className="px-5 py-3 rounded-md bg-[var(--color-terracotta)] text-white font-semibold">
        Back to Home
      </Link>
    </main>
  );
}
