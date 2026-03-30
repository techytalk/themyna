"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const nav = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#about", label: "About", id: "about" },
  { href: "#services", label: "Service", id: "services" },
  { href: "#work", label: "Our Work", id: "work" },
  { href: "#contact", label: "Contact", id: "contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;

    const obs = new IntersectionObserver(([e]) => {
      const vis = e.isIntersecting;
      setOnDark(vis);
      if (vis) setActive("home");
    }, { threshold: 0.15, rootMargin: "-64px 0px 0px 0px" });
    obs.observe(hero);

    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting && en.target.id) setActive(en.target.id);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((el) => el && io.observe(el));

    return () => {
      obs.disconnect();
      io.disconnect();
    };
  }, []);

  const linkClass = (id: string) =>
    [
      "text-sm font-medium transition-colors",
      onDark ? "text-white/90 hover:text-white" : "text-neutral-800 hover:text-myna-purple",
      active === id ? "text-myna-gold" : "",
    ].join(" ");

  return (
    <header
      className={[
        "fixed top-0 z-50 w-full transition-all duration-300",
        onDark ? "bg-transparent" : "border-b border-neutral-100 bg-white/95 shadow-sm backdrop-blur-md",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <Link
          href="#home"
          className={[
            "text-xl font-extrabold tracking-tight sm:text-2xl",
            onDark ? "text-white" : "text-neutral-900",
          ].join(" ")}
        >
          TheMyna
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.id} href={item.href} className={linkClass(item.id)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={[
            "flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg md:hidden",
            onDark ? "text-white" : "text-neutral-900",
          ].join(" ")}
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="h-0.5 w-6 rounded-full bg-current" />
          <span className="h-0.5 w-6 rounded-full bg-current" />
          <span className="h-0.5 w-6 rounded-full bg-current" />
        </button>
      </div>

      {open && (
        <div
          className={[
            "border-t px-4 py-4 md:hidden",
            onDark ? "border-white/10 bg-myna-purple-deep/95" : "border-neutral-100 bg-white",
          ].join(" ")}
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={[
                  "py-2 text-base font-medium",
                  onDark ? "text-white" : "text-neutral-800",
                  active === item.id ? "text-myna-gold" : "",
                ].join(" ")}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
