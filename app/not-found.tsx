import Link from "next/link";
import TechnicalDrawing from "@/components/TechnicalDrawing";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <div className="h-40 w-32 text-ink-faint">
        <TechnicalDrawing kind="rbf" animate className="h-full w-full" />
      </div>
      <p className="spec-label spec-label--flame mt-8">Error 404</p>
      <h1 className="display-tight mt-3 text-4xl font-semibold md:text-5xl">
        Outside the <em className="font-serif-it">tolerance band.</em>
      </h1>
      <p className="mt-4 max-w-md text-ink-soft">
        This page isn&rsquo;t in the registry. The catalogue, however, is
        fully calibrated.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/products" className="btn btn--flame">
          Browse catalogue
        </Link>
        <Link href="/" className="btn">
          Home
        </Link>
      </div>
    </div>
  );
}
