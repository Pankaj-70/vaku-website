import { siteConfig } from "../config/siteConfig";

export default function Contact() {
  const socials = siteConfig.social.filter((s) => s.url);
  const nothing = !siteConfig.supportEmail && !siteConfig.feedbackUrl && socials.length === 0;
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Contact</h2>
      <div className="mt-6 space-y-2 text-muted">
        {siteConfig.supportEmail && <p>Support: <a className="text-accent underline" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a></p>}
        {siteConfig.feedbackUrl && <p><a className="text-accent underline" href={siteConfig.feedbackUrl} rel="noopener noreferrer">Send feedback</a></p>}
        {socials.length > 0 && <p className="flex gap-4">{socials.map((s) => <a key={s.label} className="text-accent underline" href={s.url} rel="noopener noreferrer">{s.label}</a>)}</p>}
        {nothing && <p>Contact details will be added here soon.</p>}
      </div>
    </section>
  );
}
