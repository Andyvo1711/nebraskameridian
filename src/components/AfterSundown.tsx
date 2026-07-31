import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface AfterSundownProps {
  vertical: Article;
  horizontal: Article[];
  calendar: { date: string; event: string; place: string }[];
}

export default function AfterSundown({ vertical, horizontal, calendar }: AfterSundownProps) {
  return (
    <section className="bg-deep-river text-chalk" aria-labelledby="after-sundown-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-chalk/15 pb-6">
          <p className="mono-label text-[11px] text-sunset">After Sundown</p>
          <h2 id="after-sundown-heading" className="mt-2 font-serif text-3xl text-chalk sm:text-4xl">
            Nebraska&rsquo;s cultural life, after the workday ends.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1fr]">
          <Link href={`/article/${vertical.slug}`} className="group block">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-chalk/10">
              <SafeImage
                src={vertical.image}
                alt={vertical.title}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                orientation="portrait"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mono-label mt-4 text-[11px] text-wheat">{vertical.location ?? "Nebraska"}</p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-chalk transition group-hover:text-wheat">
              {vertical.title}
            </h3>
          </Link>

          <div className="flex flex-col gap-8">
            {horizontal.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group grid grid-cols-[140px_1fr] gap-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-chalk/10">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="140px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="mono-label text-[11px] text-wheat">{article.location ?? "Nebraska"}</p>
                  <h4 className="mt-1.5 font-serif text-lg leading-snug text-chalk transition group-hover:text-wheat">
                    {article.title}
                  </h4>
                  <p className="mt-2 hidden font-sans text-sm text-chalk/60 sm:block">{article.excerpt}</p>
                </div>
              </Link>
            ))}

            <div className="border-t border-chalk/15 pt-6">
              <p className="mono-label text-[10px] text-chalk/60">Cultural Calendar &middot; Static Listing</p>
              <ul className="mt-3 flex flex-col gap-2">
                {calendar.map((item) => (
                  <li key={item.event} className="mono-label flex flex-wrap gap-x-3 text-[11px] text-chalk/75">
                    <span className="text-wheat">{item.date}</span>
                    <span>{item.event}</span>
                    <span className="text-chalk/50">{item.place}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
