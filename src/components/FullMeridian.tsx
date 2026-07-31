import Link from "next/link";
import { MAIN_NAV } from "@/lib/nav";

const ARCHIVE_LINKS = [
  { label: "All Stories", href: "/archive" },
  { label: "Nebraska", href: "/category/nebraska" },
  { label: "Omaha", href: "/local/omaha" },
  { label: "Lincoln", href: "/local/lincoln" },
  { label: "Central Nebraska", href: "/local/central-nebraska" },
  { label: "Western Nebraska", href: "/local/western-nebraska" },
  { label: "Eastern Nebraska", href: "/local/eastern-nebraska" },
];

export default function FullMeridian() {
  return (
    <section className="bg-chalk" aria-labelledby="full-meridian-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-line pb-6">
          <p className="mono-label text-[11px] text-river">The Full Meridian</p>
          <h2 id="full-meridian-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Every story. Every region. One Nebraska.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
          {ARCHIVE_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="font-serif text-lg text-ink transition hover:text-river">
              {link.label}
            </Link>
          ))}
          {MAIN_NAV.map((link) => (
            <Link key={link.href} href={link.href} className="font-serif text-lg text-ink transition hover:text-river">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
