import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory } from "@/data/categories";
import { getProduct, products, productsInCategory } from "@/data/products";
import AddToRfq from "@/components/AddToRfq";
import ProductAnatomy from "@/components/ProductAnatomy";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} (${p.sku})`,
    description: `${p.blurb} ${p.standards.join(", ")}. ${p.material}.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const product = getProduct(slug);
  const cat = getCategory(category);
  if (!product || !cat || product.category !== category) notFound();

  const hasTolerance = product.variants.some((v) => v.tolerance);
  const hasJoint = product.variants.some((v) => v.joint);
  const hasGraduation = product.variants.some((v) => v.graduation);
  const hasClass = product.variants.some((v) => v.cls);

  const related = productsInCategory(category)
    .filter((p) => p.slug !== slug)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <nav className="spec-label">
        <Link href="/products" className="link-meniscus">
          Catalogue
        </Link>{" "}
        /{" "}
        <Link href={`/products/${cat.slug}`} className="link-meniscus">
          {cat.name}
        </Link>{" "}
        / {product.sku}
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        {/* anatomy viewer */}
        <div className="lg:col-span-4">
          <div className="sticky top-32">
            <ProductAnatomy kind={product.drawing} name={product.name} />
          </div>
        </div>

        {/* details */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="spec-label">{product.sku}</span>
            {product.certifiable && (
              <span className="border border-flame/30 bg-flame-wash px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-flame">
                Serialised · verify online
              </span>
            )}
          </div>
          <h1 className="display-tight mt-3 text-3xl font-semibold md:text-5xl">
            {product.name}
          </h1>
          <p className="font-serif-it mt-3 text-xl text-flame">
            {product.blurb}
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            {product.description}
          </p>

          {/* standards + material */}
          <div className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-y border-hairline py-5">
            <div>
              <p className="spec-label">Material</p>
              <p className="mt-1 text-sm">{product.material}</p>
            </div>
            <div>
              <p className="spec-label">Complies with</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {product.standards.map((s) => (
                  <span
                    key={s}
                    className="border border-hairline-dark px-2 py-0.5 font-mono text-[0.7rem]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* variants */}
          <h2 className="mt-9 text-lg font-medium">
            Ordering information{" "}
            <span className="spec-label ml-2">
              {product.variants.length} variants
            </span>
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Cat. no.</th>
                  <th>Capacity / size</th>
                  {hasClass && <th>Class</th>}
                  {hasTolerance && <th>Tolerance</th>}
                  {hasGraduation && <th>Graduation</th>}
                  {hasJoint && <th>Joint</th>}
                  <th>Pack</th>
                </tr>
              </thead>
              <tbody>
                {product.variants.map((v) => (
                  <tr key={v.code}>
                    <td>{v.code}</td>
                    <td>{v.capacity}</td>
                    {hasClass && <td>{v.cls ?? "—"}</td>}
                    {hasTolerance && <td>{v.tolerance ?? "—"}</td>}
                    {hasGraduation && <td>{v.graduation ?? "—"}</td>}
                    {hasJoint && <td>{v.joint ?? "—"}</td>}
                    <td>{v.pack}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* features + RFQ */}
          <div className="mt-9 grid gap-8 md:grid-cols-2">
            <div>
              <p className="spec-label">Why this one</p>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.9rem] text-ink-soft">
                    <span className="mt-2 block h-px w-4 shrink-0 bg-flame" />
                    {f}
                  </li>
                ))}
              </ul>
              {product.certifiable && (
                <Link
                  href="/tools/verify"
                  className="link-meniscus mt-5 inline-block font-mono text-[0.7rem] uppercase tracking-[0.12em] text-flame"
                >
                  Verify a serial from this line →
                </Link>
              )}
            </div>
            <AddToRfq product={product} />
          </div>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-hairline pt-10">
          <h2 className="text-xl font-medium">
            Also in {cat.name.toLowerCase()}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
