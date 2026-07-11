import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/data/industries";
import { getCategory } from "@/data/categories";
import { productsInCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return { title: ind.name, description: ind.headline };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const picks = ind.recommendedCategories
    .flatMap((c) => productsInCategory(c).filter((p) => p.featured))
    .slice(0, 4);
  const fallback =
    picks.length >= 4
      ? picks
      : [
          ...picks,
          ...ind.recommendedCategories
            .flatMap((c) => productsInCategory(c))
            .filter((p) => !picks.includes(p))
            .slice(0, 4 - picks.length),
        ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <nav className="spec-label">
        <Link href="/industries" className="link-meniscus">
          Industries
        </Link>{" "}
        / {ind.name}
      </nav>
      <h1 className="display-tight mt-6 max-w-3xl text-4xl font-semibold md:text-6xl">
        {ind.name}
      </h1>
      <p className="font-serif-it mt-4 text-2xl text-flame">{ind.headline}</p>
      <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
        {ind.description}
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="spec-label">What this programme includes</p>
          <ul className="mt-4 space-y-3">
            {ind.needs.map((n, i) => (
              <li key={n} className="flex gap-4 border-b border-hairline pb-3">
                <span className="font-mono text-[0.75rem] text-flame">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.95rem] text-ink-soft">{n}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-5">
          <figure className="border-l-2 border-flame bg-flame-wash p-7">
            <p className="spec-label spec-label--flame">Proof, not promises</p>
            <blockquote className="font-serif-it mt-3 text-xl leading-relaxed">
              {ind.proof}
            </blockquote>
          </figure>
          <Link href="/rfq" className="btn btn--flame mt-6 w-full justify-center">
            Discuss your requirement
          </Link>
        </div>
      </div>

      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-semibold">
            Where {ind.name.toLowerCase()} labs usually start
          </h2>
          <div className="flex gap-4">
            {ind.recommendedCategories.map((c) => {
              const cat = getCategory(c);
              return cat ? (
                <Link
                  key={c}
                  href={`/products/${c}`}
                  className="link-meniscus font-mono text-[0.7rem] uppercase tracking-[0.1em] text-flame"
                >
                  {cat.name} →
                </Link>
              ) : null;
            })}
          </div>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {fallback.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
