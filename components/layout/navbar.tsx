"use client";

import Link from "next/link";

import { navLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/use-scroll";

import { Button } from "../ui/button";
import { MegaMenu } from "./mega-menu";
import { MobileNavigation } from "./mobile-navigation";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const scrolled = useScroll(10);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-transparent transition-all duration-300",
        scrolled ? "backdrop-blur supports-[backdrop-filter]:bg-(--surface-elevated)/95 border-(--border)" : "",
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-heading text-xl tracking-tight text-(--text-strong)">
          Lex & Partners
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const hasMegaMenu = link.href === "/practice-areas";

            if (!hasMegaMenu) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-(--text-muted) transition-colors hover:text-(--text-strong)"
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className="text-sm font-medium text-(--text-muted) transition-colors hover:text-(--text-strong)"
                >
                  {link.label}
                </Link>
                <MegaMenu />
              </div>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button asChild>
            <Link href="/contact">Free Consultation</Link>
          </Button>
        </div>
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
