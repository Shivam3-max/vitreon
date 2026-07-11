"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";

const TOPICS = [
  "Request a quotation",
  "Compliance / certificate pack",
  "Custom fabrication",
  "Distributor application",
  "Recalibration service",
  "Plant visit / audit",
  "Report a suspect certificate",
  "Something else",
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    topic: TOPICS[0],
    name: "",
    email: "",
    message: "",
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">Contact</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        The export desk{" "}
        <em className="font-serif-it">actually replies.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        One working day for quotations and compliance requests; same day for
        anything with &ldquo;audit&rdquo; in the subject line.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          {sent ? (
            <div className="border border-ok/40 bg-white p-10 text-center">
              <p className="font-mono text-[0.85rem] uppercase tracking-[0.12em] text-ok">
                ✓ Message logged
              </p>
              <p className="font-serif-it mt-4 text-2xl">
                We&rsquo;ll be in touch within one working day.
              </p>
              <Link href="/" className="btn mt-8">
                Back to home
              </Link>
            </div>
          ) : (
            <div className="border border-ink bg-white p-8">
              <div className="space-y-4">
                <div>
                  <label className="spec-label" htmlFor="topic">
                    Topic
                  </label>
                  <select
                    id="topic"
                    className="field mt-1.5"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    {TOPICS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="spec-label" htmlFor="name">
                      Name
                    </label>
                    <input
                      id="name"
                      className="field mt-1.5"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="spec-label" htmlFor="email">
                      Work email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="field mt-1.5"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="spec-label" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    className="field mt-1.5 min-h-36"
                    placeholder="Catalogue numbers, quantities, drawings, tender references — the more specific, the faster the reply."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                  />
                </div>
                <button
                  onClick={() => setSent(true)}
                  disabled={!form.name || !form.email || !form.message}
                  className="btn btn--flame w-full justify-center"
                >
                  Send message
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6 md:col-span-5">
          <div className="border border-hairline bg-white p-7">
            <p className="spec-label">Direct lines</p>
            <dl className="mt-4 space-y-3 text-[0.9rem]">
              <div>
                <dt className="spec-label">Export desk</dt>
                <dd className="mt-0.5 font-mono">{SITE.email}</dd>
              </div>
              <div>
                <dt className="spec-label">Phone / WhatsApp</dt>
                <dd className="mt-0.5 font-mono">{SITE.phone}</dd>
              </div>
              <div>
                <dt className="spec-label">Works & registered office</dt>
                <dd className="mt-0.5 leading-relaxed text-ink-soft">
                  {SITE.legalName}
                  <br />
                  Plot 14–17, Industrial Estate Phase II
                  <br />
                  Ambala Cantt 133 001, Haryana, India
                </dd>
              </div>
            </dl>
          </div>
          <div className="border border-hairline bg-flame-wash p-7">
            <p className="spec-label spec-label--flame">Before you write</p>
            <ul className="mt-3 space-y-2 text-[0.85rem] leading-relaxed text-ink-soft">
              <li>
                • Checking a certificate?{" "}
                <Link href="/tools/verify" className="link-meniscus text-flame">
                  The portal is faster
                </Link>
                .
              </li>
              <li>
                • Pricing a list of items?{" "}
                <Link href="/rfq" className="link-meniscus text-flame">
                  The RFQ builder
                </Link>{" "}
                structures it for you.
              </li>
              <li>
                • Equipping a whole lab?{" "}
                <Link href="/tools/lab-wizard" className="link-meniscus text-flame">
                  Start with the wizard
                </Link>
                .
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
