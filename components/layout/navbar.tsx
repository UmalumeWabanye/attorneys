"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { firm } from "@/data/firm";
import { navLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/use-scroll";

import { Button } from "../ui/button";
import { MegaMenu } from "./mega-menu";
import { MobileNavigation } from "./mobile-navigation";

export function Navbar() {
  const scrolled = useScroll(10);
  const pathname = usePathname();
  const [logoSrc, setLogoSrc] = useState<string>(firm.logoUrl);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-transparent transition-all duration-300",
        scrolled ? "backdrop-blur supports-backdrop-filter:bg-(--surface-elevated)/95 border-(--border)" : "",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-300 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-3" aria-label={`${firm.name} home`}>
          <div className="relative h-9 w-30">
            <Image
              src={logoSrc}
              alt={`${firm.name} logo`}
              fill
              className="object-contain"
              priority
              sizes="120px"
              onError={() => {
                if (logoSrc !== firm.logoFallbackUrl) {
                  setLogoSrc(firm.logoFallbackUrl);
                }
              }}
            />
          </div>
          <span className="hidden font-heading text-sm tracking-wide text-(--text-strong) xl:inline">
            {firm.name}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.filter((link) => link.href !== "/contact").map((link) => {
            const hasMegaMenu = link.href === "/practice-areas";
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            if (!hasMegaMenu) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-(--text-strong)",
                    active ? "text-(--text-strong)" : "text-(--text-muted)",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-(--text-strong)",
                    active ? "text-(--text-strong)" : "text-(--text-muted)",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
                <MegaMenu />
              </div>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild>
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
        <div className="flex items-center lg:hidden">
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
