const points = [
  ["Search in your own words", "Describe the moment, like “sunset at the beach”. No need to remember a date or file name."],
  ["Your photos are never saved", "Vaku Search works online but keeps only a numeric fingerprint of each photo you add."],
  ["You decide what is searchable", "Only the albums you switch on are used. Hidden photos are never added or searched."],
  ["Labels made on your phone", "The search on Home finds photos by label, tag, date or file name."],
  ["Originals stay untouched", "Every edit is saved as a new photo, so the one you took stays exactly as it was."],
];

export default function WhyVaku() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Why Vaku</h2>
      <dl className="mt-8">
        {points.map(([title, text]) => (
          <div key={title} className="grid gap-2 border-t border-current/15 py-6 md:grid-cols-2 md:gap-10">
            <dt className="text-2xl font-semibold">{title}</dt>
            <dd className="max-w-md text-lg text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
