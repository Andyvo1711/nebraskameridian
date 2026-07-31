import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { getLocationMeta } from "@/lib/locations";
import type { Article } from "@/types/article";

interface CityCoordinatesProps {
  featured: Article;
  stories: Article[];
}

function CoordinateLabel({ article }: { article: Article }) {
  const meta = getLocationMeta(article.location);
  return (
    <div>
      <p className="mono-label text-[11px] text-river">{article.location ?? "Nebraska"}</p>
      {meta?.coordinate ? <p className="mono-label mt-0.5 text-[10px] text-muted">{meta.coordinate}</p> : null}
    </div>
  );
}

export default function CityCoordinates({ featured, stories }: CityCoordinatesProps) {
  return (
    <section className="bg-paper" aria-labelledby="city-coordinates-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-line pb-6">
          <p className="mono-label text-[11px] text-sunset">City Coordinates</p>
          <h2 id="city-coordinates-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Precise reporting from Nebraska&rsquo;s cities.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-prairie/40">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </Link>
          <div className="flex flex-col justify-center">
            <CoordinateLabel article={featured} />
            <h3 className="mt-3 font-serif text-2xl leading-tight text-ink sm:text-3xl">
              <Link href={`/article/${featured.slug}`} className="transition hover:text-river">
                {featured.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block border-t border-line pt-4">
              <CoordinateLabel article={article} />
              <h4 className="mt-2 font-serif text-lg leading-snug text-ink transition group-hover:text-river">
                {article.title}
              </h4>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
