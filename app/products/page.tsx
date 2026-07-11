import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/categories";
import { products, productsInCategory } from "@/data/products";
import TechnicalDrawing from "@/components/TechnicalDrawing";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "12 families, 70+ product lines, 3,200 SKUs of laboratory glassware, plasticware, quartz, porcelain and instruments.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="spec-label spec-label--flame">Catalogue</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        {products.length} product lines,{" "}
        <em className="font-serif-it">one tolerance culture.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Every line below expands into capacities, classes and joint sizes —
        3,200 SKUs in all. Specifications are stated against the governing
        standard, and anything serialised can be verified online.
      </p>

      <div className="mt-14 space-y-16">
        {categories.map((c, i) => {
          const items = productsInCategory(c.slug);
          return (
            <Reveal key={c.slug}>
              <section id={c.slug} className="scroll-mt-28">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[0.7rem] text-flame">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-2xl font-semibold md:text-3xl">
                      {c.name}
                    </h2>
                  </div>
                  <Link
                    href={`/products/${c.slug}`}
                    className="link-meniscus font-mono text-[0.7rem] uppercase tracking-[0.12em] text-flame"
                  >
                    Category page →
                  </Link>
                </div>
                <div className="mt-6 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.category}/${p.slug}`}
                      className="group flex items-center gap-5 bg-white p-5 transition-colors hover:bg-flame-wash"
                    >
                      <div className="h-16 w-12 shrink-0 text-ink-soft transition-colors group-hover:text-flame">
                        <TechnicalDrawing
                          kind={p.drawing}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="spec-label">{p.sku}</p>
                        <h3 className="mt-0.5 truncate text-[0.9rem] font-medium">
                          {p.name}
                        </h3>
                        <p className="mt-0.5 truncate text-[0.75rem] text-ink-faint">
                          {p.blurb}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
