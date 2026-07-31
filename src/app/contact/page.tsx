import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contact the Nebraska Meridian newsroom with tips, corrections, or general inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="mono-label text-[11px] text-sunset">Contact</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Get in Touch</h1>
        <div className="prose-article mt-8">
          <p>
            Have a story tip, a correction, or a question about our coverage? We want to hear from readers across
            every corner of Nebraska.
          </p>
          <h2>Newsroom</h2>
          <p>For story tips and editorial questions: newsroom@nebraskameridian.example</p>
          <h2>Corrections</h2>
          <p>To report an error in a published story: corrections@nebraskameridian.example</p>
          <h2>General Inquiries</h2>
          <p>For advertising, partnerships, or other inquiries: hello@nebraskameridian.example</p>
        </div>
      </div>
    </div>
  );
}
