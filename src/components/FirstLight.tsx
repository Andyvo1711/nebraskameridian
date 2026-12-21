import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import SectionLabel from "@/components/SectionLabel";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface FirstLightProps {
  lead: Article;
  medium: Article[];
  compact: Article[];
}

function StoryNumber({ index }: { index: number }) {
  return <span className="mono-label shrink-0 whitespace-nowrap pt-1 text-[11px] text-sunset">N {String(index).padStart(2, "0")}</span>;
}

export default function FirstLight({ lead, medium, compact }: FirstLightProps) {
  return (
    <section id="first-light" className="scroll-mt-24 bg-paper" aria-labelledby="first-light-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex items-end justify-between border-b border-line pb-6">
          <div>
            <p className="mono-label text-[11px] text-sunset">First Light</p>
            <h2 id="first-light-heading" className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              The stories shaping Nebraska today.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Link href={`/article/${lead.slug}`} className="group block">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-prairie/40">
              <SafeImage
                src={lead.image}
                alt={lead.title}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-start gap-3">
              <StoryNumber index={1} />
              <div>
                <SectionLabel category={lead.category} location={lead.location} />
                <h3 className="mt-2 font-serif text-3xl leading-tight text-ink transition group-hover:text-river sm:text-4xl">
                  {lead.title}
                </h3>
                <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-ink-soft">{lead.excerpt}</p>
                <p className="mono-label mt-3 text-[10px] text-muted">
                  {lead.author} &middot; {formatDateShort(lead.date)} &middot; {lead.readingTime} min
                </p>
              </div>
            </div>
          </Link>

          <div className="flex flex-col gap-8 border-t border-line pt-8 lg:border-t-0 lg:pt-0">
            {medium.map((article, i) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group grid grid-cols-[128px_1fr] gap-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-prairie/40">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="128px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div>
                  <StoryNumber index={i + 2} />
                  <h4 className="mt-1 font-serif text-lg leading-snug text-ink transition group-hover:text-river">
                    {article.title}
                  </h4>
                  <p className="mono-label mt-2 text-[10px] text-muted">{formatDateShort(article.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <ul className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
            {compact.map((article, i) => (
              <li key={article.slug} className="py-4 sm:px-6 sm:py-0 first:sm:pl-0">
                <Link href={`/article/${article.slug}`} className="group flex items-start gap-3">
                  <StoryNumber index={i + 4} />
                  <span className="font-sans text-sm leading-snug text-ink transition group-hover:text-river">
                    {article.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
