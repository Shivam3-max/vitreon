import Link from "next/link";
import type { Product } from "@/data/types";
import TechnicalDrawing from "./TechnicalDrawing";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className="group relative flex flex-col border border-hairline bg-white p-6 transition-colors duration-300 hover:border-flame"
    >
      <div className="flex items-start justify-between">
        <span className="spec-label">{product.sku}</span>
        {product.certifiable && (
          <span className="border border-flame/30 bg-flame-wash px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-flame">
            Serialised
          </span>
        )}
      </div>
      <div className="mx-auto my-5 h-36 w-28 text-ink-soft transition-colors duration-300 group-hover:text-flame">
        <TechnicalDrawing kind={product.drawing} className="h-full w-full" />
      </div>
      <h3 className="text-[0.95rem] font-medium leading-snug">
        {product.name}
      </h3>
      <p className="mt-1.5 flex-1 text-[0.8rem] leading-relaxed text-ink-faint">
        {product.blurb}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-faint">
          {product.variants.length} sizes
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-flame opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View specs →
        </span>
      </div>
    </Link>
  );
}
