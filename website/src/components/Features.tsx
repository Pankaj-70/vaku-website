const features = [
  { title: "Search by description", where: "On Vaku’s server", text: "Type what the photo looks like, for example “birthday last year”. Your words and your photos are matched with Jina CLIP v2 embeddings, and only photos from your own library are searched." },
  { title: "Automatic labels", where: "On your phone", text: "Google ML Kit labels your gallery on the device, so you can browse by what is in your photos. You can also add and manage your own tags." },
  { title: "Collections and Hidden", where: "On your phone", text: "Albums, your own collections and a Hidden space locked with fingerprint, face or screen lock. You choose which albums Vaku may use, and hidden photos are never added or searched." },
  { title: "Photo map", where: "On your phone", text: "Photos that carry a GPS position appear on a map, grouped into bubbles you can zoom into. Map tiles come from OpenStreetMap-based services." },
  { title: "Photo metadata", where: "On your phone", text: "View photo details, set a location, and remove metadata from photos when you turn that option on in Profile." },
  { title: "Free account", where: "Both", text: "Register, sign in, reset a forgotten password by email code and change your password. You can browse your gallery without an account." },
  { title: "Background indexing", where: "Both", text: "Photos in the albums you turn on are uploaded in the background as small copies, skipping photos already indexed. You can limit uploads to Wi-Fi." },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">What Vaku does, and where it happens</h2>
      <p className="mt-3 max-w-2xl text-muted">Each feature is marked with where the work runs, on your phone or on Vaku’s server.</p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {features.map((f) => (
          <li key={f.title} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr_9rem] md:gap-8">
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="max-w-prose text-muted">{f.text}</p>
            <p className="text-sm font-medium text-mint md:text-right">{f.where}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
