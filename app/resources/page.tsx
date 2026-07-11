import type { Metadata } from "next";
import Link from "next/link";
import { resources } from "@/data/resources";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Standards explainers, care & use guides and buying guides for laboratory glassware — written by people who make it.",
};

const CATS = ["Standards", "Care & Use", "Buying Guide"] as const;

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">Resources</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        Written by the people{" "}
        <em className="font-serif-it">who make the glass.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        No SEO filler. Standards decoded, technique corrected and buying
        decisions argued honestly — including the cases where the cheaper
        option is the right one.
      </p>

      {CATS.map((cat) => (
        <section key={cat} className="mt-14">
          <h2 className="spec-label spec-label--flame border-b-2 border-ink pb-3">
            {cat}
          </h2>
          <div className="mt-2 space-y-px bg-hairline">
            {resources
              .filter((r) => r.category === cat)
              .map((r, i) => (
                <Reveal key={r.slug} delay={i * 50}>
                  <Link
                    href={`/resources/${r.slug}`}
                    className="group grid gap-2 bg-paper py-6 transition-colors hover:bg-white md:grid-cols-12 md:items-baseline"
                  >
                    <span className="font-mono text-[0.7rem] text-ink-faint md:col-span-2">
                      {r.readMinutes} min read
                    </span>
                    <div className="md:col-span-10">
                      <h3 className="text-xl font-medium leading-snug group-hover:text-flame">
                        {r.title}
                      </h3>
                      <p className="mt-1.5 max-w-3xl text-[0.88rem] leading-relaxed text-ink-faint">
                        {r.excerpt}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
