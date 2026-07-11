"use client";

import { useState } from "react";
import Link from "next/link";
import { useRfq } from "@/lib/rfq-context";

export default function RfqPage() {
  const { items, remove, setQty, clear, count } = useRfq();
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    country: "",
    notes: "",
  });

  const canSubmit =
    items.length > 0 && form.company && form.name && form.email;

  const submit = () => {
    const ref = `RFQ-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmitted(ref);
    clear();
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="font-mono text-[0.8rem] uppercase tracking-[0.14em] text-ok">
          ✓ Quotation request received
        </p>
        <h1 className="display-tight mt-4 text-4xl font-semibold md:text-5xl">
          Reference{" "}
          <span className="font-mono text-flame">{submitted}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-ink-soft">
          Our export desk prices every line against volume and destination and
          replies within one working day. A copy of this request has been
          logged against your reference.
        </p>
        <div className="mt-9 flex justify-center gap-3">
          <Link href="/products" className="btn btn--flame">
            Back to catalogue
          </Link>
          <Link href="/" className="btn">
            Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="spec-label spec-label--flame">Tool 02</p>
      <h1 className="display-tight mt-3 text-4xl font-semibold md:text-6xl">
        Quote list{" "}
        <span className="font-mono text-2xl text-ink-faint md:text-4xl">
          ({count} pcs)
        </span>
      </h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        No prices online — that is deliberate. Laboratory glassware is priced
        by volume, mix and destination, and a real quotation beats a fictional
        list price. Build your list, tell us where it is going, and the export
        desk replies within one working day.
      </p>

      {items.length === 0 ? (
        <div className="mt-12 border border-hairline bg-white p-14 text-center">
          <p className="font-serif-it text-2xl text-ink-faint">
            Your quote list is empty.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-ink-faint">
            Add items from any product page, or let the lab wizard build a
            complete bill of materials for you.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link href="/products" className="btn btn--flame">
              Browse catalogue
            </Link>
            <Link href="/tools/lab-wizard" className="btn">
              Lab setup wizard
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Cat. no.</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={`${i.sku}-${i.variant}`}>
                    <td>{i.sku}</td>
                    <td>
                      {i.name}
                      <span className="block font-mono text-[0.7rem] text-ink-faint">
                        {i.variant}
                      </span>
                    </td>
                    <td>
                      <input
                        type="number"
                        min={1}
                        value={i.qty}
                        aria-label={`Quantity for ${i.sku}`}
                        onChange={(e) =>
                          setQty(i.sku, i.variant, Number(e.target.value))
                        }
                        className="field w-20 px-2 py-1 font-mono text-[0.8rem]"
                      />
                    </td>
                    <td>
                      <button
                        onClick={() => remove(i.sku, i.variant)}
                        className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-bad hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={clear}
              className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint hover:text-bad"
            >
              Clear list
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-ink bg-white p-7">
              <p className="spec-label">Where should the quote go?</p>
              <div className="mt-4 space-y-3">
                <input
                  className="field"
                  placeholder="Company / institution *"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                />
                <input
                  className="field"
                  placeholder="Contact name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className="field"
                  type="email"
                  placeholder="Work email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                  className="field"
                  placeholder="Destination country"
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                />
                <textarea
                  className="field min-h-24"
                  placeholder="Notes — target dates, tender references, customisation…"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <button
                onClick={submit}
                disabled={!canSubmit}
                className="btn btn--flame mt-5 w-full justify-center"
              >
                Submit quotation request
              </button>
              <p className="mt-3 text-center text-[0.72rem] text-ink-faint">
                Replies within one working day · export documentation included
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
