import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-xl bg-panel p-10 text-center shadow-card">
      <h1 className="mb-2 text-xl font-semibold text-ink">Page not found</h1>
      <p className="mb-4 text-sm text-muted">That page doesn't exist.</p>
      <Link href="/" className="font-medium text-accent hover:underline">
        Back to Students
      </Link>
    </div>
  );
}
