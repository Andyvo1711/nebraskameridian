import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { MAIN_NAV, REGIONS_NAV } from "@/lib/nav";
import MeridianWordmark from "@/components/MeridianWordmark";
import { SITE_TAGLINE } from "@/lib/metadata";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-deep-river bg-deep-river text-chalk">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <MeridianWordmark tone="chalk" />
            <p className="mono-label mt-3 text-[11px] text-wheat">{SITE_TAGLINE}</p>
            <p className="mt-4 max-w-xs font-sans text-sm text-chalk/70">A Journal Across the Great Plains.</p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Nebraska Meridian on Twitter" className="text-chalk/70 transition hover:text-wheat">
                <Twitter size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Nebraska Meridian on Instagram" className="text-chalk/70 transition hover:text-wheat">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Nebraska Meridian on Facebook" className="text-chalk/70 transition hover:text-wheat">
                <Facebook size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="mono-label text-[11px] text-wheat">Sections</p>
            <ul className="mt-4 flex flex-col gap-2">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label text-[11px] text-wheat">Regions</p>
            <ul className="mt-4 flex flex-col gap-2">
              {REGIONS_NAV.filter((r) => r.label !== "Rural Nebraska").map((region) => (
                <li key={region.href}>
                  <Link href={region.href} className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                    {region.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label text-[11px] text-wheat">About</p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <Link href="/about" className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link href="/corrections" className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                  Corrections
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="font-sans text-sm text-chalk/75 transition hover:text-chalk">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-chalk/15 pt-6 font-sans text-xs text-chalk/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Nebraska Meridian. All rights reserved.</p>
          <p className="mono-label text-[10px]">Published Across Nebraska. One Line, One State.</p>
        </div>
      </div>
    </footer>
  );
}
