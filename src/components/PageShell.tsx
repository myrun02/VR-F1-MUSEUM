"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { F1ScrollProgress, PageTransition } from "@/components/TelemetryMotion";
import type { ReactNode } from "react";

interface PageLink {
  href: string;
  label: string;
}

export default function PageShell({
  children,
  prevPage,
  nextPage,
  showBackHome = false,
}: {
  children: ReactNode;
  prevPage?: PageLink;
  nextPage?: PageLink;
  showBackHome?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-carbon-900 text-zinc-100">
      <F1ScrollProgress />
      <Navbar />

      <main className="flex-1">
        <PageTransition>
          {showBackHome && (
            <div className="border-b border-white/10 bg-carbon-950/60">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-zinc-400 transition hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-f1red" />
                  BACK TO HOME
                </Link>
                <span className="font-mono text-[10px] tracking-widest text-zinc-500">
                  VR F1 TECHNOLOGY EVOLUTION MUSEUM
                </span>
              </div>
            </div>
          )}

          {children}

          {(prevPage || nextPage) && (
            <div className="border-b border-white/10 bg-carbon-950/70 py-8">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                {prevPage ? (
                  <Link
                    href={prevPage.href}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-carbon-900 px-4 py-3 font-mono text-xs font-semibold text-zinc-300 transition hover:border-white/25 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4 text-f1red" />
                    PREV: {prevPage.label}
                  </Link>
                ) : (
                  <div />
                )}

                {nextPage && (
                  <Link
                    href={nextPage.href}
                    className="inline-flex items-center gap-2 rounded-xl border border-f1red/40 bg-f1red/15 px-4 py-3 font-mono text-xs font-semibold text-white transition hover:bg-f1red"
                  >
                    NEXT: {nextPage.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          )}
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
