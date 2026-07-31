export default function HorizonStatement() {
  return (
    <section className="bg-paper" aria-labelledby="horizon-statement-heading">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:py-28">
        <h2 id="horizon-statement-heading" className="font-serif text-3xl leading-[1.15] text-ink sm:text-5xl">
          THE HORIZON IS NOT EMPTY.
          <br />
          IT IS FULL OF STORIES.
        </h2>
        <div className="mx-auto mt-8 h-px w-16 bg-sunset" aria-hidden="true" />
        <p className="mx-auto mt-8 max-w-xl font-sans text-base leading-relaxed text-ink-soft">
          From growing cities to distant ranch communities, Nebraska is connected by land, water, work,
          infrastructure, and movement.
        </p>
      </div>
    </section>
  );
}
