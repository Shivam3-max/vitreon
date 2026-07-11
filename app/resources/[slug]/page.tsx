import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { resources, getResource } from "@/data/resources";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) return {};
  return { title: r.title, description: r.excerpt };
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) notFound();

  const others = resources.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-6 py-14">
      <nav className="spec-label">
        <Link href="/resources" className="link-meniscus">
          Resources
        </Link>{" "}
        / {r.category}
      </nav>
      <h1 className="display-tight mt-6 text-3xl font-semibold leading-tight md:text-5xl">
        {r.title}
      </h1>
      <p className="spec-label mt-4">
        {r.category} · {r.readMinutes} min read · Vitreon technical desk
      </p>
      <p className="font-serif-it mt-6 border-l-2 border-flame pl-5 text-xl leading-relaxed text-ink-soft">
        {r.excerpt}
      </p>

      <div className="tick-strip mt-8 w-full" />

      <div className="mt-10 space-y-10">
        {r.body.map((s, i) => (
          <section key={s.heading}>
            <h2 className="flex items-baseline gap-3 text-xl font-medium">
              <span className="font-mono text-[0.75rem] text-flame">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.heading}
            </h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
          </section>
        ))}
      </div>

      <div className="mt-14 border border-hairline bg-white p-7">
        <p className="spec-label">Keep reading</p>
        <ul className="mt-3 space-y-2.5">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/resources/${o.slug}`}
                className="link-meniscus text-[0.95rem] text-ink hover:text-flame"
              >
                {o.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
