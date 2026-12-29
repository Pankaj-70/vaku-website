import { Link } from "react-router-dom";

const steps = [
  ["Create a free account", "Install Vaku, accept the terms, allow photo access and sign up.", "#6bb3ff"],
  ["Turn on albums", "Pick what Vaku may index. Nothing is uploaded before you do.", "#7b5cff"],
  ["Describe a photo", "Open Vaku Search and type what you remember.", "#ff5c95"],
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl">Searching in three steps</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map(([title, text, color], i) => (
          <li key={title} className="border-t-4 pt-5" style={{ borderColor: color }}>
            <span className="text-4xl font-extrabold" style={{ color }}>{i + 1}</span>
            <h3 className="mt-2 text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-12 text-center text-muted">
        See what changed in each release on the <Link className="underline underline-offset-2" to="/versions">Versions page</Link>.
      </p>
    </section>
  );
}
