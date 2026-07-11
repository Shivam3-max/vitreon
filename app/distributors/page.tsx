import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Become a Distributor",
  description:
    "Protected territories, private-label programmes and a partner desk that answers — the Vitreon distribution programme.",
};

const OFFER = [
  {
    name: "Protected territory",
    detail:
      "One partner per territory, in writing. Your development work is not undercut by our own export desk — enquiries from your region route to you.",
  },
  {
    name: "The verification portal sells for you",
    detail:
      "Your customer scans a serial and watches the certificate appear. Distributors tell us it is the single most effective demo in their bag.",
  },
  {
    name: "Private label / OEM",
    detail:
      "Your marque fired into the glass, your catalogue numbers, your packaging. Minimums start at one mixed container per quarter.",
  },
  {
    name: "Collateral & training",
    detail:
      "Co-branded catalogues, spec sheets, tender documentation support and product training for your sales team — in person or remote.",
  },
  {
    name: "Honest lead times",
    detail:
      "Standard lines ship in 2–3 weeks; the order acknowledgement states the dispatch week and holds. Consignment stock for rate-contract customers.",
  },
];

const ASKS = [
  "An existing book of laboratory, institutional or industrial customers",
  "Warehouse capable of receiving mixed containers",
  "A named technical sales contact we can train",
  "Quarterly forecast conversation — a call, not a spreadsheet ritual",
];

export default function DistributorsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="spec-label spec-label--flame">Partnership</p>
      <h1 className="display-tight mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        A catalogue you can{" "}
        <em className="font-serif-it">build a business on.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-ink-soft">
        Forty-eight partners across seventy-two countries; several started
        with one pallet. Here is the deal, stated plainly.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="spec-label">What you get</p>
          <div className="mt-4 space-y-px border border-hairline bg-hairline">
            {OFFER.map((o, i) => (
              <div key={o.name} className="bg-white p-6">
                <div className="flex gap-4">
                  <span className="font-mono text-[0.75rem] text-flame">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-medium">{o.name}</h2>
                    <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-soft">
                      {o.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="sticky top-32 space-y-6">
            <div className="border border-hairline bg-white p-7">
              <p className="spec-label">What we ask</p>
              <ul className="mt-4 space-y-2.5">
                {ASKS.map((a) => (
                  <li key={a} className="flex gap-3 text-[0.88rem] text-ink-soft">
                    <span className="mt-2 block h-px w-4 shrink-0 bg-flame" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-ink bg-white p-7">
              <h2 className="text-lg font-medium">Start the conversation</h2>
              <p className="mt-2 text-[0.85rem] text-ink-faint">
                Tell us your territory and current lines; the partner desk
                replies with availability and a starter proposal.
              </p>
              <Link href="/contact" className="btn btn--flame mt-5 w-full justify-center">
                Apply for a territory
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
