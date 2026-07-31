import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface GroundworkProps {
  lead: Article;
  reports: Article[];
  whatItMeans: string;
}

export default function Groundwork({ lead, reports, whatItMeans }: GroundworkProps) {
  return (
    <section className="bg-paper" aria-labelledby="groundwork-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-line pb-6">
          <p className="mono-label text-[11px] text-sunset">Groundwork</p>
          <h2 id="groundwork-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Decisions beneath the headlines.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Link href={`/article/${lead.slug}`} className="group block">
              <p className="mono-label text-[11px] text-river">{lead.location ?? "Statewide"}</p>
              <h3 className="mt-2 font-serif text-3xl leading-tight text-ink transition group-hover:text-river sm:text-4xl">
                {lead.title}
              </h3>
              <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink-soft">{lead.excerpt}</p>
              <p className="mono-label mt-4 text-[10px] text-muted">
                {lead.author} &middot; {formatDateShort(lead.date)}
              </p>
            </Link>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-3">
              {reports.map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                  <p className="mono-label text-[11px] text-river">{article.location ?? "Statewide"}</p>
                  <h4 className="mt-2 font-serif text-lg leading-snug text-ink transition group-hover:text-river">
                    {article.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>

          <div className="border border-line bg-chalk p-6 lg:p-8">
            <p className="mono-label text-[11px] text-sunset">What It Means</p>
            <p className="mt-4 font-sans text-base leading-relaxed text-ink-soft">{whatItMeans}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
