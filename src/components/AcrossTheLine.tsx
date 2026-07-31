import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import SectionLabel from "@/components/SectionLabel";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface AcrossTheLineProps {
  featured: Article;
  reports: Article[];
}

const ROUTE = [
  { label: "East", cities: ["Omaha", "Lincoln", "Bellevue", "Nebraska City"] },
  { label: "Central", cities: ["Grand Island", "Kearney", "Hastings", "Columbus"] },
  { label: "West", cities: ["North Platte", "Scottsbluff", "Chadron", "The Panhandle"] },
];

export default function AcrossTheLine({ featured, reports }: AcrossTheLineProps) {
  return (
    <section className="bg-chalk" aria-labelledby="across-the-line-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-line pb-6">
          <p className="mono-label text-[11px] text-river">Across the Line</p>
          <h2 id="across-the-line-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            One state connected by distance, work, and community.
          </h2>
        </div>

        <div className="relative mt-12 hidden sm:block" aria-hidden="true">
          <div className="absolute inset-x-0 top-3 h-px bg-line" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 sm:mt-2 sm:grid-cols-3 sm:gap-10">
          {ROUTE.map((region) => (
            <div key={region.label} className="relative">
              <div className="mb-4 flex items-center gap-2">
                <span className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-river sm:block" aria-hidden="true" />
                <p className="mono-label text-[11px] text-river">{region.label}</p>
              </div>
              <ul className="flex flex-col gap-2 border-l border-line pl-4">
                {region.cities.map((city) => (
                  <li key={city} className="font-serif text-lg text-ink">
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-line pt-10 lg:grid-cols-[1fr_1fr]">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-prairie/40">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <SectionLabel category={featured.category} location={featured.location} className="mt-4" />
            <h3 className="mt-2 font-serif text-2xl leading-tight text-ink transition group-hover:text-river sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </Link>

          <ul className="flex flex-col divide-y divide-line">
            {reports.map((article) => (
              <li key={article.slug} className="py-4 first:pt-0">
                <Link href={`/article/${article.slug}`} className="group flex items-start justify-between gap-4">
                  <div>
                    <SectionLabel category={article.category} location={article.location} />
                    <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-river">
                      {article.title}
                    </h4>
                  </div>
                  <span className="mono-label shrink-0 pt-1 text-[10px] text-muted">{formatDateShort(article.date)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
