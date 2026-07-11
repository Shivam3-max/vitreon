"use client";

import { useState } from "react";
import Link from "next/link";
import { findCertificate, DEMO_SERIALS, type Certificate } from "@/data/tools";

export default function VerifyPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<Certificate | null | "notfound">(null);
  const [checking, setChecking] = useState(false);

  const check = (serial?: string) => {
    const q = serial ?? input;
    if (!q.trim()) return;
    if (serial) setInput(serial);
    setChecking(true);
    setResult(null);
    // simulate registry latency for effect
    window.setTimeout(() => {
      setResult(findCertificate(q) ?? "notfound");
      setChecking(false);
    }, 650);
  };

  const deviation =
    result && result !== "notfound"
      ? Math.abs(result.measured - result.nominal)
      : 0;
  const withinPct =
    result && result !== "notfound"
      ? Math.min(100, (deviation / result.tolerance) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <p className="spec-label spec-label--flame">Tool 01 · Industry first</p>
      <h1 className="display-tight mt-3 text-4xl font-semibold md:text-6xl">
        Certificate <em className="font-serif-it">verification.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Every Vitreon Class A instrument carries a laser-etched serial number.
        Enter it below to read the live calibration record — the same record
        your auditor can pull without asking anyone&rsquo;s permission.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
          placeholder="e.g. VTN-A-240113"
          className="field flex-1 font-mono uppercase tracking-wider"
          aria-label="Serial number"
        />
        <button onClick={() => check()} className="btn btn--flame" disabled={checking}>
          {checking ? "Checking registry…" : "Verify serial"}
        </button>
      </div>

      <p className="mt-3 text-[0.78rem] text-ink-faint">
        Demo serials:{" "}
        {DEMO_SERIALS.map((s, i) => (
          <button
            key={s}
            onClick={() => check(s)}
            className="link-meniscus font-mono text-flame"
            style={{ marginRight: i < DEMO_SERIALS.length - 1 ? 12 : 0 }}
          >
            {s}
          </button>
        ))}
      </p>

      {/* result */}
      {result === "notfound" && (
        <div className="mt-10 border border-bad/40 bg-white p-8">
          <p className="font-mono text-[0.8rem] uppercase tracking-[0.12em] text-bad">
            ✗ No record found
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            This serial is not in the registry. Check the etching again
            (letters O and digits 0 are distinct) — or, if the serial came
            with paperwork we did not issue, we would genuinely like to know:{" "}
            <Link href="/contact" className="link-meniscus text-flame">
              report a suspect certificate
            </Link>
            .
          </p>
        </div>
      )}

      {result && result !== "notfound" && (
        <div className="mt-10 border border-ink bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-flame-wash px-8 py-4">
            <p className="font-mono text-[0.8rem] uppercase tracking-[0.12em] text-ok">
              ✓ Record verified · NABL scope CC-2214
            </p>
            <p className="spec-label">Serial {result.serial}</p>
          </div>
          <div className="grid gap-x-10 gap-y-6 p-8 sm:grid-cols-2">
            <div>
              <p className="spec-label">Instrument</p>
              <p className="mt-1 font-medium">{result.product}</p>
              <p className="font-mono text-[0.8rem] text-ink-faint">
                {result.sku} · {result.capacity} · Class {result.cls}
              </p>
            </div>
            <div>
              <p className="spec-label">Calibrated on</p>
              <p className="mt-1 font-mono text-[0.9rem]">
                {result.calibratedOn}
              </p>
              <p className="font-mono text-[0.8rem] text-ink-faint">
                {result.operator}
              </p>
            </div>
            <div>
              <p className="spec-label">Measured value</p>
              <p className="mt-1 font-mono text-2xl text-flame">
                {result.measured}
                <span className="text-sm text-ink-faint">
                  {" "}
                  {result.sku.startsWith("VTN-1001") ? "g/mL" : "mL"}
                </span>
              </p>
              <p className="font-mono text-[0.8rem] text-ink-faint">
                nominal {result.nominal} · tolerance ±{result.tolerance}
              </p>
              {/* tolerance bar */}
              <div className="relative mt-3 h-2 w-full max-w-xs border border-hairline-dark">
                <div className="absolute inset-y-0 left-1/2 w-px bg-ink-faint" />
                <div
                  className="absolute inset-y-0 bg-flame"
                  style={{
                    left:
                      result.measured >= result.nominal
                        ? "50%"
                        : `${50 - withinPct / 2}%`,
                    width: `${withinPct / 2}%`,
                  }}
                />
              </div>
              <p className="mt-1.5 font-mono text-[0.7rem] text-ink-faint">
                {withinPct.toFixed(0)} % of tolerance band used
              </p>
            </div>
            <div>
              <p className="spec-label">Uncertainty</p>
              <p className="mt-1 font-mono text-[0.9rem]">
                {result.uncertainty}
              </p>
              <p className="spec-label mt-4">Reference balance</p>
              <p className="mt-1 text-[0.85rem] leading-relaxed text-ink-soft">
                {result.balance}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 border-t border-hairline px-8 py-5">
            <button onClick={() => window.print()} className="btn btn--sm">
              Print record
            </button>
            <Link href="/quality" className="btn btn--ghost btn--sm">
              How we calibrate
            </Link>
          </div>
        </div>
      )}

      <div className="mt-14 border-t border-hairline pt-8 text-[0.85rem] leading-relaxed text-ink-faint">
        <p className="spec-label">Why this exists</p>
        <p className="mt-3 max-w-2xl">
          Any manufacturer can print &ldquo;ISO certified&rdquo; on a brochure.
          A registry you can query is harder to fake and easier to audit —
          which is precisely the point. If your current supplier&rsquo;s
          certificates can&rsquo;t be verified without an email chain, ask
          them why.
        </p>
      </div>
    </div>
  );
}
