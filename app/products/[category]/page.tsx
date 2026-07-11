import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { productsInCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import TechnicalDrawing from "@/components/TechnicalDrawing";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return { title: cat.name, description: cat.description };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const items = productsInCategory(cat.slug);
  const idx = categories.findIndex((c) => c.slug === cat.slug);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <nav className="spec-label">
        <Link href="/products" className="link-meniscus">
          Catalogue
        </Link>{" "}
        / {cat.name}
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8">
          <p className="spec-label spec-label--flame">
            Family {String(idx + 1).padStart(2, "0")} / 12
          </p>
          <h1 className="display-tight mt-3 text-4xl font-semibold md:text-6xl">
            {cat.name}
          </h1>
          <p className="font-serif-it mt-4 text-xl text-flame">
            {cat.tagline}
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            {cat.description}
          </p>
        </div>
        <div className="hidden justify-center text-ink md:col-span-4 md:flex">
          <div className="h-56 w-44">
            <TechnicalDrawing
              kind={cat.drawing}
              animate
              className="h-full w-full"
              strokeWidth={1.1}
            />
          </div>
        </div>
      </div>

      <div className="tick-strip mt-10 w-full" />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-white p-8">
        <div>
          <h2 className="text-xl font-medium">
            Need a size or pattern that isn&rsquo;t listed?
          </h2>
          <p className="mt-1 text-sm text-ink-faint">
            Our fabrication shop builds custom apparatus to drawing in 15
            working days.
          </p>
        </div>
        <Link href="/contact" className="btn btn--flame">
          Ask for a custom quote
        </Link>
      </div>
    </div>
  );
}
