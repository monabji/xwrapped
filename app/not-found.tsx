import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HandleForm } from "@/components/HandleForm";
import { ExampleLinks } from "@/components/ExampleLinks";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black">
      <SiteHeader mode="story" />
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0 grid-lines radial-fade opacity-50" aria-hidden="true" />
        <div className="container-narrow relative flex flex-col items-center py-24 text-center sm:py-32">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            404 · No card
          </div>
          <h1 className="mt-4 text-balance text-5xl font-black tracking-[-0.055em] sm:text-6xl">
            That handle
            <br />
            isn&apos;t here.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            The account may not exist, may be suspended, may be protected, or the
            handle may have a typo. Type it again — no @ needed.
          </p>

          <div className="mt-8 w-full max-w-[500px] text-left">
            <HandleForm autoFocus id="handle-404" />
          </div>
          <div className="mt-4">
            <ExampleLinks label="Or try" />
          </div>
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
          >
            Back to the start
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
