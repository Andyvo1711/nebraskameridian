import SafeImage from "@/components/SafeImage";
import { REGIONS_NAV } from "@/lib/nav";

const SPLASH_IMAGE =
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2400&q=80";

export default function HorizonSplash() {
  const markerCities = ["Omaha", "Lincoln", "Kearney", "North Platte", "Scottsbluff"];

  return (
    <section className="relative h-[82vh] min-h-[560px] w-full overflow-hidden bg-deep-river sm:h-[88vh]" aria-label="Nebraska Meridian introduction">
      <div className="horizon-zoom absolute inset-0">
        <SafeImage
          src={SPLASH_IMAGE}
          alt="Open plains and wide sky across rural Nebraska"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-deep-river/90 via-deep-river/25 to-deep-river/10" aria-hidden="true" />

      <div className="absolute inset-x-0 top-[38%] hidden sm:block" aria-hidden="true">
        <div className="h-px w-full bg-chalk/25" />
      </div>
      <div className="absolute inset-x-0 top-[68%]" aria-hidden="true">
        <div className="h-px w-full bg-sunset/60" />
      </div>

      <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-between px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="fade-in-up flex items-start justify-between">
          <p className="mono-label text-[11px] text-chalk/80">41.4925&deg; N</p>
          <p className="mono-label hidden text-[11px] text-chalk/70 sm:block">A Journal Across the Great Plains</p>
        </div>

        <div className="fade-in-up flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl leading-[1.02] text-chalk sm:text-6xl lg:text-7xl">
              Where the Plains
              <br />
              Meet the Future.
            </h1>
            <a
              href="#first-light"
              className="mono-label mt-8 inline-flex items-center gap-3 border border-chalk/40 px-5 py-3 text-[11px] text-chalk transition hover:border-sunset hover:text-sunset"
            >
              Enter Today&rsquo;s Edition
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <ul className="hidden flex-col items-end gap-1.5 text-right lg:flex" aria-label="Cities covered">
            {markerCities.map((city) => (
              <li key={city} className="mono-label text-[11px] text-chalk/75">
                {city}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 sm:block" aria-hidden="true">
        <div className="h-8 w-px animate-pulse bg-chalk/50" />
      </div>

      <span className="sr-only">
        {REGIONS_NAV.map((r) => r.label).join(", ")}
      </span>
    </section>
  );
}
