import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface FieldAndCourtProps {
  featured: Article;
  rest: Article[];
}

const SAMPLE_SCOREBOARD = [
  { matchup: "Nebraska 24 — Iowa 17", note: "Final, sample data" },
  { matchup: "Creighton 71 — Drake 64", note: "Final, sample data" },
  { matchup: "Omaha 3 — Sioux Falls 2", note: "Final, sample data" },
];

export default function FieldAndCourt({ featured, rest }: FieldAndCourtProps) {
  return (
    <section className="bg-paper" aria-labelledby="field-court-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex items-end justify-between border-b border-river pb-6">
          <div>
            <p className="mono-label text-[11px] text-sunset">Field &amp; Court</p>
            <h2 id="field-court-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              Nebraska sports, from Memorial Stadium to the county fairgrounds.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-ink/10">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="mono-label absolute left-0 top-0 bg-river px-3 py-1.5 text-[11px] text-chalk">01</span>
            </div>
            <h3 className="mt-4 font-serif text-3xl leading-tight text-ink transition group-hover:text-river sm:text-4xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </Link>

          <div className="flex flex-col gap-6 border-t border-line pt-8 lg:border-t-0 lg:pt-0">
            {rest.map((article, i) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group flex items-start gap-4">
                <span className="mono-label pt-1 text-[13px] text-river">{String(i + 2).padStart(2, "0")}</span>
                <div>
                  <h4 className="font-serif text-lg leading-snug text-ink transition group-hover:text-river">
                    {article.title}
                  </h4>
                  <p className="mono-label mt-1.5 text-[10px] text-muted">{formatDateShort(article.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-6">
          <p className="mono-label text-[10px] text-muted">Sample Scoreboard &middot; Static Example Data</p>
          <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-8">
            {SAMPLE_SCOREBOARD.map((item) => (
              <li key={item.matchup} className="mono-label text-[12px] text-ink-soft">
                {item.matchup}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
