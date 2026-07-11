"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useRfq } from "@/lib/rfq-context";
import { categories } from "@/data/categories";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/products", label: "Products" },
  { href: "/tools", label: "Tools" },
  { href: "/industries", label: "Industries" },
  { href: "/quality", label: "Quality" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
] as const;

export default function Header() {
  const { count } = useRfq();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-sm">
      {/* utility bar */}
      <div className="hairline-b hidden md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <p className="spec-label">
            ISO 9001:2015 · ISO/IEC 17025 NABL · Exporting to{" "}
            {SITE.exportCountries} countries
          </p>
          <a href={`mailto:${SITE.email}`} className="spec-label link-meniscus">
            {SITE.email}
          </a>
        </div>
      </div>

      {/* main bar */}
      <div className="hairline-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="group flex items-baseline gap-2">
            <span className="text-xl font-semibold tracking-[-0.02em]">
              VITREON
              <span className="text-flame transition-colors group-hover:text-flame-deep">
                .
              </span>
            </span>
            <span className="spec-label hidden lg:inline">
              Scientific Glassworks
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((item) =>
              item.label === "Products" ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`link-meniscus text-sm ${
                      pathname.startsWith("/products")
                        ? "text-flame"
                        : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    Products
                  </Link>
                  {productsOpen && (
                    <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4">
                      <div className="grid grid-cols-2 gap-x-8 border border-hairline-dark bg-white p-6 shadow-[0_24px_60px_-24px_rgba(16,21,27,0.25)]">
                        {categories.map((c, i) => (
                          <Link
                            key={c.slug}
                            href={`/products/${c.slug}`}
                            className="group/cat flex items-baseline gap-3 border-b border-hairline py-2.5 text-sm text-ink-soft hover:text-flame"
                          >
                            <span className="font-mono text-[0.65rem] text-ink-faint group-hover/cat:text-flame">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {c.name}
                          </Link>
                        ))}
                        <Link
                          href="/products"
                          className="col-span-2 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-flame link-meniscus w-fit"
                        >
                          View full catalogue →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`link-meniscus text-sm ${
                    pathname.startsWith(item.href)
                      ? "text-flame"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/rfq" className="btn btn--flame btn--sm">
              Quote list
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1 font-mono text-[0.65rem]">
                {count}
              </span>
            </Link>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 border border-hairline-dark md:hidden"
            >
              <span
                className={`h-px w-4 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-4 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="hairline-b bg-white md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-hairline py-3 text-sm text-ink-soft"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="py-3 text-sm text-flame">
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
