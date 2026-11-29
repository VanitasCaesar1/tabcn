import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-24 text-center outline-hidden sm:px-6"
    >
      <p className="font-mono text-muted text-sm">404</p>
      <h1 className="display mt-3 text-[44px]">No tab bar here</h1>
      <p className="mt-2 max-w-sm text-pretty text-muted text-sm">
        The page you followed doesn&rsquo;t exist. Every design is listed on the designs page.
      </p>
      <Link href="/designs/" className="btn mt-8" data-variant="ink">
        See all designs
      </Link>
    </main>
  );
}
