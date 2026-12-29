import { useEffect, useState } from "react";
import { Coffee, HardDrive, Search, Server } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

const uses = [
  ["Servers", "Moving beyond the free tier, so there is more room for everyone.", Server],
  ["Search", "The computing that finds your photo from the words you type.", Search],
  ["Upkeep", "Storage and the other running costs that keep Vaku online.", HardDrive],
] as const;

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
        <div className="relative">
          <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight md:text-6xl">Help us keep Vaku growing</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">Vaku runs on free-tier servers today. Your support helps us afford better ones and give you a free premium experience.</p>
          <a href={siteConfig.coffeeUrl} target="_blank" rel="noopener noreferrer" className="mt-9 inline-block rounded-xl transition hover:-translate-y-1 hover:shadow-[0_16px_45px_-10px_rgba(255,221,0,0.7)]">
            <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width={260} height={73} className="h-auto w-[16.25rem]" />
          </a>
          <p className="mt-4 text-sm text-white/60">Opens buymeacoffee.com in a new tab.</p>
        </div>
      </header>

      <section className="mt-16 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Where your support goes</h2>
        <div aria-hidden className="mx-auto mt-8 flex size-20 items-center justify-center rounded-full bg-[#ffdd00] text-[#121212]"><Coffee size={36} /></div>
        {/* Branch lines: one stem on phones, a three-way split on wider screens. */}
        <div aria-hidden className="mx-auto h-8 w-0.5 bg-[#ffdd00]" />
        <ul className="grid md:grid-cols-3">
          {uses.map(([title, text, Icon], i) => (
            <li key={title} className="relative flex flex-col items-center px-6 md:pt-8">
              <span aria-hidden className={`absolute top-0 hidden h-0.5 bg-[#ffdd00] md:block ${i === 0 ? "left-1/2 right-0" : i === 2 ? "left-0 right-1/2" : "inset-x-0"}`} />
              <span aria-hidden className="absolute top-0 hidden h-8 w-0.5 bg-[#ffdd00] md:block" />
              <span aria-hidden className="flex size-16 items-center justify-center rounded-full border-2 border-[#ffdd00] text-[#ffdd00]"><Icon size={28} /></span>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 max-w-xs text-muted">{text}</p>
              {i < 2 && <span aria-hidden className="my-4 h-8 w-0.5 bg-[#ffdd00] md:hidden" />}
            </li>
          ))}
        </ul>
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
