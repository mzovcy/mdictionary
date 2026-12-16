import Link from "next/link";
import Logo from "./Logo";
import Footer from "./Footer";
import { LEGAL, PRODUCT_NAME } from "../_lib/site";

const PAGES = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/licenses", label: "Licenses" },
  { href: "/sources", label: "Sources" },
  { href: "/delete-account", label: "Delete account" },
];

/** Shared shell for the legal / info pages: brand mark home, title block, readable prose, footer. */
export default function LegalPage({
  eyebrow,
  title,
  intro,
  current,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Route of this page, highlighted in the page switcher. */
  current: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="fixed left-6 top-6 z-50 sm:left-12">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-full border border-snow/10 bg-forest/80 py-1.5 pl-1.5 pr-4 text-sm font-semibold tracking-tight backdrop-blur transition-colors hover:border-mint/40"
        >
          <Logo />
          {PRODUCT_NAME}
        </Link>
      </div>

      <main className="relative flex-1 overflow-hidden px-6 pb-24 pt-32 sm:px-12">
        {/* Same decorative circle as the landing intro. */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-[30vmax] -top-[45vmax] h-[80vmax] w-[80vmax] rounded-full bg-[#134535]"
        />

        <div className="relative mx-auto w-full max-w-3xl">
          <Link href="/" className="text-sm text-snow/60 transition-colors hover:text-mint">
            ← Back to {PRODUCT_NAME}
          </Link>

          <span className="mt-10 block w-fit rounded-full bg-lavender px-5 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-lavender-ink">
            {eyebrow}
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
            {title}
          </h1>
          {intro && <div className="mt-8 max-w-2xl text-lg font-light text-snow/75">{intro}</div>}
          <p className="mt-6 text-sm text-snow/45">Effective {LEGAL.effectiveDate}</p>

          <nav aria-label="Legal pages" className="mt-10 flex flex-wrap gap-2">
            {PAGES.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                aria-current={p.href === current ? "page" : undefined}
                className="rounded-full border border-snow/15 px-4 py-1.5 text-sm text-snow/70 transition-colors hover:border-mint/50 hover:text-mint aria-[current=page]:border-mint aria-[current=page]:bg-mint aria-[current=page]:text-forest-deep"
              >
                {p.label}
              </Link>
            ))}
          </nav>

          <article className="legal mt-14 rounded-3xl border border-snow/10 bg-forest-2/60 p-6 sm:p-10">
            {children}
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
