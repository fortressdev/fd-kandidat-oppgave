import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex max-w-lg flex-col gap-3">
      <h1 className="font-semibold text-3xl tracking-tight">Not found</h1>
      <p className="text-(--brand-muted) text-sm">
        That campaign is not in the static seed data. Once you persist
        campaigns in app state, this page should read from there.
      </p>
      <Link className="text-sm" href="/">
        Back to campaigns
      </Link>
    </div>
  );
}
