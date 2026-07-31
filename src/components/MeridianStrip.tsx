import { formatDate } from "@/lib/dates";

function safeVolumeDate(): string {
  try {
    const now = new Date();
    const formatted = formatDate(now.toISOString());
    return formatted === "Date unavailable" ? "" : formatted.toUpperCase();
  } catch {
    return "";
  }
}

export default function MeridianStrip() {
  const dateLabel = safeVolumeDate();

  return (
    <div className="border-b border-line bg-chalk">
      <div className="mx-auto flex max-w-[1400px] items-center gap-3 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
        <p className="mono-label whitespace-nowrap text-[11px] text-ink-soft">
          41.4925&deg; N
          <span className="mx-2 opacity-40">&bull;</span>
          CENTRAL TIME
          {dateLabel ? (
            <>
              <span className="mx-2 opacity-40">&bull;</span>
              {dateLabel}
            </>
          ) : null}
          <span className="mx-2 opacity-40">&bull;</span>
          VOL. 01
        </p>
      </div>
    </div>
  );
}
