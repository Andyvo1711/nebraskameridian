import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Learn about Nebraska Meridian, a statewide digital news publication covering the entire state of Nebraska.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="mono-label text-[11px] text-sunset">About Us</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Nebraska Meridian</h1>
        <p className="mt-2 font-serif text-xl italic text-ink-soft">Where the Plains Meet the Future.</p>

        <div className="prose-article mt-8">
          <p>
            Nebraska Meridian is a statewide digital news publication built around a simple observation: Nebraska is
            defined as much by distance and movement as it is by any single city skyline. Our newsroom covers the
            people, places, and decisions connecting Omaha and Lincoln to Scottsbluff and the Sandhills, treating
            every region of the state as newsworthy.
          </p>
          <p>
            We report on politics, business, agriculture, technology, the environment, travel, beauty and wellness,
            sports, culture, and opinion with the same editorial standard, whether the story originates in a state
            capitol hearing room or a county fairgrounds.
          </p>
          <h2>Our Coverage Area</h2>
          <p>
            Nebraska Meridian reports across Omaha, Lincoln, Bellevue, Grand Island, Kearney, North Platte,
            Scottsbluff, and every region in between &mdash; Eastern Nebraska, Central Nebraska, Western Nebraska,
            the Panhandle, the Sandhills, the Platte Valley, and rural Nebraska. Statewide journalism, to us, means
            covering the horizon, not just the skyline.
          </p>
          <h2>Editorial Independence</h2>
          <p>
            Nebraska Meridian is editorially independent. Our reporting and opinion sections are clearly separated,
            and our journalists are expected to disclose conflicts of interest and correct errors transparently.
            Read our full <a href="/editorial-standards">Editorial Standards</a> for more detail.
          </p>
        </div>
      </div>
    </div>
  );
}
