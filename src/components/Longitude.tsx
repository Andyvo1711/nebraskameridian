import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface LongitudeProps {
  articles: Article[];
}

export default function Longitude({ articles }: LongitudeProps) {
  const [lead, ...rest] = articles;
  if (!lead) return null;

  return (
    <section className="bg-paper" aria-labelledby="longitude-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-line pb-6">
          <p className="mono-label text-[11px] text-sunset">Longitude</p>
          <h2 id="longitude-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Looking farther than the daily headline.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <p className="font-sans text-sm text-ink-soft">
              {lead.author}
              {lead.authorRole ? `, ${lead.authorRole}` : ""}
            </p>
            <h3 className="mt-3">
              <Link href={`/article/${lead.slug}`} className="font-serif text-3xl italic leading-tight text-ink transition hover:text-river sm:text-4xl">
                {lead.title}
              </Link>
            </h3>
            <blockquote className="mt-6 border-l-2 border-sunset pl-5 font-serif text-xl italic leading-snug text-ink-soft">
              {lead.excerpt}
            </blockquote>
            <p className="mono-label mt-6 text-[10px] text-muted">
              {formatDateShort(lead.date)} &middot; {lead.readingTime} min read
            </p>
          </div>

          <div className="flex flex-col divide-y divide-line border-t border-line lg:border-t-0">
            {rest.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block py-6 first:pt-0 lg:first:border-t lg:first:pt-6">
                <p className="font-sans text-xs text-muted">
                  {article.author}
                  {article.authorRole ? `, ${article.authorRole}` : ""}
                </p>
                <h4 className="mt-2 font-serif text-xl leading-snug text-ink transition group-hover:text-river">
                  {article.title}
                </h4>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
                <p className="mono-label mt-3 text-[10px] text-muted">
                  {formatDateShort(article.date)} &middot; {article.readingTime} min read
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
