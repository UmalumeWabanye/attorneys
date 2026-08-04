"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navLinks } from "@/data/navigation";

import { Button } from "../ui/button";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-(--border) bg-(--surface-elevated)"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>
      {open ? (
        <div className="absolute left-0 top-18 z-40 w-full border-y border-(--border) bg-(--surface-elevated) px-5 py-5 shadow-md">
          <ul className="space-y-4">
            {navLinks.filter((link) => link.href !== "/contact").map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm font-medium ${active ? "text-(--brand-navy)" : "text-(--text-strong)"}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)}>
            <Button className="mt-5 w-full">Contact Our Team</Button>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
