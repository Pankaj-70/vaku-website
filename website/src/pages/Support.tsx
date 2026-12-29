import { useEffect, useState } from "react";
import { siteConfig } from "../config/siteConfig";

const uses = [
  ["Servers", "Moving beyond the free tier, so there is more room for everyone."],
  ["Search", "The computing that finds your photo from the words you type."],
  ["Upkeep", "Storage and the other running costs that keep Vaku online."],
];

export default function Support() {
  const [shared, setShared] = useState("");
  useEffect(() => { document.title = "Support Vaku"; }, []);

  const share = () => {
    const url = window.location.origin;
    if (navigator.share) navigator.share({ title: "Vaku", url }).catch(() => {});
    else navigator.clipboard.writeText(url).then(() => setShared("Link copied"), () => setShared(url));
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <header className="relative overflow-hidden rounded-[2.5rem] bg-[#181818] px-6 py-16 text-center text-white md:px-12 md:py-20">
        <div aria-hidden className="absolute -top-40 left-1/2 size-[34rem] max-w-none -translate-x-1/2 rounded-full bg-[#ffdd00]/25 blur-3xl" />
        <div className="relative">
          <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight md:text-6xl">Help us keep Vaku growing</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">Vaku runs on free-tier servers today. Your support helps us afford better ones and give you a free premium experience.</p>
          <a href={siteConfig.coffeeUrl} target="_blank" rel="noopener noreferrer" className="mt-9 inline-block rounded-xl transition hover:-translate-y-1 hover:shadow-[0_16px_45px_-10px_rgba(255,221,0,0.7)]">
            <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width={260} height={73} className="h-auto w-[16.25rem]" />
          </a>
          <p className="mt-4 text-sm text-white/60">Opens buymeacoffee.com in a new tab.</p>
        </div>
      </header>

      <section className="mt-16">
        <h2 className="text-3xl font-semibold tracking-tight">Where your support goes</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {uses.map(([title, text]) => (
            <div key={title} className="rounded-3xl border border-line border-t-4 border-t-[#ffdd00] p-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mx-auto mt-16 max-w-3xl text-center text-2xl font-semibold leading-snug md:text-3xl">
        Every donation goes directly towards server and other running costs. At this stage, we do not take any donations for ourselves.
      </p>

      <section className="mt-16 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line p-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-xl font-semibold">Can’t donate? You can still help</h2>
          <p className="mt-1 text-muted">Tell a friend who is always scrolling to find an old photo.</p>
        </div>
        <button type="button" className="btn btn-primary shrink-0" onClick={share}>Share Vaku</button>
        <p role="status" className="text-sm text-muted">{shared}</p>
      </section>
    </div>
  );
}
