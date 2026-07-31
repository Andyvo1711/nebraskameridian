import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface WellMadeProps {
  featured: Article;
  supporting: Article[];
}

export default function WellMade({ featured, supporting }: WellMadeProps) {
  return (
    <section className="bg-prairie/35" aria-labelledby="well-made-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-ink/15 pb-6">
          <p className="mono-label text-[11px] text-deep-river">Well Made</p>
          <h2 id="well-made-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Care, craft, and standards in everyday life.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1fr]">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/10">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                orientation="portrait"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mono-label mt-4 text-[11px] text-deep-river">{featured.location ?? "Nebraska"}</p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-ink transition group-hover:text-deep-river sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </Link>

          <ul className="flex flex-col divide-y divide-ink/15">
            {supporting.map((article) => (
              <li key={article.slug} className="py-5 first:pt-0">
                <Link href={`/article/${article.slug}`} className="group grid grid-cols-[96px_1fr] gap-4">
                  <div className="relative aspect-square w-full overflow-hidden bg-ink/10">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="96px"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p className="mono-label text-[10px] text-deep-river">{article.location ?? "Nebraska"}</p>
                    <h4 className="mt-1 font-serif text-lg leading-snug text-ink transition group-hover:text-deep-river">
                      {article.title}
                    </h4>
                    <p className="mono-label mt-1.5 text-[10px] text-ink-soft">{formatDateShort(article.date)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
