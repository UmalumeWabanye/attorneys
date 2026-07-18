import Link from "next/link";

import { navLinks } from "@/data/navigation";
import { offices } from "@/data/offices";

export function Footer() {
  return (
    <footer className="border-t border-(--border) bg-(--surface-elevated)">
      <div className="mx-auto grid w-full max-w-300 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-3 lg:col-span-2">
          <h3 className="font-heading text-2xl text-(--text-strong)">Lex & Partners Attorneys</h3>
          <p className="max-w-lg text-sm leading-relaxed text-(--text-muted)">
            Premium legal counsel for individuals, families, founders, and institutions. We deliver high-confidence legal outcomes through strategic advocacy and disciplined execution.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-xs uppercase tracking-[0.2em] text-(--text-muted)">Navigation</h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-(--text-strong) hover:text-(--brand-navy)">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-xs uppercase tracking-[0.2em] text-(--text-muted)">Main Office</h4>
          <p className="text-sm text-(--text-strong)">{offices[0].address}</p>
          <p className="mt-2 text-sm text-(--text-muted)">{offices[0].phone}</p>
          <p className="text-sm text-(--text-muted)">{offices[0].email}</p>
        </div>
      </div>
      <div className="border-t border-(--border) px-4 py-4 text-center text-xs text-(--text-muted)">
        Copyright {new Date().getFullYear()} Lex & Partners Attorneys. All rights reserved.
      </div>
    </footer>
  );
}
