"use client";

import { useState } from "react";
import type { Product } from "@/data/types";
import { useRfq } from "@/lib/rfq-context";

export default function AddToRfq({ product }: { product: Product }) {
  const { add } = useRfq();
  const [variant, setVariant] = useState(product.variants[0].code);
  const [qty, setQty] = useState(10);
  const [added, setAdded] = useState(false);

  const submit = () => {
    const v = product.variants.find((x) => x.code === variant)!;
    add(
      { sku: v.code, name: product.name, variant: v.capacity },
      Math.max(1, qty)
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="border border-ink bg-white p-6">
      <p className="spec-label">Request a quotation</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_110px]">
        <select
          aria-label="Select variant"
          value={variant}
          onChange={(e) => setVariant(e.target.value)}
          className="field font-mono text-[0.8rem]"
        >
          {product.variants.map((v) => (
            <option key={v.code} value={v.code}>
              {v.code} — {v.capacity}
            </option>
          ))}
        </select>
        <input
          aria-label="Quantity"
          type="number"
          min={1}
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          className="field font-mono text-[0.8rem]"
        />
      </div>
      <button onClick={submit} className="btn btn--flame mt-4 w-full justify-center">
        {added ? "✓ Added to quote list" : "Add to quote list"}
      </button>
      <p className="mt-3 text-center text-[0.72rem] text-ink-faint">
        No prices shown online — quotations are tailored to volume and
        destination within one working day.
      </p>
    </div>
  );
}
