import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import SectionLabel from "@/components/SectionLabel";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface ExchangeSectionProps {
  bizFeature: Article;
  agFeature: Article;
  techFeature: Article;
  supporting: Article[];
}

const BOARD_LABELS = ["Work", "Land", "Technology", "Movement", "Markets"];

export default function ExchangeSection({ bizFeature, agFeature, techFeature, supporting }: ExchangeSectionProps) {
  const features = [bizFeature, agFeature, techFeature];

  return (
    <section className="bg-chalk" aria-labelledby="exchange-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-line pb-6">
          <p className="mono-label text-[11px] text-river">The Exchange</p>
          <h2 id="exchange-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Where land, work, goods, data, and ideas move.
          </h2>
        </div>

        <div className="mono-label mt-8 flex flex-wrap gap-x-6 gap-y-2 border-y border-line py-3 text-[11px] text-muted">
          {BOARD_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {features.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-prairie/40">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <SectionLabel category={article.category} location={article.location} className="mt-4" />
              <h3 className="mt-2 font-serif text-xl leading-snug text-ink transition group-hover:text-river">
                {article.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
            </Link>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-2">
          {supporting.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group flex items-start justify-between gap-4">
              <div>
                <SectionLabel category={article.category} location={article.location} />
                <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-river">
                  {article.title}
                </h4>
              </div>
              <span className="mono-label shrink-0 pt-1 text-[10px] text-muted">{formatDateShort(article.date)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
