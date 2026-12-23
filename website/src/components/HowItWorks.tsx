const steps = [
  ["Install and agree", "Open Vaku, accept the Terms and Privacy Policy, then allow access to your photos. “Select photos” works too."],
  ["Create a free account", "Sign up so search can work. Browsing your gallery needs no account."],
  ["Turn on albums", "In Collections, switch on the albums you want searchable. Vaku then indexes them in the background. Nothing is uploaded before you do this."],
  ["Describe a photo", "Open Vaku Search and type what you remember, like “sunset at the beach”."],
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">How it works</h2>
      <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
        <div className="absolute left-5 right-5 top-5 hidden h-px bg-line md:block" aria-hidden />
        {steps.map(([title, text], i) => (
          <li key={title} className="relative flex gap-4 md:block">
            <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-accent font-semibold text-on-accent">{i + 1}</span>
            <div className="md:mt-5">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}