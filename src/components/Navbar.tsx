"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Technology", href: "/technology" },
  { name: "Applications", href: "/applications" },
  { name: "Specialty chemicals and SAF", href: "/specialty-chemicals" },
  { name: "Company", href: "/about" },
  { name: "News", href: "/news" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="cm-nav"
      data-solid={solid || open}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="cm-nav-bar">
        <Link className="cm-brand" href="/">
          <Image src="/carbonm-logo.png" alt="" width={40} height={40} priority />
          <span>
            CarbonM<small>FuelMax Technology</small>
          </span>
        </Link>

        <nav className="cm-links" aria-label="Main navigation">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href || pathname.startsWith(l.href + "/") ? "page" : undefined}
            >
              {l.name}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="cm-btn cm-nav-cta">
          Talk to us
        </Link>
        <button
          type="button"
          className="cm-menu"
          aria-expanded={open}
          aria-controls="cm-mobile"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={2.2} /> : <Menu size={22} strokeWidth={2.2} />}
        </button>
      </div>

      {open && (
        <button type="button" className="cm-scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
      )}
      {open && (
        <nav className="cm-mobile" id="cm-mobile" aria-label="Mobile navigation">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.name}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            Talk to us
          </Link>
        </nav>
      )}
    </header>
  );
}
