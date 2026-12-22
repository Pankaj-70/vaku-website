const steps = [
  ["Install and agree", "Open Vaku, accept the Terms and Privacy Policy, then allow access to your photos. “Select photos” works too."],
  ["Create a free account", "Sign up so search can work. Browsing your gallery needs no account."],
  ["Turn on albums", "In Collections, switch on the albums you want searchable. Vaku then indexes them in the background. Nothing is uploaded before you do this."],
  ["Describe a photo", "Open Vaku Search and type what you remember, like “sunset at the beach”."],
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">How it works</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-4">
        {steps.map(([t, d], i) => (
          <li key={t}>
            <span className="text-sm font-semibold text-accent">Step {i + 1}</span>
            <h3 className="mt-1 text-lg font-semibold">{t}</h3>
            <p className="mt-2 text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
