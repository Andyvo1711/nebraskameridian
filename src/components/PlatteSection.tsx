import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface PlatteSectionProps {
  lead: Article;
  notes: Article[];
}

export default function PlatteSection({ lead, notes }: PlatteSectionProps) {
  return (
    <section className="bg-deep-river text-chalk" aria-labelledby="platte-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-chalk/15 pb-6">
          <p className="mono-label text-[11px] text-wheat">The Platte</p>
          <h2 id="platte-heading" className="mt-2 font-serif text-3xl text-chalk sm:text-4xl">
            A river crossing the state. A story connecting it.
          </h2>
        </div>

        <Link href={`/article/${lead.slug}`} className="group mt-10 block">
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-chalk/10">
            <SafeImage
              src={lead.image}
              alt={lead.title}
              fill
              sizes="100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-sunset" />
          </div>
          <div className="mt-6 max-w-3xl">
            <p className="mono-label flex items-center gap-2 text-[11px] text-wheat">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-sunset" aria-hidden="true" />
              {lead.location ?? "Platte Valley"}
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-chalk transition group-hover:text-wheat sm:text-4xl">
              {lead.title}
            </h3>
            <p className="mt-3 font-sans text-base leading-relaxed text-chalk/70">{lead.excerpt}</p>
          </div>
        </Link>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-chalk/15 pt-10 sm:grid-cols-3">
          {notes.map((note, i) => (
            <Link key={note.slug} href={`/article/${note.slug}`} className="group block">
              <p className="mono-label text-[11px] text-wheat">River Note {String(i + 1).padStart(2, "0")}</p>
              <h4 className="mt-2 font-serif text-xl leading-snug text-chalk transition group-hover:text-wheat">
                {note.title}
              </h4>
              <p className="mono-label mt-3 text-[10px] text-chalk/50">{formatDateShort(note.date)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
