import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-32">
      <p className="label mb-6">404 / Not found</p>
      <h1 className="display text-5xl md:text-7xl">This path isn&apos;t on the map.</h1>
      <p className="mt-6 max-w-lg text-lg text-slate-600">The page may have moved. Use the navigation, or start from one of these.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn-primary">Overview</Link>
        <Link href="/resources" className="btn-secondary">Knowledge Hub</Link>
      </div>
    </div>
  );
}
