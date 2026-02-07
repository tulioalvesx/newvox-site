"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

const nav = [
  { href: "/", label: "Home" },
  { href: "/planos", label: "Planos" },
  { href: "/cobertura", label: "Cobertura" },
  { href: "/beneficios", label: "Rede & Mesh" },
  { href: "/central", label: "Central" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-[#0b0f17]/85 backdrop-blur border-b border-white/10"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/newvox-logo.svg"
            alt="NEWVOX Fibra"
            width={150}
            height={40}
            priority
            className="h-auto w-[140px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-medium tracking-wide text-white/80 transition hover:text-white"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Link href="/planos">
            <Button>Ver planos</Button>
          </Link>
        </div>

        <button
          className="md:hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          Menu
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0b0f17]/95 backdrop-blur">
          <div className="mx-auto grid max-w-6xl gap-2 px-4 py-4">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/85"
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/planos" onClick={() => setOpen(false)}>
              <Button className="w-full">Ver planos</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
