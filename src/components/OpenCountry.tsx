import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface OpenCountryProps {
  featured: Article;
  routes: Article[];
  fieldNotes: Article[];
}

const ROUTE_TITLES = ["The Sandhills", "The Panhandle", "The Platte Valley"];

export default function OpenCountry({ featured, routes, fieldNotes }: OpenCountryProps) {
  return (
    <section className="bg-paper" aria-labelledby="open-country-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-line pb-6">
          <p className="mono-label text-[11px] text-sunset">Open Country</p>
          <h2 id="open-country-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Beyond the cities, Nebraska continues in every direction.
          </h2>
        </div>

        <Link href={`/article/${featured.slug}`} className="group mt-12 block">
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-prairie/40">
            <SafeImage
              src={featured.image}
              alt={featured.title}
              fill
              sizes="100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-6 max-w-2xl font-serif text-3xl leading-tight text-ink transition group-hover:text-river sm:text-4xl">
            {featured.title}
          </h3>
        </Link>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {routes.map((article, i) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block border-t border-line pt-6">
              <p className="mono-label text-[11px] text-river">Route {String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-serif text-lg text-ink-soft">{ROUTE_TITLES[i] ?? article.location}</p>
              <h4 className="mt-4 font-serif text-xl leading-snug text-ink transition group-hover:text-river">
                {article.title}
              </h4>
            </Link>
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="mono-label text-[11px] text-muted">Field Notes</p>
          <ul className="mt-4 flex flex-col divide-y divide-line">
            {fieldNotes.map((article) => (
              <li key={article.slug} className="py-3 first:pt-0">
                <Link href={`/article/${article.slug}`} className="group flex items-center justify-between gap-4">
                  <span className="font-sans text-sm text-ink transition group-hover:text-river">{article.title}</span>
                  <span className="mono-label shrink-0 text-[10px] text-muted">{formatDateShort(article.date)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
