import Link from "next/link";

import { firm } from "@/data/firm";
import { navLinks } from "@/data/navigation";
import { offices } from "@/data/offices";
import { practiceAreas } from "@/data/practice-areas";

export function Footer() {
  return (
    <footer className="border-t border-(--border) bg-(--surface-elevated)">
      <div className="mx-auto grid w-full max-w-300 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="space-y-3 lg:col-span-2">
          <h3 className="font-heading text-2xl text-(--text-strong)">{firm.name}</h3>
          <p className="max-w-lg text-sm leading-relaxed text-(--text-muted)">
            A general-practice South African law firm founded in 2017. We provide innovative and professional legal services with a focus on practical outcomes.
          </p>
          <div className="space-y-1 text-sm text-(--text-muted)">
            <p>
              <a href={`tel:${firm.officeHoursPhone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
                Office Hours Phone: {firm.officeHoursPhone}
              </a>
            </p>
            <p>
              <a href={`tel:${firm.afterHoursPhone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
                After Hours Phone: {firm.afterHoursPhone}
              </a>
            </p>
            <p>
              <a href={`mailto:${firm.primaryEmail}`} className="hover:text-(--text-strong)">
                {firm.primaryEmail}
              </a>
            </p>
          </div>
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
          <h4 className="mb-3 text-xs uppercase tracking-[0.2em] text-(--text-muted)">Practice Areas</h4>
          <ul className="space-y-2">
            {practiceAreas.slice(0, 6).map((area) => (
              <li key={area.slug}>
                <Link href={`/practice-areas/${area.slug}`} className="text-sm text-(--text-strong) hover:text-(--brand-navy)">
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-xs uppercase tracking-[0.2em] text-(--text-muted)">Main Office</h4>
          <p className="text-sm text-(--text-strong)">{offices[0].address}</p>
          <p className="mt-2 text-sm text-(--text-muted)">
            <a href={`tel:${offices[0].phone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
              {offices[0].phone}
            </a>
          </p>
          {offices[0].afterHoursPhone ? (
            <p className="text-sm text-(--text-muted)">
              <a href={`tel:${offices[0].afterHoursPhone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
                {offices[0].afterHoursPhone}
              </a>
            </p>
          ) : null}
          <p className="text-sm text-(--text-muted)">
            <a href={`mailto:${offices[0].email}`} className="hover:text-(--text-strong)">
              {offices[0].email}
            </a>
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <a href={firm.social.facebook} target="_blank" rel="noreferrer" className="text-(--text-muted) hover:text-(--text-strong)">
              Facebook
            </a>
            <a href={firm.social.linkedin} target="_blank" rel="noreferrer" className="text-(--text-muted) hover:text-(--text-strong)">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-(--border) px-4 py-4 text-center text-xs text-(--text-muted)">
        Copyright {new Date().getFullYear()} {firm.name}. All rights reserved. {" "}
        <Link href="/privacy-policy" className="hover:text-(--text-strong)">
          Privacy Policy
        </Link>{" "}
        | {" "}
        <a href={firm.legal.paia} target="_blank" rel="noreferrer" className="hover:text-(--text-strong)">
          PAIA Manual
        </a>{" "}
        | {" "}
        <Link href={firm.legal.termsFallback} className="hover:text-(--text-strong)">
          Terms & Conditions
        </Link>
      </div>
    </footer>
  );
}
