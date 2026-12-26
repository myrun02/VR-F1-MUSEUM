import Link from "next/link";
import { Lock } from "lucide-react";
import { projectMeta } from "@/data/project";

export default function Footer() {
  return (
    <footer className="bg-carbon-950 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-3">
          <img
            src="/media/ui/f1-logo.png"
            alt="VR F1 Museum Logo"
            className="h-7 w-auto object-contain"
          />
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {projectMeta.title} {projectMeta.titleAccent}
            </p>
            <p className="font-mono text-xs text-zinc-500">
              {projectMeta.institution} · {projectMeta.program}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <p className="font-mono text-xs text-zinc-500">
            Built with Unity 6 URP · Meta Quest 3 · Next.js Showcase
          </p>
          <Link
            href="/dashboard"
            title="Researcher Dashboard"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 font-mono text-[10px] text-zinc-500 transition hover:border-white/25 hover:text-zinc-200"
          >
            <Lock className="h-3 w-3" />
            ADMIN
          </Link>
        </div>
      </div>
    </footer>
  );
}
