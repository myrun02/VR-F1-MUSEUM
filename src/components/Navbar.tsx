"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, QrCode, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/objectives", label: "Objectives" },
  { href: "/demo-guide", label: "Try VR Demo" },
  { href: "/f1-evolution", label: "F1 Evolution" },
  { href: "/inside-vr", label: "Inside VR" },
  { href: "/examiners", label: "For Examiners" },
  { href: "/evaluate", label: "Evaluate" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState("https://vr-f1-museum.vercel.app");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.origin);
    }
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-carbon-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/media/ui/f1-logo.png"
              alt="Formula 1 VR Museum Logo"
              className="h-8 w-auto object-contain"
            />
            <div className="leading-tight">
              <p className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
                VR F1 MUSEUM
              </p>
              <p className="font-mono text-[10px] tracking-widest text-f1red">
                META QUEST 3 · FYP
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap py-1 text-sm font-medium transition ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-f1red shadow-[0_0_8px_rgba(225,6,0,0.9)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-f1red/50 bg-f1red/15 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-f1red"
            >
              <QrCode className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">BOOTH QR</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-zinc-300 hover:bg-white/5 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-carbon-900 px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "border-l-2 border-f1red bg-f1red/10 text-white"
                        : "text-zinc-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {qrOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setQrOpen(false)}
        >
          <div
            className="telemetry-panel relative w-full max-w-sm rounded-2xl p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close QR Modal"
              className="absolute right-4 top-4 rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="font-mono text-xs uppercase tracking-widest text-f1red">
              BOOTH KIOSK MODE
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Scan on Your Phone
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Open the VR Demo Guide, listen to F1 engine sounds, and complete the
              Pre/Post-Test on mobile.
            </p>
            <div className="mx-auto mt-5 inline-flex rounded-2xl bg-white p-4">
              <QRCodeSVG value={pageUrl} size={196} level="M" />
            </div>
            <p className="mt-4 break-all rounded-lg bg-carbon-950 px-3 py-2 font-mono text-xs text-zinc-400">
              {pageUrl}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
